let busy = false; // evita que un segundo viaje se superponga

const lerp = (a, b, t) => a + (b - a) * t;
const easeOut = (t) => 1 - (1 - t) ** 3;

// El radio puede estar en la imagen (hero) o en su contenedor (la tarjeta recorta con overflow: hidden)
const radiusOf = (el) => {
  const own = getComputedStyle(el).borderRadius;
  return parseFloat(own) > 0 ? own : getComputedStyle(el.parentElement).borderRadius;
};

// espera a que exista el elemento, con timeout
export const waitFor = (selector, timeout = 1000) =>
  new Promise((resolve) => {
    const start = performance.now();
    const tick = () => {
      const el = document.querySelector(selector);
      if ((el && el.complete !== false) || performance.now() - start > timeout) resolve(el);
      else requestAnimationFrame(tick);
    };
    tick();
  });

/**
 * Anima una copia fija de la imagen desde `from` hasta el destino.
 * Sin `to`, lo busca con findTarget() (puede ser async).
 * restoreSource: false deja oculto el origen (para cuando se va a desmontar).
 * El destino se mide en cada frame porque el panel se mueve durante la animación.
 */
export const flyImage = async (from, { to, findTarget, onStart, duration = 700, restoreSource = true }) => {
  // si ya hay una animación en curso, navega sin animar
  if (busy) {
    onStart?.();
    return;
  }
  busy = true;

  const root = document.documentElement;
  const start = from.getBoundingClientRect();
  const flyer = from.cloneNode(false);
  flyer.className = ""; // sin las clases de la imagen original (max-height, aspect-ratio…)
  flyer.removeAttribute("data-vt-hero"); // si no, la regla html.flying la dejaría invisible
  Object.assign(flyer.style, {
    position: "fixed",
    left: `${start.left}px`,
    top: `${start.top}px`,
    width: `${start.width}px`,
    height: `${start.height}px`,
    margin: "0",
    objectFit: "cover",
    borderRadius: radiusOf(from),
    zIndex: "9999",
    pointerEvents: "none",
  });

  let target = null;
  try {
    // decode con tope: si tarda, seguimos igual
    await Promise.race([flyer.decode().catch(() => {}), new Promise((r) => setTimeout(r, 200))]);
    document.body.append(flyer);
    from.style.visibility = "hidden";
    root.classList.add("flying"); // el hero real espera oculto hasta que llegue

    onStart?.();
    target = to ?? (await findTarget?.());
    if (!target) return;
    target.style.visibility = "hidden"; // se muestra cuando llega la copia

    await new Promise((resolve) => {
      const t0 = performance.now();
      const frame = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const e = easeOut(p);
        const rect = target.getBoundingClientRect();
        flyer.style.left = `${lerp(start.left, rect.left, e)}px`;
        flyer.style.top = `${lerp(start.top, rect.top, e)}px`;
        flyer.style.width = `${lerp(start.width, rect.width, e)}px`;
        flyer.style.height = `${lerp(start.height, rect.height, e)}px`;
        if (p < 1) requestAnimationFrame(frame);
        else resolve();
      };
      requestAnimationFrame(frame);
    });
  } catch (err) {
    console.error("flyImage falló:", err);
  } finally {
    flyer.remove();
    if (restoreSource) from.style.visibility = "";
    if (target) target.style.visibility = "";
    root.classList.remove("flying");
    busy = false;
  }
};

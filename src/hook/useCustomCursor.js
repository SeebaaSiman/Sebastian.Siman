import { useEffect, useRef, useState } from "react";

// Efecto viscoso (solo con viscous = true)
const VISCOUS = {
  gain: 0.012, // cuánto se estira por cada px/frame de velocidad
  maxStretch: 0.55, // estiramiento máximo (0.55 = 55% más largo en la dirección del movimiento)
  attack: 0.25, // qué tan rápido se estira al acelerar
  release: 0.08, // qué tan lento vuelve a ser círculo (menor = más viscoso)
  turn: 0.3, // qué tan rápido gira hacia la nueva dirección
};

export const useCustomCursor = ({ viscous = false } = {}) => {
  const secondaryCursor = useRef(null);
  const shadowCursor = useRef(null);

  // en un ref para que el loop de animación lo lea sin re-renderizar
  const viscousRef = useRef({ enabled: viscous, stretch: 0, angle: 0 });
  useEffect(() => {
    viscousRef.current.enabled = viscous;
    if (!viscous) viscousRef.current.stretch = 0;
  }, [viscous]);

  const [isMouseMoving, setIsMouseMoving] = useState(true);
  const positionRef = useRef({
    mouseX: 0,
    mouseY: 0,
    destinationX: 0,
    destinationY: 0,
    distanceX: 0,
    distanceY: 0,
  });

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const mouseX = clientX;
      const mouseY = clientY;

      positionRef.current.mouseX = mouseX - (secondaryCursor.current?.clientWidth || 0) / 2;
      positionRef.current.mouseY = mouseY - (secondaryCursor.current?.clientHeight || 0) / 2;

      setIsMouseMoving(true);
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // El cursor se acerca al mouse un 10% por frame. Cuando lo alcanza el loop se frena,
  // y arranca de nuevo con el próximo mousemove.
  useEffect(() => {
    let running = false;
    let frame = 0;

    const followMouse = () => {
      const { mouseX, mouseY, destinationX, destinationY, distanceX, distanceY } = positionRef.current;

      if (!destinationX || !destinationY) {
        positionRef.current.destinationX = mouseX;
        positionRef.current.destinationY = mouseY;
      } else {
        positionRef.current.distanceX = (mouseX - destinationX) * 0.1;
        positionRef.current.distanceY = (mouseY - destinationY) * 0.1;

        if (Math.abs(positionRef.current.distanceX) + Math.abs(positionRef.current.distanceY) < 0.1) {
          positionRef.current.destinationX = mouseX;
          positionRef.current.destinationY = mouseY;
        } else {
          positionRef.current.destinationX += distanceX;
          positionRef.current.destinationY += distanceY;
        }
      }

      if (secondaryCursor.current) {
        let transform = `translate3d(${destinationX}px, ${destinationY}px, 0)`;

        // se estira en la dirección del movimiento y vuelve despacio a círculo
        const v = viscousRef.current;
        if (v.enabled) {
          const { distanceX: vx, distanceY: vy } = positionRef.current; // paso de este frame
          const speed = Math.hypot(vx, vy);
          const target = Math.min(speed * VISCOUS.gain, VISCOUS.maxStretch);
          v.stretch += (target - v.stretch) * (target > v.stretch ? VISCOUS.attack : VISCOUS.release);

          if (speed > 0.5) {
            // la elipse es simétrica cada 180°, así que gira por el camino más corto
            const d = Math.atan2(vy, vx) - v.angle;
            const diff = ((((d + Math.PI * 1.5) % Math.PI) + Math.PI) % Math.PI) - Math.PI / 2;
            v.angle += diff * VISCOUS.turn;
          }

          // estira en un eje y comprime en el otro para que mantenga el área
          transform += ` rotate(${v.angle}rad) scale(${1 + v.stretch}, ${1 / (1 + v.stretch)})`;
        }

        secondaryCursor.current.style.transform = transform;
      }
      if (shadowCursor.current) {
        const shadowSize = shadowCursor.current.offsetWidth || 0;
        const secondarySize = secondaryCursor.current?.offsetWidth || 0;
        const offset = (shadowSize - secondarySize) / 2;
        shadowCursor.current.style.transform = `translate3d(${destinationX - offset}px, ${destinationY - offset}px, 0)`;
      }

      const settled =
        destinationX === mouseX &&
        destinationY === mouseY &&
        (!viscousRef.current.enabled || viscousRef.current.stretch < 0.002);
      if (settled) {
        running = false;
        return;
      }
      frame = requestAnimationFrame(followMouse);
    };

    const start = () => {
      if (running) return;
      running = true;
      frame = requestAnimationFrame(followMouse);
    };

    document.addEventListener("mousemove", start);
    start();

    return () => {
      document.removeEventListener("mousemove", start);
      cancelAnimationFrame(frame);
    };
  }, []);

  // el cursor se oculta después de 3 s sin mover el mouse
  useEffect(() => {
    let timeoutId;
    const handleMouseIdle = () => {
      setIsMouseMoving(false);
    };
    const handleMouseActive = () => {
      setIsMouseMoving(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleMouseIdle, 3000);
    };
    document.addEventListener("mousemove", handleMouseActive);
    return () => {
      document.removeEventListener("mousemove", handleMouseActive);
      clearTimeout(timeoutId);
    };
  }, []);
  return { isMouseMoving, secondaryCursor, shadowCursor };
};

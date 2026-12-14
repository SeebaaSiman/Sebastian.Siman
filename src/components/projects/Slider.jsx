import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/hook/useContextProvider";
import {
  SliderStyle,
  SliderStage,
  SliderMain,
  SliderBtn,
  SliderCounter,
  SliderThumbs,
  ThumbBtn,
  Lightbox,
  LightboxStage,
  LightboxBtn,
  LightboxClose,
} from "@/styles/product-details-style";

const SWIPE_MIN = 50; // px de desplazamiento horizontal para contar como swipe

const Chevron = ({ dir }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d={dir === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Slider = ({ images, title, alts = [], handleCursorXs, handleCursorSmall }) => {
  const { texts } = useLanguage();
  const t = texts.projectDetail;
  const [current, setCurrent] = useState(0);
  const dialogRef = useRef(null);
  const startX = useRef(null);
  const swiped = useRef(false);

  const total = images.length;
  const hasMany = total > 1;
  const cursor = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };

  const go = (step) => setCurrent((i) => (i + step + total) % total);
  const altFor = (i) => alts[i] || t.screenshotAlt(title, i + 1, total);

  useEffect(() => {
    if (!hasMany) return;
    const img = new Image();
    img.src = images[(current + 1) % total];
  }, [current, images, total, hasMany]);

  // flechas del teclado, también dentro del lightbox
  const handleKeyDown = (e) => {
    if (!hasMany) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const swipe = {
    onPointerDown: (e) => {
      startX.current = e.clientX;
      swiped.current = false;
    },
    onPointerUp: (e) => {
      if (startX.current === null) return;
      const dx = e.clientX - startX.current;
      startX.current = null;
      if (hasMany && Math.abs(dx) > SWIPE_MIN) {
        swiped.current = true; // evita que el click que sigue al swipe abra o cierre el lightbox
        go(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel: () => {
      startX.current = null;
    },
  };

  const consumeSwipe = () => {
    const was = swiped.current;
    swiped.current = false;
    return was;
  };

  const openLightbox = () => {
    if (consumeSwipe()) return;
    handleCursorSmall?.();
    dialogRef.current?.showModal();
  };
  const closeLightbox = () => dialogRef.current?.close();

  // click afuera cierra
  const handleLightboxClick = (e) => {
    if (consumeSwipe()) return;
    if (!e.target.closest("img, button")) closeLightbox();
  };

  return (
    <SliderStyle aria-label={t.gallery} onKeyDown={handleKeyDown}>
      <SliderStage>
        {hasMany && (
          <SliderBtn type="button" onClick={() => go(-1)} aria-label={t.prevImage} {...cursor}>
            <Chevron dir="prev" />
          </SliderBtn>
        )}

        <SliderMain
          type="button"
          onClick={openLightbox}
          aria-label={`${altFor(current)} — ${t.enlarge}`}
          {...swipe}
          {...cursor}
        >
          <img src={images[current]} alt="" decoding="async" draggable={false} />
        </SliderMain>

        {hasMany && (
          <SliderBtn type="button" onClick={() => go(1)} aria-label={t.nextImage} {...cursor}>
            <Chevron dir="next" />
          </SliderBtn>
        )}
      </SliderStage>

      {hasMany && (
        <>
          <SliderCounter aria-live="polite">
            {current + 1} / {total}
          </SliderCounter>
          <SliderThumbs>
            {images.map((img, idx) => (
              <li key={img}>
                <ThumbBtn
                  type="button"
                  $active={idx === current}
                  aria-label={t.showScreenshot(idx + 1, total)}
                  aria-current={idx === current ? "true" : undefined}
                  onClick={() => setCurrent(idx)}
                  {...cursor}
                >
                  <img src={img} alt="" loading="lazy" decoding="async" draggable={false} />
                </ThumbBtn>
              </li>
            ))}
          </SliderThumbs>
        </>
      )}

      <Lightbox ref={dialogRef} aria-label={title} onClick={handleLightboxClick}>
        <LightboxClose type="button" onClick={closeLightbox} aria-label={t.close}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </LightboxClose>

        <LightboxStage {...swipe}>
          {hasMany && (
            <LightboxBtn type="button" onClick={() => go(-1)} aria-label={t.prevImage}>
              <Chevron dir="prev" />
            </LightboxBtn>
          )}
          <img src={images[current]} alt={altFor(current)} draggable={false} />
          {hasMany && (
            <LightboxBtn type="button" onClick={() => go(1)} aria-label={t.nextImage}>
              <Chevron dir="next" />
            </LightboxBtn>
          )}
        </LightboxStage>

        {hasMany && (
          <p aria-live="polite">
            {current + 1} / {total}
          </p>
        )}
      </Lightbox>
    </SliderStyle>
  );
};

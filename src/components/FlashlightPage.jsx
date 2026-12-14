import { useEffect, useRef } from "react";
import styled, { ThemeProvider } from "styled-components";
import useDeviceType from "@/hook/useDeviceType";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";
import { darkTheme } from "@/styles/theme-style";

// Usada por NotFound y ErrorBoundary.
export const FlashlightPage = ({ code, title, text, children, role }) => {
  const { texts } = useLanguage();
  const overlayRef = useRef(null);
  // sin cursor custom (táctil) no hay linterna
  const hasFlashlight = useDeviceType() === "desktop";
  const { handleCursorNotSize, handleCursorSmall } = useCustomCursorContext();

  useEffect(() => {
    handleCursorNotSize();
    return handleCursorSmall;
  }, [handleCursorNotSize, handleCursorSmall]);

  // solo actualiza dos variables CSS, una vez por frame
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!hasFlashlight || !overlay) return;
    let frame = 0;
    const handleMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        overlay.style.setProperty("--x", `${e.clientX}px`);
        overlay.style.setProperty("--y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
    };
  }, [hasFlashlight]);

  return (
    <ThemeProvider theme={darkTheme}>
      <PageStyle $hideCursor={hasFlashlight} role={role}>
        {hasFlashlight && <Overlay ref={overlayRef} aria-hidden="true" />}
        <span className="code" aria-hidden="true">
          {code}
        </span>
        <h1>{title}</h1>
        <p>{text}</p>
        <Actions>{children}</Actions>
        {hasFlashlight && <Hint>{texts.hintError}</Hint>}
      </PageStyle>
    </ThemeProvider>
  );
};

const PageStyle = styled.main`
  position: relative;
  overflow: hidden;
  width: 100%;
  min-height: 100dvh;
  padding: 2rem;
  background-color: ${(props) => props.theme.split_bg};
  color: ${(props) => props.theme.text};
  cursor: ${(props) => (props.$hideCursor ? "none" : "auto")};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  text-align: center;

  .code {
    font-family: "Bebas Neue", sans-serif;
    font-size: clamp(6rem, 28vw, 18rem);
    line-height: 0.8;
    letter-spacing: 0.04em;
    color: transparent;
    -webkit-text-stroke: 2px ${(props) => props.theme.grey};
  }
  h1 {
    font-family: "Bebas Neue", sans-serif;
    font-weight: 400;
    font-size: clamp(2.5rem, 8vw, 5rem);
    line-height: 1;
  }
  p {
    font-family: "Boska", serif;
    font-size: clamp(1.1rem, 3vw, 1.6rem);
    max-width: 32ch;
    color: ${(props) => props.theme.grey};
  }
`;

const Overlay = styled.div`
  --x: 50vw;
  --y: 50dvh;
  position: fixed;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: rgba(0, 0, 0, 0.88);
  mask-image: radial-gradient(circle at var(--x) var(--y), transparent 0 90px, #000 150px);
  -webkit-mask-image: radial-gradient(circle at var(--x) var(--y), transparent 0 90px, #000 150px);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.5rem;
  margin-top: 1rem;
`;

const Hint = styled.small`
  position: absolute;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  font-family: "Bebas Neue", sans-serif;
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  color: ${(props) => props.theme.grey};
  white-space: nowrap;
`;

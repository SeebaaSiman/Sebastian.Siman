import { useEffect } from "react";
import { useCustomCursorContext } from "@/hook/useContextProvider.js";
import { SplitSectionStyle } from "@/styles/home-style.js";
const SplitSection = ({ direction, isOpen, children, handleTransitionEnd }) => {
  const { setGoo } = useCustomCursorContext();

  useEffect(() => {
    setGoo(true);
    return () => setGoo(false);
  }, [setGoo]);
  return (
    <SplitSectionStyle
      className={`${direction} ${isOpen ? "open" : ""}`}
      onTransitionEnd={handleTransitionEnd}
    >
      {children}
    </SplitSectionStyle>
  );
};

export default SplitSection;

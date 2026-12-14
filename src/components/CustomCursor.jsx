import { useCursorState } from "@/hook/useContextProvider";
import { useCustomCursor } from "@/hook/useCustomCursor";
import { CursorWrapperStyle } from "@/styles/custom-cursor-style";

const CustomCursor = () => {
  const { size, goo } = useCursorState();

  const { secondaryCursor, isMouseMoving } = useCustomCursor({ viscous: goo });

  return (
    <CursorWrapperStyle className={`${isMouseMoving ? "active" : "idle"}`}>
      <div className={`${size}  ${isMouseMoving ? "" : "idle"} ${goo ? "goo" : ""}`} ref={secondaryCursor} />
    </CursorWrapperStyle>
  );
};
export default CustomCursor;

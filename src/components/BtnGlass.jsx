import { Link } from "react-router";
import { useCustomCursorContext } from "@/hook/useContextProvider";
import { BtnGlassStyle } from "@/styles/buttons";

// to: <Link> · ahref: <a> · solo fn: <button>
export const BtnGlass = ({ children, fn, to, ahref, target, rel, download, $right, $notfound }) => {
  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();

  let elementProps;
  if (to) elementProps = { as: Link, to };
  else if (ahref) elementProps = { href: ahref, target, rel, download };
  else elementProps = { as: "button", type: "button" };

  return (
    <BtnGlassStyle
      {...elementProps}
      onClick={fn}
      onMouseEnter={$notfound ? undefined : handleCursorXs}
      onMouseLeave={$notfound ? undefined : handleCursorSmall}
      style={{
        top: $right ? "10px" : "",
        transform: $right ? "translateX(-50%)" : "",
        left: $right ? "50%" : "",
        position: $right ? "absolute" : "relative",
      }}
    >
      <span className="top-key"></span>
      <span className="text">{children}</span>
      <span className="bottom-key-1"></span>
      <span className="bottom-key-2"></span>
    </BtnGlassStyle>
  );
};

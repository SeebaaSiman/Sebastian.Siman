import { useTypewriterEffect } from "@/hook/useTypewriterEffect";
import { TypewriterStyle } from "@/styles/typewriter-style";

function TypewriterEffect({ developer, paused }) {
  const { text } = useTypewriterEffect(developer, paused);
  return (
    <TypewriterStyle>
      <span>{text}</span>
    </TypewriterStyle>
  );
}
export default TypewriterEffect;

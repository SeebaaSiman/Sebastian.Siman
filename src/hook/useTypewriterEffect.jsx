import { useEffect, useState } from "react";

const PERIOD = 2000; // pausa con la palabra completa

export const useTypewriterEffect = (developer, paused = false) => {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [delta, setDelta] = useState(() => 200 - Math.random() * 100);

  useEffect(() => {
    if (paused) return;
    const words = [developer, "Front-end"];

    const timeout = setTimeout(() => {
      const fullText = words[loopNum % words.length];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);
      setText(updatedText);

      if (isDeleting) setDelta((prev) => prev / 2);

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(PERIOD);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum((n) => n + 1);
        setDelta(500);
      }
    }, delta);

    return () => clearTimeout(timeout);
  }, [text, delta, isDeleting, loopNum, developer, paused]);

  return { text };
};

import setup from "@/assets/bg/setup.webp";
import ginasia from "@/assets/bg/ginasia.webp";
import code from "@/assets/bg/code.webp";
import { useMemo } from "react";

import { useLanguage } from "@/hook/useContextProvider";
import OppositeScrollColumns from "@/components/OppositeScrollColumns";

// fotos decorativas, alt vacío
const About = () => {
  const { texts } = useLanguage();

  const arr1 = useMemo(
    () => [
      <p key="speech1">{texts.speech1}</p>,
      <img key="code" src={code} alt="" loading="lazy" />,
      <p key="speech2">{texts.speech2}</p>,
    ],
    [texts],
  );
  const arr2 = useMemo(
    () => [
      <img key="ginasia" src={ginasia} alt="" loading="lazy" />,
      <p key="speech3">{texts.speech3}</p>,
      // es la primera foto visible al abrir About
      <img key="setup" src={setup} alt="" fetchPriority="high" />,
    ],
    [texts],
  );
  return <OppositeScrollColumns arrLeft={arr1} arrRight={arr2} />;
};

export default About;

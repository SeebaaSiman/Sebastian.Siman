import { SplitContentTopStyle, PerfilImg } from "@/styles/home-style";
import image from "@/assets/perfil.webp"; // 192px: se muestra a 64px, 3x para pantallas densas

import { SwitchLanguage } from "@/components/home/SwitchLanguage";
import { useLanguage } from "@/hook/useContextProvider";
import { useWindowDimensions } from "@/hook/useWindowDimensions";
import { Freelancer } from "@/components/home/Freelancer";
import { SwitchTheme } from "@/components/home/SwitchTheme";
import DigitalClock from "@/components/home/DigitalClock";
import { ContactLinks } from "./ContactLinks";

const SecondSection = ({ handleCursorXs, handleCursorSmall, paused }) => {
  const { texts } = useLanguage();
  const orientacion = useWindowDimensions();
  const isVertical = orientacion === "esVertical" || orientacion === "esCuadrado";

  return (
    <>
      <SplitContentTopStyle $right>
        <SwitchTheme />
        <SwitchLanguage />
        <DigitalClock paused={paused} />
      </SplitContentTopStyle>
      {isVertical && (
        <SplitContentTopStyle>
          <PerfilImg src={image} alt="Sebastián Siman" fetchPriority="high" />
          <Freelancer text1={texts.freelance} text2={texts.freelanceLimit} />
        </SplitContentTopStyle>
      )}
      {!isVertical && <ContactLinks onMouseEnter={handleCursorXs} onMouseLeave={handleCursorSmall} />}
    </>
  );
};

export default SecondSection;

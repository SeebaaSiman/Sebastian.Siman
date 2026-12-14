import { Link } from "react-router";
import { useLanguage } from "@/hook/useContextProvider";
import { BtnUnderline } from "@/styles/buttons";
import { SplitContentTopStyle, SplitContentBottomStyle, PerfilImg } from "@/styles/home-style";
import { Freelancer } from "@/components/home/Freelancer";

import image from "@/assets/perfil.webp";
import { useWindowDimensions } from "@/hook/useWindowDimensions";
import TypewriterEffect from "@/components/home/TypewriterEffect";
import { ContactLinks } from "./ContactLinks";

const FirstSection = ({ handleCursorXs, handleCursorSmall, paused }) => {
  const { texts } = useLanguage();
  const orientacion = useWindowDimensions();
  const isVertical = orientacion === "esVertical" || orientacion === "esCuadrado";
  const hover = { onMouseEnter: handleCursorXs, onMouseLeave: handleCursorSmall };

  return (
    <>
      {!isVertical && (
        <SplitContentTopStyle>
          <PerfilImg src={image} alt="Sebastián Siman" fetchPriority="high" />
          <Freelancer text1={texts.freelance} text2={texts.freelanceLimit} />
        </SplitContentTopStyle>
      )}
      <TypewriterEffect developer={texts.developer} paused={paused} />

      <SplitContentBottomStyle as="nav" aria-label={texts.infoLabel}>
        <p>{texts.infoLabel}</p>
        <hr />
        <div>
          <BtnUnderline as={Link} to="about" {...hover}>
            {texts.buttonAbout}
          </BtnUnderline>
          <BtnUnderline as={Link} to="projects" {...hover}>
            {texts.buttonProject}
          </BtnUnderline>
          <BtnUnderline as={Link} to="certificates" {...hover}>
            {texts.buttonCertificates}
          </BtnUnderline>
        </div>
      </SplitContentBottomStyle>
      {isVertical && <ContactLinks {...hover} />}
    </>
  );
};

export default FirstSection;

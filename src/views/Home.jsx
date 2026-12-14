import SplitSection from "@/components/home/SplitSection";
import FirstSection from "@/components/home/sections/FirstSection";
import SecondSection from "@/components/home/sections/SecondSection";
import { NavOutlet } from "@/components/NavOutlet";

import { useHome } from "@/hook/useHome";
import { useLastOutlet } from "@/hook/useLastOutlet";
import { useWindowDimensions } from "@/hook/useWindowDimensions";
import { useCustomCursorContext } from "@/hook/useContextProvider";
import useDeviceType from "@/hook/useDeviceType";

import { HomeOutletStyle, HomeStyle } from "@/styles/home-style";

const Home = () => {
  const deviceType = useDeviceType();
  const orientacion = useWindowDimensions();
  const { isAnimating, handleBack, handleTransitionEnd, textButton } = useHome();

  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();
  const isVertical = orientacion === "esVertical" || orientacion === "esCuadrado";
  const firstSectionDir = isVertical ? "bottom" : "left";
  const secondSectionDir = isVertical ? "top" : "right";

  // El panel sigue mostrando la sección mientras se cierra
  const { shown: outlet, clear: clearOutlet } = useLastOutlet();

  const handleOutletTransitionEnd = (e) => {
    // ignorar eventos de hijos y de otras propiedades
    if (e.target !== e.currentTarget || e.propertyName !== "scale") return;
    // recién ahora se desmonta el contenido
    if (!isAnimating) clearOutlet();
  };

  return (
    <HomeStyle className={deviceType === "desktop" ? "idle-cursor" : undefined}>
      <SplitSection
        direction={firstSectionDir}
        isOpen={isAnimating}
        handleTransitionEnd={handleTransitionEnd}
      >
        {/* con el panel abierto no se ven, así que se pausan */}
        <FirstSection {...{ handleCursorXs, handleCursorSmall }} paused={isAnimating} />
      </SplitSection>

      <HomeOutletStyle className={isAnimating ? "active" : ""} onTransitionEnd={handleOutletTransitionEnd}>
        <NavOutlet {...{ handleBack, textButton }} />

        {outlet}
      </HomeOutletStyle>

      <SplitSection
        direction={secondSectionDir}
        isOpen={isAnimating}
        handleTransitionEnd={handleTransitionEnd}
      >
        <SecondSection {...{ handleCursorXs, handleCursorSmall }} paused={isAnimating} />
      </SplitSection>
    </HomeStyle>
  );
};

export default Home;

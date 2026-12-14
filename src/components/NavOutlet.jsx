import { useLocation } from "react-router";
import { BtnGlass } from "./BtnGlass";
import styled from "styled-components";
import { device } from "@/styles/device";
import { SwitchTheme } from "./home/SwitchTheme";
import { SwitchLanguage } from "./home/SwitchLanguage";

export const NavOutlet = ({ handleBack, textButton }) => {
  const location = useLocation().pathname;
  return (
    <NavOutletStyle>
      <BtnGlass fn={handleBack}>{textButton}</BtnGlass>
      <p>{location}</p>
      <WrapperSwitch>
        <SwitchTheme />
        <SwitchLanguage />
      </WrapperSwitch>
    </NavOutletStyle>
  );
};
const NavOutletStyle = styled.div`
  width: 100%;
  height: 10vh;
  font-family: "Bebas Neue", sans-serif;
  font-size: 14px;
  font-weight: 400;
  letter-spacing: 0.1em;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0 12px;
  color: ${(props) => props.theme.text};

  @media ${device.tablet} {
    gap: 1rem;
    padding: 0 22px;
  }

  /* en pantallas angostas se oculta la ruta */
  p {
    display: none;
  }
  @media ${device.mobileL} {
    p {
      flex: 1 1 0;
      min-width: 0;
      text-align: center;
      overflow-wrap: anywhere;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }
  }
`;
const WrapperSwitch = styled.div`
  flex: none;
  display: flex;
  align-items: start;
  gap: 6px;

  @media ${device.tablet} {
    padding: 1rem;
  }
`;

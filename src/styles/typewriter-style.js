import styled from "styled-components";
import { BlinkCarete, scaleUpCenter } from "./animations";

export const TypewriterStyle = styled.div`
  margin: auto;
  display: inline-block;
  width: 80%;
  font-family: "Boska", sans-serif;
  font-size: 44px;
  animation: ${scaleUpCenter} 0.6s ease-in-out forwards;

  span {
    border-right: 2px solid currentColor;
    padding-right: 5px;
    color: ${(props) => props.theme.text};
    text-shadow: ${(props) => props.theme.shadow_light};
    animation: ${BlinkCarete} 1.3s step-end infinite;
  }
`;

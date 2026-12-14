import styled from "styled-components";
import { outlineKeys, ScaleUpLeft } from "./animations.js";

export const FreelancerStyle = styled.div`
  color: ${(props) => props.theme.text};
  height: 100%;
  font-family: "Zodiak", sans-serif;
  transition: ${(props) => props.theme.transition};
  animation: ${ScaleUpLeft} 0.6s ease-in-out;

  h1 {
    font-family: "Boska", sans-serif;
    text-shadow: ${(props) => props.theme.shadow_light};
  }
  p {
    font-size: 14px;
    text-shadow: ${(props) => props.theme.shadow_light2};
  }
`;
export const FreelancePulseContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: start;
  gap: 8px;
  p {
    color: ${(props) => props.theme.grey};
    text-shadow: ${(props) => props.theme.shadow_light2};
  }
  span {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 10px;
    height: 10px;
    border: solid 2px rgb(255, 207, 64);
    border-radius: 50%;
    background-color: rgb(255, 207, 64);
  }
  div {
    position: absolute;
    transform: translate(-50%, -50%);
    width: 20px;
    height: 20px;
    border-radius: 50%;
    transition: ${(props) => props.theme.transition};
    animation: ${outlineKeys} 2s ease-in-out infinite;
  }
`;

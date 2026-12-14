import styled from "styled-components";

export const HorizontalScrollContainer = styled.div`
  display: flex;
  width: 200%;
  scroll-behavior: smooth;
  gap: 2rem;
  transition: all 0.8s ease-in-out;
  background-color: ${(props) => props.theme.body};
  background-attachment: fixed;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: ${(props) => props.theme.body};
    pointer-events: none;
  }

  html.vt-project & {
    transition: none;
  }
`;

export const Content = styled.div`
  position: relative;
  width: 100vw;
  height: 100%;
  scroll-snap-align: start;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: center;
`;

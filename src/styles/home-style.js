import { scaleUpCenter } from "./animations";
import styled from "styled-components";

export const HomeStyle = styled.main`
  position: relative;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background: ${(props) => props.theme.body};

  &.idle-cursor {
    cursor: none;
  }
`;
export const HomeOutletStyle = styled.section`
  background-color: ${(props) => props.theme.body};
  height: 100dvh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: start;
  scale: 0;
  visibility: hidden;
  transition: all 3.2s cubic-bezier(0.48, 0.89, 0.35, 1);
  &.active {
    position: relative;
    visibility: visible;
    scale: 1;
  }
  &:not(.active) {
    pointer-events: none;
  }
`;
export const SplitSectionStyle = styled.aside`
  position: absolute;

  background: ${(props) => props.theme.split_bg};

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  z-index: 800;
  visibility: visible;

  transition:
    box-shadow 0.4s cubic-bezier(0.48, 0.89, 0.35, 1) 0s,
    transform 2.2s cubic-bezier(0.48, 0.89, 0.35, 1) 0.4s,
    visibility 2.6s cubic-bezier(0.48, 0.89, 0.35, 1);
  &.open {
    visibility: hidden;
  }
  &.left {
    top: 0;
    left: 0;
    height: 100vh;
    width: 51%;
    transform: translateX(0%);
    box-shadow: 0px 0 0px rgba(0, 0, 0, 0.5);
  }
  &.left.open {
    transform: translateX(-100%);
    box-shadow: 15px 0 30px rgba(0, 0, 0, 0.5);
  }

  &.right {
    top: 0;
    right: 0;
    height: 100vh;
    width: 51%;
    transform: translateX(0%);
    box-shadow: 0px 0 0px rgba(0, 0, 0, 0.5);
  }

  &.right.open {
    transform: translateX(100%);
    box-shadow: -15px 0 30px rgba(0, 0, 0, 0.5);
  }

  &.top {
    top: 0;
    left: 0;
    height: 51%;
    width: 100vw;
    transform: translateX(0%);
    box-shadow: 0px 0 0px rgba(0, 0, 0, 0.5);
  }
  &.top.open {
    transform: translateY(-100%);
    box-shadow: 15px 0 30px rgba(0, 0, 0, 0.5);
  }
  &.bottom {
    bottom: 0;
    left: 0;
    height: 51%;
    width: 100vw;
    transform: translateX(0%);
    box-shadow: 0px 0 0px rgba(0, 0, 0, 0.5);
  }
  &.bottom.open {
    transform: translateY(100%);
    box-shadow: 15px 0 30px rgba(0, 0, 0, 0.5);
  }
`;
export const SplitContentTopStyle = styled.div`
  margin-bottom: auto;
  padding: 1rem;
  display: flex;
  justify-content: ${(props) => (props.$right ? "end" : "start")};
  align-items: ${(props) => (props.$right ? "start" : "start")};
  width: 100%;
  gap: 6px;
`;
export const PerfilImg = styled.img`
  max-width: 64px;
  max-height: 100%;
  object-fit: cover;
  border-radius: 50%;
  transition: ${(props) => props.theme.transition};

  animation: ${scaleUpCenter} 0.6s ease-in-out forwards;
  &:hover {
    scale: 1.01;
    box-shadow: 1px 2px 3px #000000;
  }
`;
export const SplitContentBottomStyle = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: ${(props) => (props.$right ? "end" : "start")};
  gap: 8px;
  width: 100%;
  height: 8vh;
  p {
    font-family: "Boska", sans-serif;
    text-shadow: 1px 1px 0 rgba(0, 0, 0, 0.85);
    color: ${(props) => props.theme.text};
  }
  hr {
    width: 70%;
    height: 1px;
    border-radius: 30%;
    color: ${(props) => props.theme.text};
  }
  div {
    display: flex;
    gap: 22px;
    align-items: center;
  }
`;

import styled from "styled-components";
import { showbrightness, showUnderlineHover } from "./animations";

export const BtnUnderline = styled.a`
  font-family: "Bebas Neue", sans-serif;
  appearance: none;
  border: none;
  text-decoration: none;
  text-shadow: ${(props) => props.theme.shadow_light2};

  color: ${(props) => props.theme.text};
  background-color: transparent;
  transition: ${(props) => props.theme.transition};
  font-size: 1rem;
  animation: ${showUnderlineHover} 0.5s ease-in-out forwards;
  cursor: inherit;
  @media (min-width: 500px) {
    font-size: 1.2rem;
  }

  &::before {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px;
    background-color: ${(props) => props.theme.text};
    border-radius: 4px;
    scale: 0;
    transform-origin: left;
    transition: ${(props) => props.theme.transition};
  }
  &:hover::before,
  &:focus-visible::before {
    scale: 1;
  }
  @media (prefers-reduced-motion: reduce) {
    &::before {
      transition: none;
    }
  }
`;
export const BtnGlassStyle = styled.a`
  cursor: none;
  font-family: "Bebas Neue", sans-serif;
  z-index: 50;
  background-color: transparent;
  border: 2px solid transparent;
  border-radius: 0;
  box-sizing: border-box;
  display: inline-block;
  font-weight: 700;
  letter-spacing: 0.05em;
  margin: 0;
  appearance: none; /* también se usa como <button> */
  color: ${(props) => props.theme.text};
  overflow: visible;
  padding: 10px 15px;
  border-radius: 0px;
  text-align: center;
  text-decoration: none;
  text-transform: none;
  transition: ${(props) => props.theme.transition};
  user-select: none;
  &::before {
    content: " ";
    rotate: 90deg;
    width: 1rem;
    height: 2px;
    background: ${(props) => props.theme.text};
    top: 45%;
    left: 1.1em;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);

    position: absolute;
    transform: translateY(-50%);
    transform-origin: center;
    transition: ${(props) => props.theme.transition};
  }

  & .text {
    font-size: 16px;
    font-weight: 400;
    padding-left: 1.5em;
    display: block;
    text-align: left;
    transition: all 0.3s ease-in-out;
    text-transform: uppercase;
    text-decoration: none;
    color: ${(props) => props.theme.text};
    transition: ${(props) => props.theme.transition};
  }

  & .top-key {
    height: 1.3px;
    width: 1.5625rem;
    top: -2px;
    left: 0.625rem;
    position: absolute;
    background: ${(props) => props.theme.text};
    transition: ${(props) => props.theme.transition};
  }

  & .bottom-key-1 {
    height: 1.3px;
    width: 1.5625rem;
    right: 1.875rem;
    bottom: -2px;
    position: absolute;
    background: ${(props) => props.theme.text};
    transition: ${(props) => props.theme.transition};
  }

  & .bottom-key-2 {
    height: 1.3px;
    width: 0.625rem;
    right: 0.625rem;
    bottom: -2px;
    position: absolute;
    background: ${(props) => props.theme.text};
    transition: ${(props) => props.theme.transition};
  }

  &:hover {
    color: black;
    background: white;
    border-radius: 10px;
    border: 2px solid transparent;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.8);
    transition: ${(props) => props.theme.transition};
  }

  &:hover::before {
    rotate: 0deg;
    top: 50%;

    width: 0.3375rem;
    background: black;
    transition: ${(props) => props.theme.transition};
  }

  &:hover .text {
    color: black;
    transform: translateX(-0.5em);
    transition: ${(props) => props.theme.transition};
  }

  &:hover .top-key {
    left: -2px;
    width: 0px;
    transition: ${(props) => props.theme.transition};
  }

  &:hover .bottom-key-1,
  &:hover .bottom-key-2 {
    right: 0;
    width: 0;
    transition: ${(props) => props.theme.transition};
  }
  &:active {
    scale: 0.96;
    transition: ${(props) => props.theme.transition};
  }
`;
export const BtnAbout = styled.button`
  position: absolute;
  left: 50%;
  border: none;
  appearance: none;
  background-color: transparent;
  z-index: 50;
  cursor: none;
  color: ${(props) => props.theme.text};
  mix-blend-mode: difference;
  transform: translate(-50%, -50%);
  transition: ${(props) => props.theme.transition};
  animation: ${showbrightness} 1.6s cubic-bezier(0.48, 0.89, 0.35, 1) infinite;
  &:hover {
    scale: 1.1;
    animation: none;
  }
  &:active {
    scale: 0.9;
    animation: none;
  }
`;

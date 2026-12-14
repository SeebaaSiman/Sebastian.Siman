import { useClock } from "@/hook/useClock";
import styled from "styled-components";
import { ScaleUpRight } from "@/styles/animations";

const DigitalClock = ({ paused }) => {
  const digitalTime = useClock(paused);
  return <ClockStyle>{digitalTime}</ClockStyle>;
};

export default DigitalClock;
const ClockStyle = styled.p`
  height: 30px;
  font-family: "Boska", sans-serif;
  font-size: 22px;
  font-variant-numeric: tabular-nums;
  text-shadow: ${(props) => props.theme.shadow_light};
  color: ${(props) => props.theme.text};
  display: flex;
  justify-content: center;
  align-items: center;
  animation: ${ScaleUpRight} 0.6s ease-in-out;
`;

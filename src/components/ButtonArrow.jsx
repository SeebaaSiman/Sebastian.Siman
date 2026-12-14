import { ArrowIcon } from "@/styles/button-link-style";

export const ButtonArrow = ({ back = false }) => (
  <ArrowIcon
    $back={back}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </ArrowIcon>
);

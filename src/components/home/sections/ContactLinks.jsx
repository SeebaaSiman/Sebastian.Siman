import { Link } from "react-router";
import { useLanguage } from "@/hook/useContextProvider";
import { BtnUnderline } from "@/styles/buttons";
import { SplitContentBottomStyle } from "@/styles/home-style";

export const ContactLinks = ({ onMouseEnter, onMouseLeave }) => {
  const { texts } = useLanguage();
  const hover = { onMouseEnter, onMouseLeave };
  const external = { target: "_blank", rel: "noopener noreferrer", ...hover };

  return (
    <SplitContentBottomStyle as="nav" aria-label={texts.contactLabel} $right>
      <p>{texts.contactLabel}</p>
      <hr />
      <div>
        <BtnUnderline as={Link} to="cv" {...hover}>
          CV
        </BtnUnderline>
        <BtnUnderline href="mailto:seebaasiman@gmail.com" {...hover}>
          Email
        </BtnUnderline>
        <BtnUnderline href="https://www.linkedin.com/in/sebasti%C3%A1nsiman/" {...external}>
          LinkedIn
        </BtnUnderline>
        <BtnUnderline href="https://github.com/SeebaaSiman" {...external}>
          GitHub
        </BtnUnderline>
      </div>
    </SplitContentBottomStyle>
  );
};

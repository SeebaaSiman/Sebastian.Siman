import styled from "styled-components";
import { device } from "@/styles/device";
import { BtnGlass } from "@/components/BtnGlass";
import { useLanguage } from "@/hook/useContextProvider";
import pdfFile from "@/assets/Sebastian_Siman.pdf";

// Chrome en Android no muestra PDFs en un iframe
const canShowPdf = typeof navigator === "undefined" || navigator.pdfViewerEnabled !== false;

const CV = () => {
  const { texts } = useLanguage();
  const t = texts.cv;

  return (
    <CVStyle>
      {canShowPdf ? (
        <iframe src={pdfFile} title={t.title} />
      ) : (
        <NoPreview>
          <p>{t.noPreview}</p>
          <div>
            <BtnGlass ahref={pdfFile} target="_blank" rel="noopener noreferrer">
              {t.open}
            </BtnGlass>
            <BtnGlass ahref={pdfFile} download="CV_Sebastian_Siman.pdf">
              {t.download}
            </BtnGlass>
          </div>
        </NoPreview>
      )}
    </CVStyle>
  );
};

export default CV;
const CVStyle = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  width: 100vw;
  height: 100dvh;
  transition: ${(props) => props.theme.transition};
  iframe {
    border-radius: 8px;
    border: none;
    margin: 0 10px;
    width: 95%;
    height: calc(100dvh - 70px);
    box-shadow: ${(props) => props.theme.cardShadow};
    transition: ${(props) => props.theme.transition};
    @media ${device.tablet} {
      width: 80%;
    }
  }
`;
const NoPreview = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  padding: 2rem;
  text-align: center;
  color: ${(props) => props.theme.text};

  p {
    max-width: 32ch;
    color: ${(props) => props.theme.grey};
  }
  div {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1.5rem;
  }
`;

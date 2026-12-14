import { CertificateCard } from "@/components/CertificateCard";
import { useCustomCursorContext, useLanguage } from "@/hook/useContextProvider";
import { useCertificate } from "@/hook/useCertificate";
import {
  CallToActionCard,
  CertificateContainer,
  CertificatePage,
  CertificatesGrid,
  HeaderCertificate,
  PrimaryButton,
} from "@/styles/certificates-style";

const Certificates = () => {
  const { handleCursorXs, handleCursorSmall } = useCustomCursorContext();
  const { texts } = useLanguage();
  const t = texts.certificatesPage;
  const arrCertificates = useCertificate();

  return (
    <CertificatePage>
      <CertificateContainer>
        <HeaderCertificate>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </HeaderCertificate>

        <CertificatesGrid>
          {arrCertificates.map((cert) => (
            <CertificateCard key={cert.id} {...{ cert, labels: t.card, handleCursorXs, handleCursorSmall }} />
          ))}
        </CertificatesGrid>

        <CallToActionCard>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaText}</p>
          <PrimaryButton
            onMouseEnter={handleCursorXs}
            onMouseLeave={handleCursorSmall}
            href="mailto:seebaasiman@gmail.com"
          >
            {t.ctaButton}
          </PrimaryButton>
        </CallToActionCard>
      </CertificateContainer>
    </CertificatePage>
  );
};
export default Certificates;

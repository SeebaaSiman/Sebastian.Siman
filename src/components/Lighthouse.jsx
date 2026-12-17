import { Section, LighthouseList, LighthouseFooter } from "@/styles/product-details-style";
import { ButtonLink } from "@/styles/button-link-style";
import { ButtonArrow } from "@/components/ButtonArrow";

export const Lighthouse = ({
  lighthouse,
  anim,
  demo,
  t,
  formatMonth,
  language,
  scoreLevel,
  pageSpeedUrl,
  cursor,
  LIGHTHOUSE_KEYS,
}) => {
  return (
    <>
      {lighthouse && (
        <Section {...anim()}>
          <h3>Lighthouse</h3>
          <LighthouseList>
            {LIGHTHOUSE_KEYS.map((key) => (
              <li key={key}>
                <strong data-score={scoreLevel(lighthouse[key])}>{lighthouse[key]}</strong>
                <span>{t.lighthouseLabels[key]}</span>
              </li>
            ))}
          </LighthouseList>
          <LighthouseFooter>
            {lighthouse.date && (
              <small>
                {t.measuredOn} · {formatMonth(lighthouse.date, language)}
              </small>
            )}
            {demo && (
              <ButtonLink href={pageSpeedUrl(demo)} target="_blank" rel="noopener noreferrer" {...cursor}>
                {t.pageSpeed}
                <ButtonArrow />
              </ButtonLink>
            )}
          </LighthouseFooter>
        </Section>
      )}
    </>
  );
};

import React from 'react';
import styled from 'styled-components';
import SEO from '../seo/site.json';

/** Visible FAQ; mirrors the FAQPage JSON-LD written by scripts/seo-build.mjs. */
const SeoFaq: React.FC = () => (
  <FaqSection id="faq" aria-labelledby="faq-title">
    <FaqTitle id="faq-title">{SEO.faqTitle}</FaqTitle>
    <FaqIntro>{SEO.intro}</FaqIntro>
    <FaqList>
      {(SEO.faq as [string, string][]).map(([q, a]) => (
        <FaqItem key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </FaqItem>
      ))}
    </FaqList>
  </FaqSection>
);

const FaqSection = styled.section`
  margin: 40px 0;
  background: ${(p) => p.theme.colors.white};
  border-radius: ${(p) => p.theme.borderRadius.md};
  box-shadow: ${(p) => p.theme.shadows.sm};
  padding: 32px;

  @media (max-width: ${(p) => p.theme.breakpoints.sm}) {
    padding: 24px 18px;
  }
`;

const FaqTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: ${(p) => p.theme.colors.text};
  margin-bottom: 12px;
`;

const FaqIntro = styled.p`
  color: ${(p) => p.theme.colors.lightText};
  line-height: 1.6;
  max-width: 820px;
  margin-bottom: 20px;
`;

const FaqList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 32px;

  @media (max-width: ${(p) => p.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FaqItem = styled.div`
  border-top: 1px solid ${(p) => p.theme.colors.border};
  padding: 16px 0;

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${(p) => p.theme.colors.text};
    margin-bottom: 6px;
  }

  p {
    font-size: 14px;
    line-height: 1.6;
    color: ${(p) => p.theme.colors.lightText};
  }
`;

export default SeoFaq;

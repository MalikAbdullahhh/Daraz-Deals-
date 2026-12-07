import React from 'react';
import styled from 'styled-components';
import { FaTags, FaExternalLinkAlt, FaUserShield, FaCode } from 'react-icons/fa';
import SEO from '../seo/site.json';

const VALUES = [
  { icon: <FaTags />, title: 'Curated deals', text: 'Products are picked by hand and grouped by category, with discounts and flash deals highlighted.' },
  { icon: <FaExternalLinkAlt />, title: 'Buy on Daraz', text: 'Every “Buy on Daraz” button opens the product on daraz.pk through an affiliate link. Orders, payment and delivery happen on Daraz.' },
  { icon: <FaUserShield />, title: 'Admin panel', text: 'A login-protected admin panel manages products, categories, reviews and each product’s affiliate URL.' },
  { icon: <FaCode />, title: 'Open source', text: 'React, TypeScript and styled-components on the frontend; an Express and MongoDB API on the backend.' },
];

const AboutUs: React.FC = () => {
  return (
    <Container>
      <PageHeader>
        <HeaderTitle>About Daraz Deals</HeaderTitle>
        <HeaderText>An independent Daraz affiliate deals website</HeaderText>
      </PageHeader>

      <Content>
        <Section>
          <SectionTitle>What this site is</SectionTitle>
          <Text>{SEO.intro}</Text>
          <Text>{SEO.disclaimer}</Text>
        </Section>

        <Grid>
          {VALUES.map((v) => (
            <GridItem key={v.title}>
              <ValueIcon>{v.icon}</ValueIcon>
              <ValueTitle>{v.title}</ValueTitle>
              <ValueText>{v.text}</ValueText>
            </GridItem>
          ))}
        </Grid>

        <Section>
          <SectionTitle>How affiliate links work</SectionTitle>
          <Text>
            Each product on Daraz Deals stores a link from the Daraz affiliate programme. When you click “Buy on Daraz”, the product opens on Daraz, and a qualifying purchase can earn this site a commission at no extra cost to you. Prices and stock shown here can change — the price on Daraz is the one that applies.
          </Text>
        </Section>

        <JoinSection>
          <JoinTitle>Who built it</JoinTitle>
          <JoinText>
            Daraz Deals was designed and built by Abdullah Malik at Fluxwright, a digital studio for AI, web and mobile products. The full source code is on GitHub.
          </JoinText>
          <JoinButton href={SEO.repo} target="_blank" rel="noopener noreferrer">View the source code</JoinButton>
        </JoinSection>
      </Content>
    </Container>
  );
};

// Styled Components
const Container = styled.div`
  width: 100%;
`;

const PageHeader = styled.div`
  background-color: ${props => props.theme.colors.primary};
  padding: 60px 0;
  text-align: center;
  color: white;
`;

const HeaderTitle = styled.h1`
  font-size: 36px;
  margin-bottom: 15px;
`;

const HeaderText = styled.p`
  font-size: 18px;
`;

const Content = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 50px ${props => props.theme.spacing.md};
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: 30px ${props => props.theme.spacing.md};
  }
`;

const Section = styled.section`
  margin-bottom: 40px;
`;

const SectionTitle = styled.h2`
  font-size: 28px;
  margin-bottom: 20px;
  color: ${props => props.theme.colors.text};
`;

const Text = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${props => props.theme.colors.text};
  margin-bottom: 20px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  margin: 40px 0;
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const GridItem = styled.div`
  background-color: white;
  border-radius: 8px;
  padding: 25px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
  }
`;

const ValueIcon = styled.div`
  font-size: 30px;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 15px;
`;

const ValueTitle = styled.h3`
  font-size: 20px;
  margin-bottom: 10px;
  color: ${props => props.theme.colors.text};
`;

const ValueText = styled.p`
  font-size: 15px;
  color: ${props => props.theme.colors.textLight};
  line-height: 1.5;
`;

const ImageSection = styled.div`
  margin: 40px 0;
  text-align: center;
`;

const Image = styled.img`
  max-width: 100%;
  border-radius: 8px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
`;

const StatsSection = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 50px 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-wrap: wrap;
  }
`;

const StatItem = styled.div`
  flex: 1;
  text-align: center;
  padding: 0 15px;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-basis: 50%;
    margin-bottom: 20px;
  }
`;

const StatNumber = styled.div`
  font-size: 36px;
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
  margin-bottom: 5px;
`;

const StatText = styled.div`
  font-size: 16px;
  color: ${props => props.theme.colors.text};
`;

const JoinSection = styled.div`
  background-color: ${props => props.theme.colors.lightGray};
  border-radius: 8px;
  padding: 30px;
  text-align: center;
  margin-top: 50px;
`;

const JoinTitle = styled.h2`
  font-size: 24px;
  margin-bottom: 15px;
  color: ${props => props.theme.colors.text};
`;

const JoinText = styled.p`
  font-size: 16px;
  line-height: 1.6;
  color: ${props => props.theme.colors.text};
  margin-bottom: 20px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
`;

const JoinButton = styled.a`
  display: inline-block;
  background-color: ${props => props.theme.colors.primary};
  color: white;
  border: none;
  padding: 12px 25px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  text-decoration: none;
  
  &:hover {
    background-color: ${props => props.theme.colors.secondary};
  }
`;

export default AboutUs; 
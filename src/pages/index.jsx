import React from 'react';
import styled from 'styled-components';

import Layout from '../components/Layout';
import SEO from '../components/Seo';

import Hero from '../components/Hero';
import ProjectsSection from '../components/ProjectsSection';
import WorkSection from '../components/WorkSection';
import { SIZES } from '../tokens';

const SectionWrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 80px;
  margin-bottom: 80px;

  @media (max-width: ${SIZES.BREAK_SM}) {
    margin-bottom: 80px;
  }
`;

const IndexPage = () => (
  <Layout>
    <SEO title="Joseph Wang" hideTitle={true} />
    <SectionWrapper>
      <Hero />
      <ProjectsSection />
      <WorkSection />
    </SectionWrapper>
  </Layout>
);

export default IndexPage;

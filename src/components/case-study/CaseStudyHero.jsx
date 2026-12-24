import React from 'react';
import styled from 'styled-components';

import gridBackground, { gridHeight } from '../../elements/gridBackground';
import H1 from '../../elements/H1';

import { SIZES } from '../../tokens';
import CaseStudyImage from './CaseStudyImage';

export const INTRO_ID = 'intro';

const Wrapper = styled.div`
  position: relative;
  isolation: isolate;
  /* Linking to the intro scrolls to the very top of the page */
  scroll-margin-top: 200px;
  outline: none;
  margin-top: 73px;

  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${H1} {
    margin-bottom: 4px;
  }

  /* Starts just below the page header */
  &::before {
    ${gridBackground}
    top: -38px;
    height: ${gridHeight(5)};
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    margin-top: 56px;
  }
`;

const CaseStudyHero = ({ title, image }) => (
  <Wrapper id={INTRO_ID} tabIndex={-1}>
    <H1>{title}</H1>
    <CaseStudyImage src={image} />
  </Wrapper>
);

export default CaseStudyHero;

import React from 'react';
import styled from 'styled-components';

import gridBackground from '../../elements/gridBackground';
import H2 from '../../elements/H2';
import ProjectItem from '../ProjectItem';
import { PROJECTS } from '../../projects';
import { SIZES } from '../../tokens';

const Wrapper = styled.aside`
  position: relative;
  isolation: isolate;
  /* On desktop this makes the grid exactly 5 rows high, keeping lines crisp */
  padding: 40px 0 75px;

  /* The top border of the footer closes the grid */
  &::before {
    ${gridBackground}
    top: 0;
    bottom: 0;
    border-bottom: none;
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    padding-bottom: 40px;
  }
`;

const NextCaseStudy = ({ path }) => (
  <Wrapper>
    <H2>Next case study</H2>
    <ProjectItem {...PROJECTS.find((project) => project.href === path)} />
  </Wrapper>
);

export default NextCaseStudy;

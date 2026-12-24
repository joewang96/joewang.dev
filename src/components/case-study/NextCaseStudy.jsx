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
  padding-top: 40px;

  /* The grid runs past the card, into the space above the footer */
  &::before {
    ${gridBackground}
    top: 0;
    /* On desktop this makes the height exactly 5 rows, keeping lines crisp */
    bottom: -77px;
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    &::before {
      bottom: -40px;
    }
  }
`;

const NextCaseStudy = ({ path }) => (
  <Wrapper>
    <H2>Next case study</H2>
    <ProjectItem {...PROJECTS.find((project) => project.href === path)} />
  </Wrapper>
);

export default NextCaseStudy;

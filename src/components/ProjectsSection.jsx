import React from 'react';
import styled from 'styled-components';
import gridBackground from '../elements/gridBackground';
import H2 from '../elements/H2';
import ProjectItem from './ProjectItem';
import { PROJECTS } from '../projects';
import { SIZES } from '../tokens';

const Wrapper = styled.section`
  scroll-margin-top: ${SIZES.SCROLL_MARGIN};
  outline: none;
`;

const ProjectList = styled.div`
  position: relative;
  isolation: isolate;
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 24px;
  padding: 16px 0;

  /* Full-width grid behind the cards */
  &::before {
    ${gridBackground}
    top: 0;
    /* On desktop this makes the height exactly 10 rows, keeping lines crisp */
    bottom: -4px;
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    gap: 18px;
  }
`;

const ProjectsSection = () => (
  <Wrapper id="work" tabIndex={-1}>
    <H2>Selected work</H2>
    <ProjectList>
      {PROJECTS.map((project) => (
        <ProjectItem key={project.href} {...project} />
      ))}
    </ProjectList>
  </Wrapper>
);

export default ProjectsSection;

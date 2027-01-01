import React from 'react';
import styled from 'styled-components';

import ButtonLink from './ButtonLink';
import H1 from '../elements/H1';
import P from '../elements/P';
import EmailButton from './EmailButton';

import { PATHS, SIZES } from '../tokens';

const Body = styled.div`
  text-align: left;
  margin: auto;

  ${P} + ${P} {
    margin-top: 16px;
  }
`;

const TitleContainer = styled.div``;

const ActionContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex: 1;
  gap: 12px;
  flex-wrap: wrap;
`;

const Wrapper = styled.div`
  position: relative;
  margin-top: ${SIZES.HERO_TOP_SPACE};

  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${H1} {
    gap: 28px;
    margin-bottom: 4px;
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    margin-top: 56px;
  }
`;

const Hero = () => (
  <Wrapper>
    <TitleContainer>
      <H1>
        I <i>design</i> and <i>build</i> products for complex, technical
        systems.
      </H1>
    </TitleContainer>
    <Body>
      <P>
        I work across the full design process, from user research and product
        strategy to prototyping in code and final interactions.
      </P>
      <P>
        At HubSpot, my focus was workflow automation, AI agents, and developer
        tooling. I started out as a software engineer, so I design with a close
        understanding of how products get built.
      </P>
    </Body>
    <ActionContainer>
      <ButtonLink
        href="https://www.linkedin.com/in/josephwang96/"
        target="_blank"
      >
        LinkedIn
      </ButtonLink>
      <ButtonLink href={PATHS.RESUME} target="_blank">
        Résumé
      </ButtonLink>
      <EmailButton>Email</EmailButton>
    </ActionContainer>
  </Wrapper>
);

export default Hero;

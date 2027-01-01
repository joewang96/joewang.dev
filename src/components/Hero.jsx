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
        At{' '}
        <a href="https://www.hubspot.com" target="_blank">
          HubSpot
        </a>
        , I led design work for B2B workflow automation, internal developer
        tooling, and human-AI interactions. Before that, I helped build and
        maintain HubSpot’s design system as a senior software engineer.
      </P>
      <P>
        I work comfortably across the full product design spectrum, from product
        strategy and user research to interaction design and prototyping in
        code.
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

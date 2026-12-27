import React from 'react';
import styled from 'styled-components';

import ButtonLink from './ButtonLink';
import H1 from '../elements/H1';
import P from '../elements/P';
import ItalicSubtitle from '../elements/ItalicSubtitle';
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
  margin-top: 73px;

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
      <H1>Joe Wang</H1>
      <ItalicSubtitle>Senior Product Designer</ItalicSubtitle>
    </TitleContainer>
    <Body>
      <P>
        I'm a product designer and former senior software engineer who turns
        complex systems into simple, easy to use experiences.
      </P>
      <P>
        With 6+ years working across B2B workflow automation, agentic systems,
        developer tooling, and design systems I bridge design and engineering by
        prototyping in real code with AI and enjoy working closely with
        cross-functional partners.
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

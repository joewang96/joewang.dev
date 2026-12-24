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
  gap: 8px;
`;

const Wrapper = styled.div`
  position: relative;
  margin-top: 73px;

  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 32px;

  ${H1} {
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
      <ItalicSubtitle>
        Senior Product Designer, formerly @ HubSpot
      </ItalicSubtitle>
    </TitleContainer>
    <Body>
      <P>
        I’m a product and UX designer with a strong technical background. I have
        experience working on enterprise workflow automation, AI orchestration,
        and developer ecosystems — always ensuring powerful but potentially
        complex functionality remains easy to use.
      </P>
      <P>
        Utilizing my background as a software engineer, I can collaborate
        closely with engineering teams to navigate platform constraints, rapidly
        prototype interactions, and bridge the gap between technical reality and
        design vision.
      </P>
    </Body>
    <ActionContainer>
      <ButtonLink
        href="https://www.linkedin.com/in/joseph-wang-7b0751129/"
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

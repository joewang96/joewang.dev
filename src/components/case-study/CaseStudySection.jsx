import React from 'react';
import styled from 'styled-components';

import H2 from '../../elements/H2';
import { SIZES } from '../../tokens';

export const getSectionId = (title) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  scroll-margin-top: ${SIZES.SCROLL_MARGIN};
  outline: none;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

// The title is also used for the table of contents
const CaseStudySection = ({ title, children }) => (
  <Wrapper id={getSectionId(title)} tabIndex={-1}>
    <H2>{title}</H2>
    <ContentWrapper>{children}</ContentWrapper>
  </Wrapper>
);

export default CaseStudySection;

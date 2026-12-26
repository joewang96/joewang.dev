import React from 'react';
import styled from 'styled-components';

import P from '../../elements/P';
import { COLORS, FONTS, FONT_SIZE, SIZES } from '../../tokens';

const DetailContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px 60px;

  @media (max-width: ${SIZES.BREAK_SM}) {
    gap: 16px 48px;
  }
`;

const DetailGroupContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: ${({ $isFullWidth }) => ($isFullWidth ? '100%' : 'auto')};
`;

const DetailLabel = styled(P)`
  && {
    font-size: ${FONT_SIZE.SM};
  }
  font-family: ${FONTS.MONO};
`;

const DetailText = styled(P)`
  font-weight: 500;
  color: ${COLORS.TEXT};
`;

const DetailGroup = ({ label, text, isFullWidth }) => (
  <DetailGroupContainer $isFullWidth={isFullWidth}>
    <DetailLabel>{label}:</DetailLabel>
    <DetailText>{text}</DetailText>
  </DetailGroupContainer>
);

const CaseStudyDetails = ({ role, timeframe, tags }) => (
  <DetailContainer>
    <DetailGroup label="Role" text={role} />
    <DetailGroup label="Timeframe" text={timeframe} />
    <DetailGroup label="Tags" text={tags} isFullWidth />
  </DetailContainer>
);

export default CaseStudyDetails;

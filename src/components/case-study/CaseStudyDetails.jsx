import React from 'react';
import styled from 'styled-components';

import P from '../../elements/P';
import { COLORS, FONTS, FONT_SIZE } from '../../tokens';

const DetailContainer = styled.div`
  display: flex;
  gap: 20px 60px;
  flex-wrap: wrap;
`;

const DetailGroupContainer = styled.div``;

const DetailLabel = styled(P)`
  && {
    font-size: ${FONT_SIZE.XS};
  }
  font-family: ${FONTS.MONO};
`;

const DetailText = styled(P)`
  marign: 0px;
  color: ${COLORS.TEXT};

  font-weight: 600;
`;

class DetailGroup extends React.Component {
  render() {
    const { label, text, ...rest } = this.props;

    return (
      <DetailGroupContainer {...rest}>
        <DetailLabel>{label}</DetailLabel>
        <DetailText>{text}</DetailText>
      </DetailGroupContainer>
    );
  }
}

const CaseStudyDetails = ({ company, role, timeframe }) => (
  <DetailContainer>
    <DetailGroup label="Company" text={company} />
    <DetailGroup label="Role" text={role} />
    <DetailGroup label="Timeframe" text={timeframe} />
  </DetailContainer>
);

export default CaseStudyDetails;

import React from 'react';
import styled from 'styled-components';

import { COLORS, FONT_SIZE, FONT_WEIGHT, SIZES } from '../../tokens';
import P from '../../elements/P';

const Header = styled(P)`
  color: ${COLORS.TEXT};
  font-weight: ${FONT_WEIGHT.BOLD};
`;

const Body = styled.div`
  /* TODO: add breakpoint smaller size */
  & ${P} {
    font-size: ${FONT_SIZE.BODY};
  }

  ${P} + ${P} {
    margin-top: 12px;
  }

  && li + li {
    margin-top: 8px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;

  gap: 12px;

  background: ${COLORS.SURFACE};

  padding: 16px 20px;
  border: 1px solid ${COLORS.ACCENT};
  border-radius: ${SIZES.BORDER_RADIUS_SM};
`;

class TldrBanner extends React.Component {
  render() {
    const { children, ...rest } = this.props;

    return (
      <Wrapper {...rest}>
        <Header>The TL;DR</Header>
        <Body>{children}</Body>
      </Wrapper>
    );
  }
}

export default TldrBanner;

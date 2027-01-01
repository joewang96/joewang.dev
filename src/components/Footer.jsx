import React from 'react';

import styled from 'styled-components';
import { gridLine } from '../elements/gridBackground';
import P from '../elements/P';
import { COLORS, FONTS, FONT_SIZE, SIZES } from '../tokens';
import { MapPinIcon } from '@phosphor-icons/react';

// The sides match the page header. Each page sets its own space above the footer, so
// the next case study grid can end right on the top border.
const StyledFooter = styled.footer`
  position: relative;
  display: flex;
  justify-content: space-between;
  gap: 4px 24px;
  padding: 40px ${SIZES.PAGE_MARGIN};
  border-top: ${gridLine};

  @media (max-width: ${SIZES.BREAK_SM}) {
    flex-direction: column;
    padding: 40px 32px;
  }

  @media (max-width: ${SIZES.BREAK_XS}) {
    padding: 40px 24px;
  }
`;

const FooterText = styled(P)`
  && {
    font-size: ${FONT_SIZE.SM};
  }
  font-family: ${FONTS.MONO};
  vertical-align: center;
`;

const TextIconWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

// The HTML is prerendered, so its year can be older than the visitor's. Update it
// in place instead of letting React report a mismatch.
const CurrentYear = () => (
  <span
    suppressHydrationWarning
    ref={(node) => {
      if (node) node.textContent = new Date().getFullYear();
    }}
  >
    {new Date().getFullYear()}
  </span>
);

const Footer = () => (
  <StyledFooter>
    <FooterText>
      &copy; <CurrentYear /> Joseph Wang
    </FooterText>
    <TextIconWrapper>
      <MapPinIcon size="14" color={COLORS.TEXT_SUBTLE} />
      <FooterText>Fairfax, VA</FooterText>
    </TextIconWrapper>
  </StyledFooter>
);

export default Footer;

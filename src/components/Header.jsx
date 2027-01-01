import React from 'react';
import styled from 'styled-components';
import Link from './Link';
import navIcon from '../images/navIcon.svg';
import useScrolledUp from '../useScrolledUp';
import { COLORS, FONTS, FONT_SIZE, FONT_WEIGHT, PATHS, SIZES } from '../tokens';

// Scrolls away with the page, then slides back in when scrolling up. The top padding
// is larger than the bottom one, so part of it stays off screen while stuck.
const HeaderBar = styled.header`
  position: sticky;
  z-index: 1;
  top: -100px;
  background: ${COLORS.BACKGROUND};
  transition: top 250ms ease-out;

  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 40px ${SIZES.PAGE_MARGIN} 20px;
  margin-bottom: -20px;

  &[data-stuck],
  &:has(:focus-visible) {
    top: -20px;
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    padding: 24px 32px 16px;
    margin-bottom: -16px;

    &[data-stuck],
    &:has(:focus-visible) {
      top: -8px;
    }
  }

  @media (max-width: ${SIZES.BREAK_XS}) {
    padding: 24px 24px 16px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const HomeLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 12px;

  font-family: ${FONTS.SANS};
  font-size: ${FONT_SIZE.BODY};
  font-weight: ${FONT_WEIGHT.SEMIBOLD};
  line-height: 140%;
  text-decoration: none;
  white-space: nowrap;
  color: ${COLORS.TEXT};

  img {
    display: block;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 28px;

  a {
    font-family: ${FONTS.SANS};
    font-size: ${FONT_SIZE.SM};
    font-weight: ${FONT_WEIGHT.SEMIBOLD};
    line-height: 140%;
    text-decoration: none;
    color: ${COLORS.TEXT_SUBTLE};
    transition: color 200ms ease-in-out;
  }

  a:hover,
  a:focus-visible {
    color: ${COLORS.TEXT};
  }
`;

const Header = () => (
  <HeaderBar data-stuck={useScrolledUp() || undefined}>
    <HomeLink href="/" aria-label="Joe Wang, home">
      <img src={navIcon} alt="" width={28} height={28} />
      Joe Wang
    </HomeLink>
    <Nav aria-label="Main">
      <Link href={PATHS.WORK}>Work</Link>
      <a href={PATHS.RESUME} target="_blank">
        Résumé
      </a>
    </Nav>
  </HeaderBar>
);

export default Header;

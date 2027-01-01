import React, { useEffect, useState } from 'react';
import styled from 'styled-components';

import Link from '../Link';
import useScrolledUp from '../../useScrolledUp';
import { COLORS, FONTS, FONT_SIZE, SIZES } from '../../tokens';

// Spans the height of its container so the list can stick while the page scrolls
const Track = styled.div`
  display: none;

  @media (min-width: ${SIZES.BREAK_XL}) {
    display: block;
    position: absolute;
    /* 40px below the grid at the top of the page */
    top: 422px;
    bottom: 0;
    left: calc(50% - 50vw + ${SIZES.PAGE_MARGIN});
    /* Space beside the text column, minus a 40px gap */
    width: min(
      300px,
      calc(50vw - ${SIZES.MAX_WIDTH} / 2 - ${SIZES.PAGE_MARGIN} - 40px)
    );
  }
`;

const Nav = styled.nav`
  position: sticky;
  top: 40px;
  max-height: calc(100vh - 80px);
  overflow-y: auto;
  transition: top 250ms ease-out;

  /* Moves down to make room while the page header is showing */
  &[data-below-header] {
    top: ${SIZES.SCROLL_MARGIN};
    max-height: calc(100vh - ${SIZES.SCROLL_MARGIN} - 40px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 6px;
    list-style: none;
  }
`;

const Item = styled(Link)`
  display: flex;
  gap: 4px;
  font-family: ${FONTS.MONO};
  font-size: ${FONT_SIZE.XS};
  line-height: 140%;
  text-decoration: none;
  color: ${COLORS.TEXT_SUBTLE};
  transition: color 200ms ease-in-out;

  /* Marker for the current section */
  &::before {
    content: '';
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    margin: 6.8px 5.5px;
    background: ${COLORS.TEXT};
    opacity: 0;
    transition: opacity 200ms ease-in-out;
  }

  &:hover,
  &:focus-visible,
  &[aria-current] {
    color: ${COLORS.TEXT};
  }

  &[aria-current]::before {
    opacity: 1;
  }
`;

// The current section is the last one to have passed the upper third of the screen
function getCurrentId(ids) {
  const { scrollHeight } = document.documentElement;
  const isAtBottom = window.scrollY + window.innerHeight >= scrollHeight - 2;
  if (isAtBottom && window.scrollY > 0) return ids[ids.length - 1];

  const passed = ids.filter(
    (id) =>
      document.getElementById(id)?.getBoundingClientRect().top <=
      window.innerHeight / 3
  );
  return passed[passed.length - 1] ?? ids[0];
}

const TableOfContents = ({ sections }) => {
  const [currentId, setCurrentId] = useState(sections[0].id);
  const isHeaderShowing = useScrolledUp();
  const idList = sections.map(({ id }) => id).join(' ');

  useEffect(() => {
    const ids = idList.split(' ');
    const update = () => setCurrentId(getCurrentId(ids));

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [idList]);

  return (
    <Track>
      <Nav
        aria-label="On this page"
        data-below-header={isHeaderShowing || undefined}
      >
        <ul>
          {sections.map(({ id, title }) => (
            <li key={id}>
              <Item
                href={`#${id}`}
                aria-current={id === currentId ? 'location' : undefined}
              >
                {title}
              </Item>
            </li>
          ))}
        </ul>
      </Nav>
    </Track>
  );
};

export default TableOfContents;

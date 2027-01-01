import React from 'react';
import styled from 'styled-components';
import { COLORS, FONTS, FONT_SIZE, SIZES } from '../tokens';

const Button = styled.button`
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  color: ${COLORS.TEXT};
  background: ${COLORS.SURFACE};
  padding: 8px 16px;
  font-size: ${FONT_SIZE.SM};
  font-weight: 400;
  font-family: ${FONTS.MONO};
  border: 1px solid ${COLORS.BORDER};
  border-radius: ${SIZES.BORDER_RADIUS_FULL};
  transition:
    background-color 200ms ease-in-out,
    border-color 200ms ease-in-out;

  &:hover,
  &:focus-visible {
    color: ${COLORS.TEXT};
    background: ${COLORS.SURFACE_HOVER};
    border-color: ${COLORS.BORDER_HOVER};
  }

  svg {
    margin-bottom: 1px;
    color: ${COLORS.ACCENT};
  }
`;

// Shared look for buttons with an icon after the text. Renders a <button> unless
// given another element, like as="a" for links.
const BaseButton = ({ icon: Icon, children, ...rest }) => (
  <Button {...rest}>
    {children}
    <Icon size={16} />
  </Button>
);

export default BaseButton;

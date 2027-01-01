import styled from 'styled-components';

import {
  COLORS,
  FONTS,
  FONT_SIZE,
  FONT_WEIGHT,
  LINE_HEIGHT,
  SIZES,
} from '../tokens';

const P = styled.p`
  font-family: ${FONTS.SANS};
  font-size: ${FONT_SIZE.BODY};
  font-optical-sizing: auto;
  font-style: normal;
  line-height: ${LINE_HEIGHT.PARAGRAPH};
  font-weight: ${FONT_WEIGHT.DEFAULT};
  color: ${COLORS.TEXT_SUBTLE};

  @media (max-width: ${SIZES.BREAK_SM}) {
    font-size: 16px;
  }

  && strong {
    color: ${COLORS.TEXT};
    font-weight: ${FONT_WEIGHT.BOLD};
  }

  && ol,
  && ul {
    padding-left: 16px;
  }

  && li {
    list-style-position: outside;
    padding-left: 12px;
  }

  && li + li {
    margin-top: 12px;
  }

  && a {
    color: ${COLORS.TEXT_SUBTLE};
    text-underline-offset: 4px;
    text-decoration: underline dashed 1px;
    transition: color 200ms ease-in-out;

    &:hover,
    &:focus {
      color: ${COLORS.TEXT};
    }
  }
`;

export default P;

import styled from 'styled-components';

import {
  COLORS,
  FONTS,
  FONT_SIZE,
  FONT_WEIGHT,
  LINE_HEIGHT,
  SIZES,
} from '../tokens';

const H2 = styled.h2`
  font-family: ${FONTS.SERIF};
  font-size: ${FONT_SIZE.SECTION_HEAD};
  font-weight: ${FONT_WEIGHT.DEFAULT};
  line-height: ${LINE_HEIGHT.HEADING};
  color: ${COLORS.TEXT};
  margin-bottom: 32px;

  @media (max-width: ${SIZES.BREAK_SM}) {
    font-size: 40px;
  }
`;

export default H2;

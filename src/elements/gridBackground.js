import { css } from 'styled-components';

import { COLORS } from '../tokens';

const CELL = 69;
const LINE = 2;
const LINE_COLOR = `${COLORS.SURFACE} ${LINE}px`;

// The same line as a border
export const gridLine = `${LINE}px solid ${COLORS.SURFACE}`;

// Height of a grid with this many rows, including its closing line
export const gridHeight = (rows) => `${rows * CELL + LINE}px`;

// Full-width grid for a ::before or ::after. The parent needs "position: relative"
// and "isolation: isolate"; set top and bottom (or height) where it's used.
const gridBackground = css`
  content: '';
  position: absolute;
  z-index: -1;
  left: calc(50% - 50vw);
  width: 100vw;
  box-sizing: border-box;
  pointer-events: none;

  /* Each cell draws its top and left line; the border closes the last row */
  background-image:
    linear-gradient(to right, ${LINE_COLOR}, transparent 0),
    linear-gradient(to bottom, ${LINE_COLOR}, transparent 0);
  background-size: ${CELL}px ${CELL}px;
  /* "round" adjusts row height slightly so the grid always ends on a line */
  background-repeat: repeat round;
  border-bottom: ${gridLine};
`;

export default gridBackground;

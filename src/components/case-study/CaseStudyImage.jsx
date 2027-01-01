import React, { useState } from 'react';
import styled from 'styled-components';

import Lightbox from './Lightbox';
import { COLORS, SIZES } from '../../tokens';

const IMAGE_ZOOM = 1.03;

export const Image = styled.img`
  display: block;
  width: 100%;
  border-radius: ${SIZES.BORDER_RADIUS};

  background-color: ${COLORS.IMG_BG};
`;

const OpenButton = styled.button`
  display: block;
  width: 100%;
  border: none;
  border-radius: ${SIZES.BORDER_RADIUS};
  background: none;
  cursor: zoom-in;
  /* The image zooms inside its frame, so nothing around it moves */
  overflow: hidden;

  ${Image} {
    transition: transform 300ms ease-out;
  }

  &:focus-visible ${Image} {
    transform: scale(${IMAGE_ZOOM});
  }

  /* Touch screens can leave the hover style stuck on after a tap */
  @media (hover: hover) {
    &:hover ${Image} {
      transform: scale(${IMAGE_ZOOM});
    }
  }

  @media (prefers-reduced-motion: reduce) {
    ${Image} {
      transition: none;
    }
  }
`;

// An image that opens in a lightbox when clicked
const CaseStudyImage = ({ src, alt = '' }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <OpenButton
        type="button"
        aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <Image src={src} alt={alt} />
      </OpenButton>
      {isOpen && (
        <Lightbox src={src} alt={alt} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
};

export default CaseStudyImage;

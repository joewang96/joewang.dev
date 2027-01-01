import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styled, { keyframes } from 'styled-components';
import { XIcon } from '@phosphor-icons/react';

import { COLORS, SIZES } from '../../tokens';

// How much larger than the fitted size an image can get when zoomed in
const MIN_ZOOM = 1.5;
const MAX_ZOOM = 2.5;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
`;

// The browser handles the Escape key, and keeping focus inside while it's open
const Dialog = styled.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  border: none;
  background: ${COLORS.BACKGROUND}f2;
  animation: ${fadeIn} 200ms ease-out;

  &::backdrop {
    background: none;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

const Scroller = styled.div`
  --padding-x: 40px;
  --padding-y: 72px;

  display: flex;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: var(--padding-y) var(--padding-x);
  overflow: auto;

  @media (max-width: ${SIZES.BREAK_SM}) {
    --padding-x: 16px;
  }
`;

const ZoomButton = styled.button`
  flex-shrink: 0;
  margin: auto;
  border: none;
  border-radius: ${SIZES.BORDER_RADIUS};
  background: ${COLORS.IMG_BG};
  cursor: ${({ $isZoomed }) => ($isZoomed ? 'zoom-out' : 'zoom-in')};

  img {
    display: block;
    border-radius: ${SIZES.BORDER_RADIUS};
  }
`;

const FittedImage = styled.img`
  max-width: calc(100vw - 2 * var(--padding-x));
  max-height: calc(100dvh - 2 * var(--padding-y));
`;

const CloseButton = styled.button`
  position: absolute;
  top: 16px;
  right: 40px;
  display: flex;
  padding: 9px;
  color: ${COLORS.TEXT};
  background: ${COLORS.SURFACE};
  border: 1px solid ${COLORS.BORDER};
  border-radius: ${SIZES.BORDER_RADIUS_FULL};
  transition:
    background-color 200ms ease-in-out,
    border-color 200ms ease-in-out;

  &:hover,
  &:focus-visible {
    background: ${COLORS.SURFACE_HOVER};
    border-color: ${COLORS.BORDER_HOVER};
  }

  @media (max-width: ${SIZES.BREAK_SM}) {
    right: 16px;
  }
`;

const Lightbox = ({ src, alt, onClose }) => {
  const dialogRef = useRef(null);
  const scrollerRef = useRef(null);
  const imageRef = useRef(null);
  // While zoomed in: the image width, and which point to keep under the cursor
  const [zoom, setZoom] = useState(null);

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  useLayoutEffect(() => {
    if (!zoom) return;
    const scroller = scrollerRef.current;
    const image = imageRef.current.getBoundingClientRect();
    scroller.scrollLeft += image.left + zoom.x * image.width - zoom.clientX;
    scroller.scrollTop += image.top + zoom.y * image.height - zoom.clientY;
  }, [zoom]);

  const close = () => dialogRef.current.close();

  const toggleZoom = (event) => {
    if (zoom) {
      setZoom(null);
      return;
    }

    const image = imageRef.current.getBoundingClientRect();
    // Pressing Enter or Space has no cursor position, so zoom into the center
    const isKeyboard = event.detail === 0;
    const clientX = isKeyboard ? image.left + image.width / 2 : event.clientX;
    const clientY = isKeyboard ? image.top + image.height / 2 : event.clientY;

    setZoom({
      width: Math.min(
        Math.max(imageRef.current.naturalWidth, image.width * MIN_ZOOM),
        image.width * MAX_ZOOM
      ),
      x: (clientX - image.left) / image.width,
      y: (clientY - image.top) / image.height,
      clientX,
      clientY,
    });
  };

  return createPortal(
    <Dialog
      ref={dialogRef}
      aria-label={alt || 'Enlarged image'}
      onClose={onClose}
    >
      <Scroller
        ref={scrollerRef}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <ZoomButton
          type="button"
          $isZoomed={Boolean(zoom)}
          aria-label={zoom ? 'Zoom out' : 'Zoom in'}
          onClick={toggleZoom}
        >
          <FittedImage
            ref={imageRef}
            src={src}
            alt={alt}
            style={
              zoom
                ? { width: zoom.width, maxWidth: 'none', maxHeight: 'none' }
                : undefined
            }
          />
        </ZoomButton>
      </Scroller>
      <CloseButton type="button" aria-label="Close" onClick={close}>
        <XIcon size={18} />
      </CloseButton>
    </Dialog>,
    document.body
  );
};

export default Lightbox;

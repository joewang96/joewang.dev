import React from 'react';
import styled from 'styled-components';
import P from '../elements/P';
import Link from './Link';
import { COLORS, FONT_SIZE, FONT_WEIGHT, SIZES } from '../tokens';

// Scale looks different at the smaller image size, so scale ratio is
// increased compared to the case study image component.
const IMAGE_ZOOM = 1.055;

const ProjectImage = styled.div`
  width: 160px;
  height: 120px;
  border-radius: ${SIZES.BORDER_RADIUS_SM};
  background-color: ${COLORS.IMG_BG};
  /* The image zooms inside its frame, so nothing around it moves */
  overflow: hidden;

  &::before {
    content: '';
    display: block;
    height: 100%;
    background-size: ${({ $imageSize }) => $imageSize || 'cover'};
    background-position: center;
    background-repeat: no-repeat;
    background-image: url('${({ $imageSrc }) => $imageSrc}');
    transition: transform 300ms ease-out;
  }

  @media (prefers-reduced-motion: reduce) {
    &::before {
      transition: none;
    }
  }

  @media (max-width: ${SIZES.BREAK_XS}) {
    width: 100%;
    height: 200px;
  }
`;

const ProjectTitle = styled(P)`
  margin: 0;
  margin-bottom: 4px;

  font-weight: ${FONT_WEIGHT.BOLD};
  color: ${COLORS.TEXT};
`;

const ProjectDescription = styled(P)`
  margin: 0;

  font-size: ${FONT_SIZE.SM};
`;

const ProjectInfo = styled.div`
  flex: 1;
`;

const ProjectTile = styled(Link)`
  text-decoration: none;

  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 20px;

  padding: 12px 16px;
  background-color: ${COLORS.SURFACE};
  border: 1px solid ${COLORS.BORDER};
  border-radius: ${SIZES.BORDER_RADIUS};
  transition:
    background-color 200ms ease-in-out,
    border-color 200ms ease-in-out;

  @media (max-width: ${SIZES.BREAK_XS}) {
    flex-direction: column-reverse;
    gap: 8px;

    align-items: initial;
  }

  &:hover,
  &:focus-visible {
    border-color: ${COLORS.BORDER_HOVER} !important;
    background-color: ${COLORS.SURFACE_HOVER};
  }

  &:focus-visible ${ProjectImage}::before {
    transform: scale(${IMAGE_ZOOM});
  }

  /* Touch screens can leave the hover style stuck on after a tap */
  @media (hover: hover) {
    &:hover ${ProjectImage}::before {
      transform: scale(${IMAGE_ZOOM});
    }
  }
`;

class ProjectItem extends React.Component {
  render() {
    const { title, subtitle, imageSrc, imageSize, ...rest } = this.props;

    return (
      <ProjectTile {...rest}>
        <ProjectImage $imageSrc={imageSrc} $imageSize={imageSize} />
        <ProjectInfo>
          <ProjectTitle>{title}</ProjectTitle>
          <ProjectDescription>{subtitle}</ProjectDescription>
        </ProjectInfo>
      </ProjectTile>
    );
  }
}

export default ProjectItem;

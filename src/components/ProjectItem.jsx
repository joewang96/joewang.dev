import React from 'react';
import styled from 'styled-components';
import P from '../elements/P';
import Link from './Link';
import { COLORS, SIZES } from '../tokens';

const ProjectImage = styled.div`
  width: 160px;
  height: 120px;
  border-radius: 4px;

  background-size: ${({ $imageSize }) => $imageSize || 'cover'};
  background-position: center;
  background-repeat: no-repeat;
  background-image: url('${({ $imageSrc }) => $imageSrc}');
  background-color: ${COLORS.IMG_BG};

  @media (max-width: ${SIZES.BREAK_XS}) {
    width: 100%;
    height: 200px;
  }
`;

const ProjectTitle = styled(P)`
  margin: 0;
  margin-bottom: 8px;

  font-weight: 600;
  color: ${COLORS.TEXT};
`;

const ProjectDescription = styled(P)`
  margin: 0;
  font-size: 16px;

  @media (max-width: ${SIZES.BREAK_SM}) {
    font-size: 14px;
  }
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
  border-radius: 8px;
  transition: all 200ms ease-in-out;

  @media (max-width: ${SIZES.BREAK_XS}) {
    flex-direction: column-reverse;
    gap: 8px;

    align-items: initial;
  }

  &:hover {
    border-color: ${COLORS.BORDER_HOVER} !important;
    background-color: ${COLORS.SURFACE_HOVER};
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

import React from 'react';
import styled from 'styled-components';

import CaseStudyDetails from './CaseStudyDetails';
import CaseStudyHero, { INTRO_ID } from './CaseStudyHero';
import CaseStudySection, { getSectionId } from './CaseStudySection';
import NextCaseStudy from './NextCaseStudy';
import TableOfContents from './TableOfContents';

const Article = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-bottom: 80px;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 80px;
`;

const Summary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

// The layout of a case study. The table of contents is built from the title of each
// CaseStudySection, so sections must be direct children.
const CaseStudyBody = ({
  title,
  company,
  role,
  timeframe,
  image,
  bannerSlot,
  nextPath,
  children,
}) => {
  const sections = React.Children.toArray(children)
    .filter((child) => child.type === CaseStudySection)
    .map(({ props }) => ({
      id: getSectionId(props.title),
      title: props.title,
    }));

  return (
    <>
      <Article>
        <TableOfContents
          sections={[{ id: INTRO_ID, title: 'Intro' }, ...sections]}
        />
        <CaseStudyHero title={title} image={image} />
        <Content>
          <Summary>
            <CaseStudyDetails
              company={company}
              role={role}
              timeframe={timeframe}
            />
            {bannerSlot}
          </Summary>
          {children}
        </Content>
      </Article>
      <NextCaseStudy path={nextPath} />
    </>
  );
};

export default CaseStudyBody;

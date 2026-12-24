import React from 'react';
import styled from 'styled-components';
import H2 from '../elements/H2';
import P from '../elements/P';
import { COLORS, FONTS, FONT_SIZE, SIZES } from '../tokens';

const Wrapper = styled.div``;

const JobWrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 20px;

  padding: 16px 0px;

  &:not(:last-child) {
    border-bottom: 1px solid ${COLORS.BORDER};
  }

  @media (max-width: ${SIZES.BREAK_XS}) {
    flex-direction: column-reverse;
    gap: 8px;
  }
`;

const JobTitle = styled(P)`
  margin: 0;
  margin-bottom: 2px;

  font-weight: 600;
  color: ${COLORS.TEXT};
`;

const Company = styled(P)`
  margin: 0;
`;

const PositionContainer = styled.div`
  flex: 1;
`;

const Year = styled.span`
  display: inline-block;
  font-family: ${FONTS.MONO};
  font-size: ${FONT_SIZE.XS};
  color: ${COLORS.TEXT_SUBTLE};
  line-height: 140%;
  flex-shrink: 0;
  margin-top: 4px;
`;

const JobList = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0px;
`;

class JobItem extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mounted: false,
    };
  }

  render() {
    const { title, team, company, start, end } = this.props;

    return (
      <JobWrapper>
        <PositionContainer>
          <JobTitle>
            {title}
            {!!team && `, ${team}`}
          </JobTitle>
          <Company>{company}</Company>
        </PositionContainer>
        <Year>
          {start === end ? (
            start
          ) : (
            <>
              {start} - {end}
            </>
          )}
        </Year>
      </JobWrapper>
    );
  }
}

const WorkSection = () => (
  <Wrapper>
    <H2>Work experience</H2>

    <JobList>
      <JobItem
        title="Senior Product Designer"
        team="Automation"
        company="HubSpot"
        start="Mar 2026"
        end="Oct 2026"
      />
      <JobItem
        title="Product Designer"
        team="Automation"
        company="HubSpot"
        start="Jan 2024"
        end="Mar 2026"
      />
      <JobItem
        title="Associate Product Designer"
        team="Automation"
        company="HubSpot"
        start="Aug 2022"
        end="Jan 2024"
      />
      <JobItem
        title="Senior Software Engineer"
        team="Design Systems"
        company="HubSpot"
        start="Oct 2021"
        end="Aug 2022"
      />
      <JobItem
        title="Software Engineer"
        team="Design Systems"
        company="HubSpot"
        start="Jun 2020"
        end="Oct 2021"
      />
    </JobList>
  </Wrapper>
);

export default WorkSection;

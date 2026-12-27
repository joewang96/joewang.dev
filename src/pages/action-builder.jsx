import React from 'react';

import Layout from '../components/Layout';
import SEO from '../components/Seo';

import P from '../elements/P';
import CaseStudyBody from '../components/case-study/CaseStudyBody';
import CaseStudySection from '../components/case-study/CaseStudySection';
import CaseStudyImage from '../components/case-study/CaseStudyImage';
import TldrBanner from '../components/case-study/TldrBanner';
import { PATHS } from '../tokens';
import { PROJECTS } from '../projects';

import heroImg from '../images/action-builder/CABHero.png';
import CAB_AddInputs from '../images/action-builder/CAB_AddInputs.png';
import CAB_GetStarted_Before from '../images/action-builder/CAB_GetStarted_Before.png';
import CAB_DevGuide from '../images/action-builder/CAB_DevGuide.png';
import CAB_ReviewPanel from '../images/action-builder/CAB_ReviewPanel.png';
import CAB_System from '../images/action-builder/CAB_System.png';
import CustomAction_Schema from '../images/action-builder/CustomAction_Schema.png';
import CAB_ClientApp_1 from '../images/action-builder/CAB_ClientApp_1.png';
import CAB_ClientApp_2 from '../images/action-builder/CAB_ClientApp_2.png';
import CAB_Skill_Review from '../images/action-builder/CAB_Skill_Review.png';
import CAB_LLM_Module from '../images/action-builder/CAB_LLM_Module.png';
import CAB_Header_Spec from '../images/action-builder/CAB_Header_Spec.png';
import CAB_Table from '../images/action-builder/CAB_Table.png';

const ActionBuilderPage = () => (
  <Layout>
    <SEO title={PROJECTS[3].title} />
    <CaseStudyBody
      title={PROJECTS[3].title}
      role="Lead product designer"
      timeframe="November 2024 - August 2025"
      tags="Interaction design, systems design, developer tooling"
      image={heroImg}
      imageAlt="Action Builder’s table of custom actions, overlapped by a form for adding an input field to an action"
      bannerSlot={
        <TldrBanner>
          <P>
            I was the sole designer for the Custom Action Builder, HubSpot’s
            internal tool for creating the actions customers use in their
            workflows. I made it easier for teams to build high quality actions,
            then helped extend the platform to support skills for AI agents.
          </P>
          <P as="div">
            <ul>
              <li>
                <strong>64% growth in action executions</strong> from 2024 to
                the start of 2026, across 154k+ active portals (customer
                accounts)
              </li>
              <li>
                <strong>55 agent skills</strong> ready for the launch of Agent
                Studio at INBOUND 2025
              </li>
              <li>
                <strong>3 million+ executions</strong> of the top skill in its
                first month
              </li>
            </ul>
          </P>
        </TldrBanner>
      }
      nextPath={PATHS.WORKFLOW_PLAN}
    >
      <CaseStudySection title="Background">
        <P>
          HubSpot customers automate their business processes with Workflows,
          which they build from individual actions. The Custom Action Builder
          (CAB) is the internal tool that lets teams across HubSpot create and
          manage those actions quickly. I was its sole designer, working on the
          Automation Extension team.
        </P>
      </CaseStudySection>

      <CaseStudySection title="How it works">
        <P>
          Each action is defined by a JSON object that controls things like its
          name, the inputs to show, and the outputs to expect. Backend engineers
          set up the API endpoint that runs the action, then add it to the
          definition.
        </P>

        <P>
          This makes new actions much faster to develop. Engineers don’t need to
          write frontend code in a codebase they don’t know, and we can build
          reusable functionality into the platform. I also designed a way to
          preview an action for a specific portal from within the tool, which
          shortened the cycle of building and testing its UI.
        </P>

        <CaseStudyImage
          src={CAB_AddInputs}
          alt="Custom Action Builder form for adding an input field, next to a panel for previewing the action in a specific portal"
        />
      </CaseStudySection>

      <CaseStudySection title="Improving the build and publish process">
        <P>
          When I took over CAB in 2024, its overview page listed the general
          steps for publishing an action, but gave little detail on what to do
          or what the process looked like.
        </P>

        <CaseStudyImage
          src={CAB_GetStarted_Before}
          alt="Original overview page, with three brief steps: assign a gate, build your action, and promote to production"
        />

        <P>
          I wanted to make the tool easier to use so that more product teams
          would build actions for Workflows. I redesigned this page, along with
          the process of taking an action from brand new to live.
        </P>

        <P>
          The overview became a full development guide. It tracks which steps
          are left and shows the relevant documentation alongside them, so teams
          can answer their own questions instead of asking my team over Slack.
        </P>

        <CaseStudyImage
          src={CAB_DevGuide}
          alt="Redesigned development guide, with a checklist of build, QA, and production steps that shows what’s done and links to the docs for each task"
        />

        <P>
          My second goal was to help teams create higher quality actions. Our
          validation system only covered true errors, so I added two more
          levels: warnings and suggestions that point out ways to improve an
          action.
        </P>

        <P>
          We couldn’t make the rules much stricter, because the platform needed
          to stay customizable. This was a good middle ground: any team could
          still build what they needed without going off platform, and we could
          still raise the quality of what they built.
        </P>

        <CaseStudyImage
          src={CAB_ReviewPanel}
          alt="Review panel listing an action’s missing required fields, followed by separate sections for warnings and suggestions"
        />
      </CaseStudySection>

      <CaseStudySection title="Adding support for agent skills">
        <P>
          In 2025, HubSpot was preparing to launch Agent Studio, its tool for
          building custom AI agents, at its annual INBOUND conference. With only
          a few months to go, the Agents team needed a quick way to develop a
          suite of skills for those agents.
        </P>

        <P>
          A skill was already very similar to a workflow action. It was mainly
          missing the metadata that tells an agent how and when to use it. To
          speed things up, the group leads for Automation and Agents decided
          that our platform would power the skills.
        </P>

        <P>
          That gave my team a constraint to work within. CAB had to support
          creating and managing skills, while keeping it clear how they relate
          to actions.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Designing for platform extensibility">
        <P>
          I started with how our platform could support more uses without
          storing everything in the action definition. Some work on agent skills
          already existed, and with the timeline we had, we didn’t want to
          rebuild it unless we needed to.
        </P>

        <P>
          I created a system diagram of the fields and decisions in our
          platform. It showed which settings were core, which depended on a
          source or client app, and where we could connect more closely with
          other internal systems.
        </P>

        <CaseStudyImage
          src={CAB_System}
          alt="System diagram of the Custom Action Builder, showing core action settings, the decisions that lead to app or skill settings, and connections to systems outside the tool"
        />

        <P>
          I used the diagram to pitch my development team on a system that would
          be more flexible and also easier to maintain. An unwieldy system would
          be hard to design for and hard to build on.
        </P>

        <P>
          We came away with a plan. Instead of introducing a new concept, we
          would make a skill just another type of action. That was simpler for
          existing users, let teams reuse their actions as skills, and left room
          to use skills as workflow actions later.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Expanding the custom action definition">
        <P>
          The action definition already covered a lot, including team ownership,
          user access, and input and output data. But some fields, such as
          category and card content, assumed that every action would be used in
          Workflows.
        </P>

        <P>
          The team and I introduced a “client app” setting, which defines where
          an action is available. Fields specific to Workflows or agents now
          depend on that setting, instead of being required for every action.
        </P>

        <CaseStudyImage
          src={CustomAction_Schema}
          alt="Custom action schema diagram, where the client apps field branches into Workflows and Agents settings, and the contains AI field branches into different execution settings"
        />

        <P>
          I then reworked views across CAB to match. The fields that depend on a
          client app range from customer-facing content to functional metadata,
          so I created a single view for managing all of them.
        </P>

        <CaseStudyImage
          src={CAB_ClientApp_1}
          alt="Client apps page with only Workflows selected, showing its settings for object types, category, and card description"
        />

        <P>
          This also made it easier to expand an action later. If it started out
          in Workflows only, a team could see exactly what else they needed to
          set up to use it as a skill in Agent Studio, without moving between
          views.
        </P>

        <CaseStudyImage
          src={CAB_ClientApp_2}
          alt="Client apps page with Agents and Workflows selected, each with its own settings tab and a count of items that need attention"
        />
      </CaseStudySection>

      <CaseStudySection title="Finishing touches">
        <P>
          With the main complexity handled, I polished the experience of
          creating a skill and cleaned up some UX debt.
        </P>

        <P>
          <strong>Better skills for agents.</strong> Agents use a skill’s name,
          description and metadata to understand what it does and when to use
          it. I added validation rules that check those fields and suggest
          improvements. This took very little work, because we had already built
          the validation system for actions. It was an early sign that our
          extensible platform was paying off.
        </P>

        <CaseStudyImage
          src={CAB_Skill_Review}
          alt="Review panel warning that a skill’s name doesn’t meet content guidelines, with a suggested alternative and a button to go to the field"
        />

        <P>
          <strong>More context for AI-powered skills.</strong> Some skills call
          an LLM module, which teams manage in a separate developer tool. That
          tool was complex enough to stay separate, so I brought its most
          relevant information into CAB as a preview.
        </P>

        <CaseStudyImage
          src={CAB_LLM_Module}
          alt="Executor page for an AI-powered action, with a preview of the selected LLM module’s details, prompt settings, and prompt template"
        />

        <P>
          <strong>Clearer action details.</strong> The new metadata also needed
          a place in the interface. I redesigned the header to make it prominent
          and easy to read, then brought the same changes to the main table of
          actions and skills.
        </P>

        <CaseStudyImage
          src={CAB_Header_Spec}
          alt="Annotated design spec for the action header, with details such as client apps, owner, and IDs in a table, and variations for different action types"
        />

        <CaseStudyImage
          src={CAB_Table}
          alt="Annotated design spec for the main table of actions, with a new client apps filter and new columns for client apps and AI use"
        />
      </CaseStudySection>

      <CaseStudySection title="Impact">
        <P>
          Bringing agent skills into our platform helped HubSpot launch with{' '}
          <strong>55 high quality skills</strong> at INBOUND. The{' '}
          <strong>top skill was executed over 3 million times</strong> in the
          first month.
        </P>

        <P>
          The improvements to CAB led to consistent growth in the number of
          custom actions we offered, which in turn increased usage of Workflows.
          From 2024 to the start of 2026, we saw{' '}
          <strong>
            64% growth in action executions across 154k+ active portals
          </strong>
          .
        </P>
      </CaseStudySection>
    </CaseStudyBody>
  </Layout>
);

export default ActionBuilderPage;

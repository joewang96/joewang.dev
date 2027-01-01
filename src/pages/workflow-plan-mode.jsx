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

import heroImg from '../images/plan-mode/PlanModeHero.png';
import planCardImg from '../images/plan-mode/planmode-3.png';
import agentHubOverview from '../images/plan-mode/planmode-1.png';
import planFocusMode from '../images/plan-mode/planmode-2.png';
import skillLogicFlow from '../images/plan-mode/BA_Skill_Flow_Logic.png';
import planCardFramework from '../images/plan-mode/plan-card-framework-stacked.png';
import exampelScenarios from '../images/plan-mode/PlanCard_ExampleScenarios.png';
import planFollowUp from '../images/plan-mode/planmode-followup.png';
import interactiveDrag from '../images/plan-mode/interactivemode-drag.png';
import interactiveContext from '../images/plan-mode/interactivemode-selection-context.png';
import interactiveLoaderNode from '../images/plan-mode/interactivemode-loader-node.png';
import interactiveCreated from '../images/plan-mode/interactivemode-create.png';
import planTransitionBuilder from '../images/plan-mode/planmode-transition-builder.png';

const WorkflowPlanModePage = () => (
  <Layout>
    <SEO title={PROJECTS[0].title} />
    <CaseStudyBody
      title={PROJECTS[0].title}
      role="Lead product designer"
      timeframe="April 2026 - September 2026"
      tags="Interaction design, conversational design, AI prototyping, AI skill creation"
      image={heroImg}
      imageAlt="Breeze Assistant chat asking for help building a workflow, beside a workflow canvas where a pre-lead qualification agent has been added as a step"
      bannerSlot={
        <TldrBanner>
          <P>
            I led design for a conversational way to build automations in
            HubSpot. Customers describe what they need in plain language, and
            HubSpot’s AI assistant, Breeze, asks follow-up questions, proposes a
            plan for them to approve, and builds the automation with them in the
            editor.
          </P>
          <P as="div">
            <ul>
              <li>
                <strong>45% → 75%</strong> of active portals (customer accounts)
                using Breeze to build their automations
              </li>
              <li>
                <strong>70%</strong> of all new automations built with Breeze
              </li>
              <li>
                <strong>73% average CSAT</strong>, among the highest rated
                Breeze tools in the product
              </li>
            </ul>
          </P>
        </TldrBanner>
      }
      nextPath={PATHS.RUN_AGENT}
    >
      <CaseStudySection title="Background">
        <P>
          In 2026, HubSpot’s Automation Product Group was rethinking what
          automation could mean in the product. Alongside workflows, which
          follow set rules, customers would be able to use AI agents, which
          decide for themselves how to complete a task.
        </P>
        <P>
          To support this, the team worked on Agent Hub, a new place for
          customers to manage all of their automation, and a new agentic builder
          to go with it.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Problem">
        <P>
          Our history with the Workflows tool had taught us that automation
          takes customers time to understand. It led to great retention, but
          getting customers activated in the first place was the hard part. For
          the new builder, I wanted to solve two problems:
        </P>
        <P as="div">
          <ol>
            <li>
              <strong>Getting to a published automation faster.</strong> How
              could we reduce the time it takes customers to build and publish,
              and so increase activation?
            </li>
            <li>
              <strong>Choosing between a workflow and an agent.</strong> Agent
              Hub brought the two together, which gave users a new decision:
              should this process be an automated rule or an autonomous agent?
              We needed to get them to the right one without adding complexity.
            </li>
          </ol>
        </P>
      </CaseStudySection>

      <CaseStudySection title="Starting from plain language">
        <P>
          I wanted customers to describe what they needed in their own words and
          end up with a working automation tailored to their business. HubSpot
          would work out whether that called for a workflow or an agent, so
          users wouldn’t need to know the difference.
        </P>

        <CaseStudyImage
          src={agentHubOverview}
          alt="Agent Hub overview page with featured HubSpot agents and a prompt box for building a custom agent or workflow, filled in with “follow up with leads who haven't responded in 5 days”"
        />

        <P>
          I designed contextual entry points to Breeze in the Agent Hub
          workspace. The user describes what they want to automate, and Breeze
          opens a focused conversation to gather whatever else it needs before
          building.
        </P>

        <CaseStudyImage
          src={planFocusMode}
          alt="Full-screen conversation where Breeze asks whether to follow up with all new leads or only leads the user owns, with options to pick from or type something else"
        />
      </CaseStudySection>

      <CaseStudySection title="Outlining the decision flow">
        <P>
          The main decision Breeze needs to make is what type of asset to build
          to automate the user’s given process. There were three outcomes Breeze
          could choose from:
        </P>

        <P as="div">
          <ol>
            <li>
              <strong>Deterministic workflow:</strong> a pre-defined set of
              actions that will be executed as configured.
            </li>
            <li>
              <strong>Custom agent:</strong> chooses what to do to accomplish
              the task defined by its instructions, best when adaptability and
              reasoning is needed.
            </li>
            <li>
              <strong>“Agentic workflow”:</strong> allows for distinct sections
              of agentic reasoning by calling an agent as an action in its flow.
            </li>
          </ol>
        </P>

        <P>
          Breeze had to understand the user’s process fully to determine the
          best fit, while at the same had to deliver something useful quickly or
          risk users abandoning the task.
        </P>
        <P>
          I wrote a skill to set this balance some and guide the conversation
          towards that end goal: Breeze asks follow-up questions based on what
          the user has already said, then hands off to the generation tools once
          it is confident enough about what to build.
        </P>

        <CaseStudyImage
          src={skillLogicFlow}
          alt="User flow and logic diagram for Breeze Assistant's conversation. Outlines the logic that goes into deciding between a workflow and an agent, and shows how Breeze will ask follow-up questions to determine best fit."
        />

        <P>
          Writing the skill directly allowed my team to move much more quickly
          on this work, as I was able to directly apply my UX perspective to
          shape the actual behavior and flow of the conversation. This logic
          flow also allowed us to have a more tailored building experience once
          that decision of what type of automation to build was decided.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Designing for trust">
        <P>
          I felt strongly that Breeze shouldn’t take a request at face value and
          go off and build it. Past customer feedback showed that many users
          aren’t fully confident in their understanding of automation. They
          wanted a thought partner to help iron out their ideas, not a one-shot
          generator.
        </P>
        <P>
          So I added a planning phase. Breeze follows up on anything missing or
          unclear, then shows the user a plan card to review before anything is
          created. The card had three jobs:
        </P>
        <P as="div">
          <ol>
            <li>
              <strong>Catch mistakes early.</strong> LLMs can hallucinate, so
              users see what Breeze intends to build before it builds it.
            </li>
            <li>
              <strong>Make changes easy.</strong> Users are less likely to
              abandon the flow if they can refine a plan than if they have to
              start over once something is built.
            </li>
            <li>
              <strong>Set expectations.</strong> The card states clearly what
              Breeze will and won’t do.
            </li>
          </ol>
        </P>

        <CaseStudyImage
          src={planCardImg}
          alt="Plan card from Breeze outlining a lead follow-up workflow in three numbered steps, with buttons to approve and build or refine"
        />

        <P>
          I created a framework for what the card should include and how to
          organize it, separating what the AI was doing from what the user still
          controlled.
        </P>

        <CaseStudyImage
          src={planCardFramework}
          alt="Framework for plan cards, with written content rules, an annotated example card, and a comparison of cards for a standalone workflow, an existing agent, and a new agent"
        />

        <P>
          I paired the framework with example scenarios, each showing a
          conversation and the plan card it should lead to. My engineering team
          used both to build the skill that generates the card. Because the
          scenarios covered both very simple and very complex automations, they
          also helped us set limits on what the card should show.
        </P>

        <CaseStudyImage
          src={exampelScenarios}
          alt="Four example scenarios, from a large, complex workflow to one with only a trigger set, each pairing a conversation with the plan card it should generate"
        />

        <P>
          This step mattered most for the customers still to come. Many of our
          beta customers already had experience with agents and AI generation
          tools, but our wider customer base was still adopting them. If they
          could trust this process, they would be more likely to use it again
          and to try more of HubSpot’s AI products.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Building alongside the user">
        <P>
          I didn’t want to abandon the user once the first version was built.
          Testing helps them trust what Breeze made and check that it covers
          every scenario they expect, so the experience had to support continued
          refinement.
        </P>
        <P>
          I brought the user straight into the editor canvas, with the
          conversation still open, while their automation was built in front of
          them. They could see where the conversation had left off and that they
          could keep working with Breeze in the new space.
        </P>

        <CaseStudyImage
          src={planTransitionBuilder}
          alt="Workflow editor loading on the right while the Breeze conversation stays open on the left, showing the approved plan and a “Building the workflow” status"
        />

        <P>
          When the build finished, Breeze suggested what to do next: test the
          automation or, for simpler ones, publish it. Users could do both from
          the canvas themselves. Putting these actions in the conversation
          guided them toward an active automation, and showed them that Breeze
          could help with refining as well as planning.
        </P>

        <CaseStudyImage
          src={planFollowUp}
          alt="Finished three-step workflow on the canvas, with Breeze offering to add an action or test the workflow"
        />
      </CaseStudySection>

      <CaseStudySection title="Editing with Breeze on the canvas">
        <P>
          Spatial references are hard in a conversational UI. “Move that action
          after the other one” is ambiguous when a workflow uses the same action
          several times, so users end up typing much more to be understood.
        </P>
        <P>
          I designed drag selection on the canvas to give Breeze that context
          instead.
        </P>

        <CaseStudyImage
          src={interactiveDrag}
          alt="Dragging a selection box around the “Send email” and “Start workflow” actions on the workflow canvas"
        />

        <P>
          The selected actions appear in a reference block at the top of the
          message box. Users can see exactly what they are sending, and have
          less to write.
        </P>

        <CaseStudyImage
          src={interactiveContext}
          alt="Two selected actions on the canvas, referenced by name at the top of the Breeze message box above a request to change them"
        />

        <P>
          Once the message is sent, the selected actions switch to an animated
          loading state to show that Breeze is working on them.
        </P>

        <CaseStudyImage
          src={interactiveLoaderNode}
          alt="The two selected actions replaced by pink loading placeholders on the canvas while Breeze is thinking"
        />

        <P>
          Breeze then summarizes what it changed, in case the edit was large or
          the user missed the loading state, and offers to help with further
          revisions.
        </P>

        <CaseStudyImage
          src={interactiveCreated}
          alt="Updated workflow that branches on whether the email was opened within 7 days, with a summary of the changes from Breeze"
        />
      </CaseStudySection>

      <CaseStudySection title="Impact">
        <P>
          Customers changed how they build new automations. Before this work,
          around 45% of active portals used Breeze to build their automations.
          Afterward, that rose to <strong>75% of active portals</strong>, with
          around{' '}
          <strong>70% of all new automations being built with Breeze</strong>.
        </P>
        <P>
          Customers told me how much easier it was to build workflows and how
          much time it saved them. The CSAT data agreed: our workflow generation
          tools in Breeze maintained a <strong>73% average CSAT</strong>, among
          the highest rated Breeze tools across the product.
        </P>
      </CaseStudySection>
    </CaseStudyBody>
  </Layout>
);

export default WorkflowPlanModePage;

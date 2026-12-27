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

import heroImg from '../images/run-agent/RunAgentHero.png';
import pocImg1 from '../images/run-agent/runagent_poc_1.png';
import pocImg2 from '../images/run-agent/runagent_poc_2.png';
import pocImg3 from '../images/run-agent/runagent_poc_3.png';
import runAgentSelect from '../images/run-agent/RunAgent_AgentSelect.png';
import runAgentTwoOutputs from '../images/run-agent/RunAgent_Initial_TwoOutputs.png';
import runAgentFinal1 from '../images/run-agent/RunAgent_OutputTypes.png';
import runAgentFinal3 from '../images/run-agent/RunAgent_GeneratingOutputs.png';
import runAgentFinal4 from '../images/run-agent/RunAgent_OutputsGenerated.png';
import runAgentFullResponse from '../images/run-agent/RunAgent_FullResponse_Tooltip.png';
import runAgentOutputsConfig from '../images/run-agent/RunAgent_EditOutputs_Popover.png';
import agentBuilderOutput1 from '../images/run-agent/AgentBuilder_Outputs_1.png';
import agentBuilderOutput2 from '../images/run-agent/AgentBuilder_Outputs_2.png';
import agentBuilderOutput3 from '../images/run-agent/AgentBuilder_Outputs_3.png';

const RunAgentPage = () => (
  <Layout>
    <SEO title={PROJECTS[1].title} />
    <CaseStudyBody
      title={PROJECTS[1].title}
      role="Lead product designer"
      timeframe="October 2025 - December 2025"
      tags="User research, interaction design, AI agent design, rapid prototyping"
      image={heroImg}
      imageAlt="Run agent action in a workflow, with its list of structured outputs and a form for editing the “Founding date” output"
      bannerSlot={
        <TldrBanner>
          <P>
            I led design for running and orchestrating AI agents inside HubSpot
            workflows. Starting from an engineering proof of concept, I used
            quick rounds of customer feedback to iterate with my engineering
            team and shape how data passes between an agent and the rest of a
            workflow.
          </P>
          <P as="div">
            <ul>
              <li>
                <strong>~31,000 action executions</strong> in the first full
                month of public beta
              </li>
              <li>
                <strong>10% of active workflows</strong> using the action by
                August 2026
              </li>
              <li>
                <strong>Steady growth in agent usage</strong> in the months
                after the update, ahead of the launch of our new agentic
                automation builder
              </li>
            </ul>
          </P>
        </TldrBanner>
      }
      nextPath={PATHS.THIRD_PARTY_TRIGGER}
    >
      <CaseStudySection title="Background">
        <P>
          In September 2025, HubSpot launched Agent Studio into public beta at
          INBOUND, its annual conference. Customers could now create custom
          agents that used context from their CRM to do work for them.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Problem">
        <P>
          Adoption of custom agents was fairly low after the beta release.
          Customers could run agents manually or from a few simple triggers, but
          they had little flexibility in how agents ran automatically or worked
          together.
        </P>

        <P>
          My team planned to solve this by making Workflows, HubSpot’s
          automation tool, the place to automate and orchestrate agents. The
          challenge was that the two work very differently. Each step in a
          workflow is set by the user and passes predictable data to the next.
          An agent can return something different every time it runs.
        </P>

        <P>
          We needed a way to turn an agent’s unpredictable response into data
          that standard workflow actions could use.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Initial proof of concept">
        <P>
          Before I joined the project, the engineering team had built a proof of
          concept (POC) to work through the technical side of connecting agents
          and workflows.
        </P>

        <CaseStudyImage
          src={pocImg1}
          alt="Proof of concept for the Run agent action, with a dropdown open to choose which agent to execute"
        />

        <P>
          Agents were still new to HubSpot, so I wanted to understand customers’
          mental models and expectations before we went further. I also knew
          that customer feedback would help get buy-in from the team for changes
          that might affect how the code was architected. I decided to put the
          POC in front of customers right away and iterate quickly as we
          learned.
        </P>

        <CaseStudyImage
          src={pocImg2}
          alt="Proof of concept with the Company Research Agent selected, showing a required company name field and a collapsed “Action outputs” section"
        />

        <CaseStudyImage
          src={pocImg3}
          alt="Proof of concept with “Action outputs” expanded, listing technical names such as hs_execution_state and text_response"
        />
      </CaseStudySection>

      <CaseStudySection title="Research approach">
        <P>I had three goals for the research:</P>

        <P as="div">
          <ol>
            <li>
              <strong>Find the confusion.</strong> See where customers struggled
              with the POC, since most wouldn’t be very familiar with agents.
            </li>
            <li>
              <strong>Understand real needs.</strong> Learn how customers would
              ideally like to use agents.
            </li>
            <li>
              <strong>Connect the two products.</strong> Learn how customers saw
              the relationship between workflows and agents, so they could move
              between both easily.
            </li>
          </ol>
        </P>

        <P>
          I recruited 7 participants: 5 customers and 2 HubSpot partners. All
          had created at least one custom agent, but their experience with
          workflows varied. So did their experience with AI, from people who
          first met agents in HubSpot to people who had built them in tools like
          Claude and ChatGPT.
        </P>

        <P>
          Each session combined a semi-structured interview with an unboxing
          exercise to capture first reactions to the action. I chose this over a
          full usability test because the goal was to bring in the customer’s
          perspective early, while we could still shape the direction.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Research takeaways">
        <P>
          <strong>
            Workflows was the right home for orchestrating agents.
          </strong>{' '}
          This validated our hypothesis. Customers told us the workflow canvas
          would let them reuse agents with different triggers and pass data
          between them, as they would with any other action. Building on a tool
          they already knew, and one with high adoption, would also give the
          feature a wider reach.
        </P>

        <P>
          <strong>Outputs were the hardest part to grasp.</strong> Customers
          struggled to see how an agent’s instructions related to the data the
          action made available to the rest of the workflow.
        </P>

        <P>
          We also found that the agents customers wanted to build fell into two
          main groups: <strong>content generation</strong> and{' '}
          <strong>data manipulation</strong>. That gave me a way to simplify the
          action.
        </P>
      </CaseStudySection>

      <CaseStudySection title="First iteration and validation">
        <P>
          I started by cleaning up the action’s UI, standardizing how agents
          were presented and simplifying the content.
        </P>

        <CaseStudyImage
          src={runAgentSelect}
          alt="Redesigned agent dropdown, listing each agent with its icon, name, and creator"
        />

        <P>
          The bigger issue was outputs. The POC oversimplified the link between
          the instructions an agent receives and the data it returns. Rather
          than keep that hidden, I built steps into the setup that gradually
          showed how data moves between the agent and the workflow. I also split
          outputs into two sections, default and custom, to make the difference
          clearer.
        </P>

        <CaseStudyImage
          src={runAgentTwoOutputs}
          alt="First iteration of the Run agent action, with outputs split into “Default outputs” and “Custom agent outputs” sections"
        />

        <P>
          This tested better than the POC, but the outputs section was still
          overwhelming. Offering both the full agent response and a way to
          define custom outputs made setup too complicated.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Exploring a different approach">
        <P>
          As an alternative, I explored defining structured outputs on the agent
          itself, instead of in the workflow.
        </P>

        <CaseStudyImage
          src={agentBuilderOutput1}
          alt="Agent Builder with a new “What data this agent returns” section, which has no recommended outputs because the agent has no instructions yet"
        />

        <P>
          A new section, “What data this agent returns,” let customers add
          outputs manually if they already knew what they wanted. Otherwise, it
          suggested outputs based on the agent’s instructions.
        </P>

        <CaseStudyImage
          src={agentBuilderOutput2}
          alt="Agent Builder recommending five outputs based on the agent’s instructions, including release date, developer, and average rating"
        />

        <P>
          Customers could pick individual suggestions or add them all with one
          click.
        </P>

        <CaseStudyImage
          src={agentBuilderOutput3}
          alt="Agent Builder after all five recommended outputs have been added to the data the agent returns"
        />

        <P>
          I presented this alongside the earlier iterations to the team in
          charge of the Agent Builder. Together, we decided to keep structured
          outputs in Workflows. HubSpot’s custom agents were designed around
          conversation, where varied responses are a strength, and a strict
          output format would have worked against that.
        </P>

        <P>
          With that settled, I went back to improving the original direction.
        </P>
      </CaseStudySection>

      <CaseStudySection title="Final solution">
        <P>
          I simplified the output step to one choice, based on the two groups
          from the research: what kind of response do you expect from this
          agent?
        </P>

        <P as="div">
          <ul>
            <li>
              <strong>Text response</strong>, for content generation
            </li>
            <li>
              <strong>Structured data</strong>, for data manipulation, where
              later steps in the workflow use each output separately
            </li>
          </ul>
        </P>

        <CaseStudyImage
          src={runAgentFinal1}
          alt="Final Run agent action with the “Agent response format” dropdown open, offering a text response or structured data"
        />

        <P>
          This gave up some flexibility, but it matched the jobs customers used
          agents for and let them focus only on what they needed.
        </P>

        <P>
          A text response needs no extra setup: the workflow uses whatever the
          agent returns.
        </P>

        <CaseStudyImage
          src={runAgentFullResponse}
          alt="Text response format selected, with a single “Full agent response” output and a popover explaining what it contains"
        />

        <P>
          Structured data needs one more step. When the agent runs, it gets
          additional instructions for mapping its results into the right format.
          Because those instructions apply only within the workflow, manual runs
          keep the text response, which works better when someone is there to
          review it.
        </P>

        <P>
          I didn’t want to put the burden of writing those instructions on the
          user. We already knew which agent was running and what the other steps
          in the workflow were, so we used that context to generate a first pass
          at the outputs.
        </P>

        <CaseStudyImage
          src={runAgentFinal3}
          alt="Structured data format selected, with a loading placeholder while outputs are generated"
        />

        <CaseStudyImage
          src={runAgentFinal4}
          alt="Five generated outputs for a company research agent, such as CEO and founding date, with buttons to edit, delete, regenerate, or add more"
        />

        <P>
          Each output also comes with a generated description of the data it
          should return, which users can edit. This helps them understand how
          the agent will fill in each output, and gives them a way to improve
          its accuracy.
        </P>

        <CaseStudyImage
          src={runAgentOutputsConfig}
          alt="“Edit output” popover for the founding date, with fields for its name, a description of the data to return, and its data format"
        />
      </CaseStudySection>

      <CaseStudySection title="Impact">
        <P>
          The Run agent action led to steady growth in customers using custom
          agents, and laid the groundwork for the agentic automation features
          that followed.
        </P>

        <P>
          We saw <strong>~31,000 action executions</strong> in the action’s
          first full month in public beta. By August 2026,{' '}
          <strong>10% of active workflows</strong> were using it.
        </P>
      </CaseStudySection>
    </CaseStudyBody>
  </Layout>
);

export default RunAgentPage;

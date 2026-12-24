import { PATHS } from './tokens';

import workflowPlanImg from './images/plan-mode/PlanModeHero.png';
import runAgentImg from './images/run-agent/RunAgentHero.png';
import triggerImg from './images/triggers/TriggerHero.png';
import actionBuilderImg from './images/action-builder/CABHero.png';

// Order here is the order on the homepage
export const PROJECTS = [
  {
    href: PATHS.WORKFLOW_PLAN,
    title: 'Conversational building of agentic automation',
    subtitle:
      'Designed an AI thought partner that plans, builds, and tests complex automations side-by-side with the user.',
    imageSrc: workflowPlanImg,
  },
  {
    href: PATHS.RUN_AGENT,
    title: 'Run agent workflow action',
    subtitle:
      'Enabling customers to orchestrate agents to execute work and pass structured data downstream within workflows.',
    imageSrc: runAgentImg,
  },
  {
    href: PATHS.THIRD_PARTY_TRIGGER,
    title: 'Third party triggers for HubSpot workflows',
    subtitle:
      'Allowing customers to trigger business automations using data living outside the HubSpot ecosystem.',
    imageSrc: triggerImg,
  },
  {
    href: PATHS.ACTION_BUILDER,
    title: 'Developer tooling for an automation platform',
    subtitle:
      'Enabling simpler creation and management of custom workflow actions.',
    imageSrc: actionBuilderImg,
  },
];

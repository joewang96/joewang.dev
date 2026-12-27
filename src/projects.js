import { PATHS } from './tokens';

import workflowPlanImg from './images/plan-mode/PlanModeHero.png';
import runAgentImg from './images/run-agent/RunAgentHero.png';
import triggerImg from './images/triggers/TriggerHero.png';
import actionBuilderImg from './images/action-builder/CABHero.png';

// Order here is the order on the homepage
export const PROJECTS = [
  {
    href: PATHS.WORKFLOW_PLAN,
    title: 'Plan and build automation with AI',
    subtitle:
      'Designed an AI thought partner that plans, builds, and tests complex automations side-by-side with the user.',
    imageSrc: workflowPlanImg,
  },
  {
    href: PATHS.RUN_AGENT,
    title: 'Run AI agents in workflows',
    subtitle:
      'Orchestrate agents to execute work and pass structured data downstream within workflows.',
    imageSrc: runAgentImg,
  },
  {
    href: PATHS.THIRD_PARTY_TRIGGER,
    title: 'Third party workflow triggers',
    subtitle:
      'Automate business processes that start from app triggers outside of HubSpot.',
    imageSrc: triggerImg,
  },
  {
    href: PATHS.ACTION_BUILDER,
    title: 'Action Builder developer tooling',
    subtitle:
      'Enabling simple creation and management of custom workflow actions and agent tools.',
    imageSrc: actionBuilderImg,
  },
];

import { PATHS } from './tokens';

import IndexPage from './pages/index';
import NotFoundPage from './pages/404';
import WorkflowPlanModePage from './pages/workflow-plan-mode';
import RunAgentPage from './pages/run-agent-action';
import ThirdPartyTriggerPage from './pages/third-party-triggers';
import ActionBuilderPage from './pages/action-builder';

// To add a page: create it in src/pages, add its path to PATHS, and list it here.
export const ROUTES = {
  '/': IndexPage,
  [PATHS.WORKFLOW_PLAN]: WorkflowPlanModePage,
  [PATHS.RUN_AGENT]: RunAgentPage,
  [PATHS.THIRD_PARTY_TRIGGER]: ThirdPartyTriggerPage,
  [PATHS.ACTION_BUILDER]: ActionBuilderPage,
};

export function getPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  return Object.hasOwn(ROUTES, path) ? ROUTES[path] : NotFoundPage;
}

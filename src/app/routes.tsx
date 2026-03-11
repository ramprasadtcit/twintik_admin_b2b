import { createBrowserRouter } from "react-router";
import { AdminLayout } from "./layouts/admin-layout";
import { B2BLayout } from "./layouts/b2b-layout";
import { AdminDashboard } from "./pages/admin/dashboard";
import { AdminOrganizations } from "./pages/admin/organizations";
import { OnboardOrganization } from "./pages/admin/onboard-organization";
import { AdminOrgDetail } from "./pages/admin/org-detail";
import { AdminOrgDetailFull } from "./pages/admin/org-detail-full";
import { AdminUsers } from "./pages/admin/users";
import { AdminUserDetail } from "./pages/admin/user-detail";
import { AdminNFC } from "./pages/admin/nfc";
import { AdminNFCDetail } from "./pages/admin/nfc-detail";
import { AdminGovernance } from "./pages/admin/governance";
import { GuardrailPolicies } from "./pages/admin/guardrail-policies";
import { AdminBilling } from "./pages/admin/billing";
import { AdminSupport } from "./pages/admin/support";
import { AdminAnalytics } from "./pages/admin/analytics";
import { AdminActivityLogs } from "./pages/admin/activity-logs";
import { AdminSettings } from "./pages/admin/settings";
import { B2BDashboard } from "./pages/b2b/dashboard";
import { B2BTeam } from "./pages/b2b/team";
import { MemberDetail } from "./pages/b2b/member-detail";
import { B2BGroups } from "./pages/b2b/groups";
import { GroupDetail } from "./pages/b2b/group-detail";
import { AgentList } from "./pages/b2b/agents/agent-list";
import { AgentStartCreate } from "./pages/b2b/agents/agent-start-create";
import { AgentCreateWizard } from "./pages/b2b/agents/agent-create-wizard";
import { AgentDetailTabs } from "./pages/b2b/agents/agent-detail-tabs";
import { AgentDrafts } from "./pages/b2b/agents/agent-drafts";
import { AgentTemplates } from "./pages/b2b/agents/agent-templates";
import { AgentDeployments } from "./pages/b2b/agents/agent-deployments";
import { AgentLogs } from "./pages/b2b/agents/agent-logs";
import { AgentToolsConfig } from "./pages/b2b/agent-tools-config";
import { ThemeManagement } from "./pages/b2b/theme-management";
import { ThemeCreate } from "./pages/b2b/theme-create";
import { ThemeDetail } from "./pages/b2b/theme-detail";
import { SubOrganizations } from "./pages/b2b/sub-orgs";
import { SubOrgDetail } from "./pages/b2b/sub-org-detail";
import { KnowledgeBase } from "./pages/b2b/knowledge-base";
import { KnowledgeBaseDetail } from "./pages/b2b/knowledge-base-detail";
import { Leads } from "./pages/b2b/leads";
import { LeadDetail } from "./pages/b2b/lead-detail";
import { B2BAnalytics } from "./pages/b2b/b2b-analytics";
import { BrandingTemplates } from "./pages/b2b/branding";
import { Integrations } from "./pages/b2b/integrations";
import { MCPServers } from "./pages/b2b/mcp-servers";
import { Tools } from "./pages/b2b/tools";
import { B2BBilling } from "./pages/b2b/b2b-billing";
import { B2BGovernance } from "./pages/b2b/b2b-governance";
import { B2BSettings } from "./pages/b2b/b2b-settings";
import { PortalSelector } from "./pages/portal-selector";
import { AdminLogin } from "./pages/admin/login";
import { B2BLogin } from "./pages/b2b/login";
import { NotFound } from "./pages/not-found";
import { ErrorBoundary } from "./components/error-boundary";

export const router = createBrowserRouter([
  { path: "/", Component: PortalSelector, ErrorBoundary },
  { path: "/admin/login", Component: AdminLogin, ErrorBoundary },
  { path: "/b2b/login", Component: B2BLogin, ErrorBoundary },
  {
    path: "/admin",
    Component: AdminLayout,
    ErrorBoundary,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "organizations", Component: AdminOrganizations },
      { path: "organizations/onboard", Component: OnboardOrganization },
      { path: "organizations/:id", Component: AdminOrgDetail },
      { path: "organizations/:id/full", Component: AdminOrgDetailFull },
      { path: "users", Component: AdminUsers },
      { path: "users/:id", Component: AdminUserDetail },
      { path: "nfc", Component: AdminNFC },
      { path: "nfc/:id", Component: AdminNFCDetail },
      { path: "governance", Component: AdminGovernance },
      { path: "governance/policies", Component: GuardrailPolicies },
      { path: "billing", Component: AdminBilling },
      { path: "support", Component: AdminSupport },
      { path: "analytics", Component: AdminAnalytics },
      { path: "logs", Component: AdminActivityLogs },
      { path: "settings", Component: AdminSettings },
    ],
  },
  {
    path: "/b2b",
    Component: B2BLayout,
    ErrorBoundary,
    children: [
      { index: true, Component: B2BDashboard },
      { path: "team", Component: B2BTeam },
      { path: "team/:id", Component: MemberDetail },
      { path: "groups", Component: B2BGroups },
      { path: "groups/:id", Component: GroupDetail },
      { path: "agents", Component: AgentList },
      { path: "agents/drafts", Component: AgentDrafts },
      { path: "agents/templates", Component: AgentTemplates },
      { path: "agents/deployments", Component: AgentDeployments },
      { path: "agents/logs", Component: AgentLogs },
      { path: "agents/create", Component: AgentStartCreate },
      { path: "agents/create/wizard", Component: AgentCreateWizard },
      { path: "agents/tools-config", Component: AgentToolsConfig },
      { path: "agents/:id", Component: AgentDetailTabs },
      { path: "cards", Component: ThemeManagement },
      { path: "cards/create", Component: ThemeCreate },
      { path: "cards/:id", Component: ThemeDetail },
      { path: "sub-orgs", Component: SubOrganizations },
      { path: "sub-orgs/:id", Component: SubOrgDetail },
      { path: "knowledge-base", Component: KnowledgeBase },
      { path: "knowledge-base/:id", Component: KnowledgeBaseDetail },
      { path: "leads", Component: Leads },
      { path: "leads/:id", Component: LeadDetail },
      { path: "analytics", Component: B2BAnalytics },
      { path: "branding", Component: BrandingTemplates },
      { path: "tools", Component: Tools },
      { path: "mcp", Component: MCPServers },
      { path: "integrations", Component: Integrations },
      { path: "billing", Component: B2BBilling },
      { path: "governance", Component: B2BGovernance },
      { path: "settings", Component: B2BSettings },
    ],
  },
  { path: "*", Component: NotFound, ErrorBoundary },
]);

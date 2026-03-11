import { Outlet, Link, useLocation } from "react-router";
import {
  LayoutDashboard,
  Users,
  Folder,
  Bot,
  CreditCard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Building,
  BookOpen,
  Target,
  BarChart3,
  Palette,
  Plug,
  Wrench,
  Server,
  DollarSign,
  Shield,
} from "lucide-react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Input } from "../components/ui/input";

// ─── Nav: all sections visible, no collapse ────────────────────────────────────

const navConfig = [
  { section: "MAIN", items: [{ icon: LayoutDashboard, label: "Dashboard", path: "/b2b" }] },
  {
    section: "ORGANIZATION",
    items: [
      { icon: Building, label: "Sub-Organizations", path: "/b2b/sub-orgs" },
      { icon: Folder,   label: "Groups",            path: "/b2b/groups" },
      { icon: Users,    label: "Team Members",      path: "/b2b/team" },
    ],
  },
  { section: "CARDS", items: [{ icon: CreditCard, label: "Cards", path: "/b2b/cards" }] },
  {
    section: "AI AGENTS",
    items: [
      { icon: Bot,       label: "Agents",           path: "/b2b/agents" },
      { icon: BookOpen,  label: "Knowledge Bases", path: "/b2b/knowledge-base" },
      { icon: Wrench,    label: "Tools",           path: "/b2b/tools" },
      { icon: Server,    label: "MCP Servers",       path: "/b2b/mcp" },
    ],
  },
  {
    section: "GROWTH",
    items: [
      { icon: Target,    label: "Leads & CRM", path: "/b2b/leads" },
      { icon: BarChart3, label: "Analytics",   path: "/b2b/analytics" },
    ],
  },
  { section: "INTEGRATIONS", items: [{ icon: Plug, label: "Connected apps", path: "/b2b/integrations" }] },
  {
    section: "SETTINGS",
    items: [
      { icon: Palette,     label: "Branding",   path: "/b2b/branding" },
      { icon: DollarSign,  label: "Billing",   path: "/b2b/billing" },
      { icon: Shield,      label: "Governance", path: "/b2b/governance" },
      { icon: Settings,    label: "Account",    path: "/b2b/settings" },
    ],
  },
];

// Breadcrumb labels (by path segment)
const breadcrumbLabels: Record<string, string> = {
  agents: "AI Agents",
  cards: "Theme Management",
  create: "Create theme",
  team: "Team Members",
  groups: "Groups",
  "sub-orgs": "Sub-Organizations",
  "knowledge-base": "Knowledge Bases",
  tools: "Tools",
  mcp: "MCP Servers",
  integrations: "Integrations",
  branding: "Branding",
  leads: "Leads & CRM",
  analytics: "Analytics",
  billing: "Billing",
  governance: "Governance",
  settings: "Settings",
};

// Which parent section a segment belongs to (for breadcrumb)
const sectionOf: Record<string, string> = {
  "knowledge-base": "AI Agents",
  tools: "AI Agents",
  mcp: "AI Agents",
  branding: "Settings",
  integrations: "Integrations",
  billing: "Settings",
  governance: "Settings",
  settings: "Settings",
};

export function B2BLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/b2b") return location.pathname === path;
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  // Breadcrumbs
  const segments = location.pathname.split("/").filter(Boolean).slice(1);
  const firstSeg = segments[0] || "";
  const lastSeg = segments[segments.length - 1] || "";
  const parentSection = sectionOf[firstSeg] ?? sectionOf[lastSeg];
  const pageLabel = breadcrumbLabels[lastSeg]
    ?? breadcrumbLabels[firstSeg]
    ?? (lastSeg.charAt(0).toUpperCase() + lastSeg.slice(1).replace(/-/g, " "));

  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      {/* ══════════ Sidebar ══════════ */}
      <aside className="w-[248px] bg-[#0A1F44] text-white flex flex-col flex-shrink-0 overflow-y-auto">
        <div className="px-5 py-5 flex items-center gap-2.5 border-b border-white/10">
          <div className="w-8 h-8 bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className="font-bold text-base text-white">TwinTik</span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navConfig.map((sec) => (
            <div key={sec.section}>
              {sec.section !== "MAIN" && (
                <div className="px-3 mb-1.5 text-[10px] font-semibold text-white/40 uppercase tracking-widest">
                  {sec.section}
                </div>
              )}
              <div className="space-y-0.5">
                {sec.items.map((item) => {
                  const active = isActive(item.path);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`
                        flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all relative
                        ${active ? "bg-[#1A2E52] text-white font-medium" : "text-white/55 hover:text-white/85 hover:bg-white/5"}
                      `}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#1A56DB] rounded-r-full" />
                      )}
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-4 py-3 border-t border-white/10 flex items-center gap-3">
          <Avatar className="w-8 h-8 flex-shrink-0">
            <AvatarFallback className="bg-[#1A56DB] text-white text-xs font-semibold">AC</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">Acme Corp</p>
            <p className="text-[11px] text-white/50">Account Admin</p>
          </div>
          <Link to="/b2b/settings">
            <Settings className="w-4 h-4 text-white/40 hover:text-white transition-colors cursor-pointer" />
          </Link>
        </div>
      </aside>

      {/* ══════════ Main ══════════ */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="h-14 bg-white border-b border-[#E5E7EB] flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center gap-1.5 text-sm">
            <span className="text-[#9CA3AF]">Workspace</span>
            {location.pathname !== "/b2b" && (
              <>
                {parentSection && (
                  <>
                    <ChevronRight className="w-3.5 h-3.5 text-[#D1D5DB]" />
                    <span className="text-[#9CA3AF]">{parentSection}</span>
                  </>
                )}
                <ChevronRight className="w-3.5 h-3.5 text-[#D1D5DB]" />
                <span className="text-[#111827] font-medium">{pageLabel}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#9CA3AF]" />
              <Input placeholder="Search…" className="pl-8 w-56 h-8 text-sm bg-[#F9FAFB] border-[#E5E7EB] focus-visible:ring-1" />
            </div>
            <button className="p-1.5 rounded-lg hover:bg-[#F3F4F6] transition-colors">
              <Bell className="w-4.5 h-4.5 text-[#6B7280]" />
            </button>
            <Avatar className="w-8 h-8 cursor-pointer">
              <AvatarFallback className="bg-[#1A56DB] text-white text-xs font-semibold">AC</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

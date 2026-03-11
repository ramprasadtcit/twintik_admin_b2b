import { Link, useLocation } from "react-router";
import { List, FileEdit, LayoutTemplate, Rocket, ScrollText } from "lucide-react";

const tabs = [
  { path: "/b2b/agents", label: "Agent List", icon: List, exact: true },
  { path: "/b2b/agents/drafts", label: "Drafts", icon: FileEdit },
  { path: "/b2b/agents/templates", label: "Templates", icon: LayoutTemplate },
  { path: "/b2b/agents/deployments", label: "Deployments", icon: Rocket },
  { path: "/b2b/agents/logs", label: "Logs", icon: ScrollText },
];

export function AgentsSubnav() {
  const { pathname } = useLocation();

  const isActive = (path: string, exact?: boolean) =>
    exact ? pathname === path : pathname === path || pathname.startsWith(path + "/");

  return (
    <div className="flex gap-1 border-b border-[#E5E7EB] mb-6 -mt-1">
      {tabs.map((tab) => {
        const active = isActive(tab.path, tab.exact);
        const Icon = tab.icon;
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              active
                ? "border-[#1A56DB] text-[#1A56DB]"
                : "border-transparent text-[#6B7280] hover:text-[#111827] hover:border-[#D1D5DB]"
            }`}
          >
            <Icon className="w-4 h-4" />
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}

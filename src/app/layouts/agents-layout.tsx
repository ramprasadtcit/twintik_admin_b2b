import { Outlet, Link, useLocation } from "react-router";
import { Bot, List, FileEdit, LayoutTemplate, Rocket, ScrollText } from "lucide-react";

const navItems = [
  { path: "/b2b/agents", label: "Agent List", icon: List },
  { path: "/b2b/agents/drafts", label: "Drafts", icon: FileEdit },
  { path: "/b2b/agents/templates", label: "Templates", icon: LayoutTemplate },
  { path: "/b2b/agents/deployments", label: "Deployments", icon: Rocket },
  { path: "/b2b/agents/logs", label: "Logs", icon: ScrollText },
];

export function AgentsLayout() {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/b2b/agents") return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white shadow-sm overflow-hidden min-h-0 flex-1 flex">
      {/* Left nav inside container */}
      <aside className="w-52 flex-shrink-0 border-r border-[#E5E7EB] bg-[#FAFAFA]">
        <div className="sticky top-0 py-4">
          <div className="px-4 pb-3 border-b border-[#E5E7EB] mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#1A56DB]" />
              </div>
              <span className="text-sm font-semibold text-[#111827]">Agents</span>
            </div>
          </div>
          <nav className="p-2">
            {navItems.map((item) => {
              const active = isActive(item.path);
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#EFF6FF] text-[#1A56DB]"
                      : "text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]"
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      <div className="flex-1 min-w-0 overflow-auto bg-white">
        <div className="p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

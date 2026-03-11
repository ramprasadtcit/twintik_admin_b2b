import { Outlet, Link, useLocation } from "react-router";
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  CreditCard,
  Settings,
  Bell,
  Search,
  ChevronRight,
  Shield,
  DollarSign,
  HeadphonesIcon,
  BarChart3,
  ScrollText
} from "lucide-react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";

const navItems = [
  { section: "PLATFORM", items: [
    { icon: LayoutDashboard, label: "Dashboard", path: "/admin" },
    { icon: Building2, label: "Organizations", path: "/admin/organizations" },
    { icon: Users, label: "B2C Users", path: "/admin/users" },
    { icon: CreditCard, label: "NFC Requests", path: "/admin/nfc" },
  ]},
  { section: "GOVERNANCE", items: [
    { icon: Shield, label: "Agent Governance", path: "/admin/governance" },
  ]},
  { section: "BUSINESS", items: [
    { icon: DollarSign, label: "Subscriptions", path: "/admin/billing" },
    { icon: HeadphonesIcon, label: "Support Tickets", path: "/admin/support" },
  ]},
  { section: "INSIGHTS", items: [
    { icon: BarChart3, label: "Platform Analytics", path: "/admin/analytics" },
    { icon: ScrollText, label: "Activity Logs", path: "/admin/logs" },
  ]},
  { section: "SYSTEM", items: [
    { icon: Settings, label: "Settings", path: "/admin/settings" },
  ]},
];

export function AdminLayout() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === "/admin") {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen bg-[#F9FAFB]">
      {/* Sidebar */}
      <aside className="w-[260px] bg-[#0A1F44] text-white flex flex-col">
        {/* Logo */}
        <div className="p-6 flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">T</span>
          </div>
          <span className="font-bold text-lg">TwinTik</span>
          <Badge className="ml-auto bg-[#7F56D9] hover:bg-[#7F56D9]">ADMIN</Badge>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-6">
          {navItems.map((section) => (
            <div key={section.section}>
              <div className="px-3 mb-2 text-[11px] font-medium text-white/40 uppercase tracking-wider">
                {section.section}
              </div>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const active = isActive(item.path);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`
                        flex items-center gap-3 px-3 py-2 rounded-lg transition-colors relative
                        ${active 
                          ? 'bg-[#1A2E52] text-white' 
                          : 'text-white/60 hover:text-white/80 hover:bg-white/5'
                        }
                      `}
                    >
                      {active && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#7F56D9] rounded-r" />
                      )}
                      <Icon className="w-5 h-5" />
                      <span className="text-sm">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="bg-[#7F56D9] text-white">SA</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Super Admin</div>
              <div className="text-xs text-white/60">admin@twintik.com</div>
            </div>
            <Settings className="w-4 h-4 text-white/60 cursor-pointer hover:text-white" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white border-b border-[#D0D5DD] flex items-center justify-between px-8">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#667085]">Admin</span>
            {location.pathname !== "/admin" && (
              <>
                <ChevronRight className="w-4 h-4 text-[#667085]" />
                <span className="text-[#101828] font-medium">
                  {location.pathname.split("/").pop()?.charAt(0).toUpperCase() + 
                   location.pathname.split("/").pop()?.slice(1)}
                </span>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
              <Input 
                placeholder="Search... (⌘K)" 
                className="pl-9 w-64 h-9 bg-[#F9FAFB] border-[#D0D5DD]"
              />
            </div>
            <button className="relative p-2 hover:bg-[#F9FAFB] rounded-lg">
              <Bell className="w-5 h-5 text-[#667085]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#F04438] rounded-full" />
            </button>
            <Avatar className="w-8 h-8 cursor-pointer">
              <AvatarFallback className="bg-[#7F56D9] text-white">SA</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

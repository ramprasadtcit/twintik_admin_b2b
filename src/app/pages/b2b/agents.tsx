import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  Plus, Bot, MessageSquare, Star, Play, Pause, Search,
  ShoppingCart, Users, Target, Sparkles, BookOpen, Calendar,
  ArrowRight, Filter, LayoutGrid, List, BarChart3,
  Wrench, Server, Plug, X, Eye, Zap, CheckCircle2
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Switch } from "../../components/ui/switch";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";

// ─── Mock Agents ────────────────────────────────────────────────────────────

const agents = [
  {
    id: "1",
    name: "Support Bot",
    description: "Handles customer support inquiries and troubleshooting",
    model: "GPT-4o",
    status: "Active",
    conversations: 3247,
    rating: 4.8,
    resolutionRate: 87,
    groups: ["Support Team"],
    channels: ["Web Widget", "WhatsApp"],
    tools: 5,
    kbs: 3,
    lastActive: "12 min ago",
  },
  {
    id: "2",
    name: "Lead Qualifier",
    description: "Qualifies leads and schedules meetings via intelligent conversations",
    model: "Claude 3.5",
    status: "Active",
    conversations: 1287,
    rating: 4.6,
    resolutionRate: 92,
    groups: ["Sales Team"],
    channels: ["Web Widget", "Internal"],
    tools: 3,
    kbs: 2,
    lastActive: "1h ago",
  },
  {
    id: "3",
    name: "Sales Assistant",
    description: "Assists with product information, pricing, and demo scheduling",
    model: "GPT-4o",
    status: "Active",
    conversations: 956,
    rating: 4.7,
    resolutionRate: 85,
    groups: ["Sales Team", "Marketing Team"],
    channels: ["Web Widget"],
    tools: 4,
    kbs: 2,
    lastActive: "30 min ago",
  },
  {
    id: "4",
    name: "Onboarding Guide",
    description: "Helps new customers get started with product setup and configuration",
    model: "GPT-4o-mini",
    status: "Draft",
    conversations: 0,
    rating: 0,
    resolutionRate: 0,
    groups: [],
    channels: [],
    tools: 0,
    kbs: 1,
    lastActive: "—",
  },
  {
    id: "5",
    name: "HR Assistant",
    description: "Internal agent for HR queries, policies, and leave management",
    model: "GPT-4o-mini",
    status: "Paused",
    conversations: 412,
    rating: 4.3,
    resolutionRate: 78,
    groups: ["All Employees"],
    channels: ["Internal"],
    tools: 2,
    kbs: 1,
    lastActive: "3 days ago",
  },
];

// ─── Template Data (for the gallery modal) ──────────────────────────────────

const templates = [
  { id: "sales-assistant", name: "Sales Assistant", description: "Engage prospects and guide them through the buying journey", icon: ShoppingCart, color: "#7F56D9", popular: true },
  { id: "customer-support", name: "Customer Support", description: "Resolve issues, answer FAQs, and handle escalations", icon: Users, color: "#2E90FA", popular: true },
  { id: "lead-qualifier", name: "Lead Qualification", description: "Qualify leads with targeted questions and BANT scoring", icon: Target, color: "#12B76A", popular: true },
  { id: "product-advisor", name: "Product Advisor", description: "Recommend products based on customer needs", icon: Sparkles, color: "#F79009", popular: false },
  { id: "knowledge-assistant", name: "Knowledge Assistant", description: "Help employees find info from internal docs", icon: BookOpen, color: "#1A56DB", popular: false },
  { id: "event-concierge", name: "Event Concierge", description: "Assist with event info, scheduling, and check-ins", icon: Calendar, color: "#F04438", popular: false },
];

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  Active: { bg: "bg-[#12B76A]", text: "text-white", dot: "bg-[#12B76A]" },
  Draft: { bg: "bg-[#667085]", text: "text-white", dot: "bg-[#667085]" },
  Paused: { bg: "bg-[#F79009]", text: "text-white", dot: "bg-[#F79009]" },
};

export function B2BAgents() {
  const [showTemplates, setShowTemplates] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = agents.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase()) || a.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === "All" || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">AI Agents</h1>
          <p className="text-sm text-[#667085] mt-1">Create, manage, and monitor your AI agents</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setShowTemplates(true)}>
            <Sparkles className="w-4 h-4 mr-2" />
            Browse Templates
          </Button>
          <Link to="/b2b/agents/create">
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]">
              <Plus className="w-4 h-4 mr-2" />
              Create Agent
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-5 gap-4">
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <p className="text-[10px] font-medium text-[#667085] uppercase tracking-wide mb-1">Total Agents</p>
            <p className="text-2xl font-bold text-[#101828]">{agents.length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <p className="text-[10px] font-medium text-[#667085] uppercase tracking-wide mb-1">Active</p>
            <p className="text-2xl font-bold text-[#12B76A]">{agents.filter(a => a.status === "Active").length}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <p className="text-[10px] font-medium text-[#667085] uppercase tracking-wide mb-1">Total Conversations</p>
            <p className="text-2xl font-bold text-[#101828]">{agents.reduce((sum, a) => sum + a.conversations, 0).toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <p className="text-[10px] font-medium text-[#667085] uppercase tracking-wide mb-1">Avg. Rating</p>
            <p className="text-2xl font-bold text-[#101828]">
              {(agents.filter(a => a.rating > 0).reduce((sum, a) => sum + a.rating, 0) / agents.filter(a => a.rating > 0).length).toFixed(1)} <Star className="inline w-4 h-4 text-yellow-500 fill-yellow-500 -mt-1" />
            </p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <p className="text-[10px] font-medium text-[#667085] uppercase tracking-wide mb-1">Avg. Resolution</p>
            <p className="text-2xl font-bold text-[#101828]">
              {Math.round(agents.filter(a => a.resolutionRate > 0).reduce((sum, a) => sum + a.resolutionRate, 0) / agents.filter(a => a.resolutionRate > 0).length)}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
            <Input
              placeholder="Search agents..."
              className="pl-9 h-9 w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-1">
            {["All", "Active", "Draft", "Paused"].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  statusFilter === s ? "bg-[#1A56DB] text-white" : "bg-[#F2F4F7] text-[#667085] hover:bg-[#D0D5DD]"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#667085]">{filtered.length} agents</p>
      </div>

      {/* Agent Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((agent) => {
          const sc = statusConfig[agent.status] || statusConfig.Draft;
          return (
            <Card key={agent.id} className="shadow-sm hover:shadow-md transition-all group">
              <CardContent className="p-5">
                {/* Top row */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <h3 className="text-sm font-semibold text-[#101828] truncate">{agent.name}</h3>
                      <Badge className={`${sc.bg} ${sc.text} text-[10px] h-5`}>{agent.status}</Badge>
                    </div>
                    <p className="text-xs text-[#667085] line-clamp-2">{agent.description}</p>
                  </div>
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#E5E7EB]">
                  <div className="text-center">
                    <p className="text-xs text-[#667085]">Chats</p>
                    <p className="text-sm font-semibold text-[#101828]">{agent.conversations.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-[#667085]">Rating</p>
                    <p className="text-sm font-semibold text-[#101828]">
                      {agent.rating > 0 ? (
                        <span className="flex items-center justify-center gap-0.5">
                          {agent.rating} <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        </span>
                      ) : "—"}
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-[#667085]">Resolved</p>
                    <p className="text-sm font-semibold text-[#101828]">{agent.resolutionRate > 0 ? `${agent.resolutionRate}%` : "—"}</p>
                  </div>
                </div>

                {/* Tags row */}
                <div className="flex items-center gap-2 mt-3 mb-3 flex-wrap">
                  <Badge variant="outline" className="text-[10px] h-5">{agent.model}</Badge>
                  {agent.tools > 0 && <Badge variant="outline" className="text-[10px] h-5"><Wrench className="w-2.5 h-2.5 mr-0.5" />{agent.tools} tools</Badge>}
                  {agent.kbs > 0 && <Badge variant="outline" className="text-[10px] h-5"><BookOpen className="w-2.5 h-2.5 mr-0.5" />{agent.kbs} KBs</Badge>}
                  {agent.channels.length > 0 && (
                    <Badge className="bg-[#1A56DB]/10 text-[#1A56DB] text-[10px] h-5">{agent.channels.length} channels</Badge>
                  )}
                </div>

                {/* Groups */}
                {agent.groups.length > 0 && (
                  <div className="flex items-center gap-1.5 mb-3 text-[10px] text-[#667085]">
                    <Users className="w-3 h-3" />
                    {agent.groups.join(", ")}
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-2">
                  <Link to={`/b2b/agents/${agent.id}`} className="flex-1">
                    <Button variant="outline" size="sm" className="w-full text-xs">
                      <Eye className="w-3.5 h-3.5 mr-1.5" />
                      Manage
                    </Button>
                  </Link>
                  <Link to={`/b2b/agents/${agent.id}?tab=overview`}>
                    <Button variant="outline" size="sm" className="text-xs">
                      <BarChart3 className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                  {agent.status === "Active" ? (
                    <Button variant="outline" size="sm" className="text-xs" onClick={() => toast(`Agent "${agent.name}" paused`)}>
                      <Pause className="w-3.5 h-3.5" />
                    </Button>
                  ) : agent.status === "Paused" ? (
                    <Button size="sm" className="bg-[#12B76A] hover:bg-[#0F9A5A] text-xs" onClick={() => toast.success(`Agent "${agent.name}" resumed`)}>
                      <Play className="w-3.5 h-3.5" />
                    </Button>
                  ) : (
                    <Link to={`/b2b/agents/${agent.id}?tab=settings`}>
                      <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8] text-xs">
                        <Zap className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  )}
                </div>

                {agent.lastActive !== "—" && (
                  <p className="text-[10px] text-[#667085] mt-2 text-right">Active {agent.lastActive}</p>
                )}
              </CardContent>
            </Card>
          );
        })}

        {/* Create New Agent Card */}
        <Link to="/b2b/agents/create">
          <Card className="shadow-sm border-dashed border-2 border-[#D0D5DD] hover:border-[#1A56DB] hover:shadow-md transition-all cursor-pointer h-full flex items-center justify-center">
            <CardContent className="p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-[#1A56DB]/10 flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-[#1A56DB]" />
              </div>
              <p className="text-sm font-semibold text-[#101828] mb-1">Create New Agent</p>
              <p className="text-xs text-[#667085]">Build from scratch or start with a template</p>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* ═══════════ Template Gallery Modal ═══════════ */}
      <Dialog open={showTemplates} onOpenChange={setShowTemplates}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Agent Templates</DialogTitle>
            <p className="text-sm text-[#667085]">Start with a pre-configured template to speed up setup</p>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 mt-4">
            {templates.map((tpl) => {
              const Icon = tpl.icon;
              return (
                <Link key={tpl.id} to="/b2b/agents/create" onClick={() => setShowTemplates(false)}>
                  <Card className="cursor-pointer hover:shadow-md hover:border-[#1A56DB]/30 transition-all relative">
                    {tpl.popular && (
                      <div className="absolute -top-2 right-3">
                        <Badge className="bg-[#F79009] text-white text-[10px]">Popular</Badge>
                      </div>
                    )}
                    <CardContent className="p-5">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${tpl.color}15` }}
                        >
                          <Icon className="w-5 h-5" style={{ color: tpl.color }} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm font-semibold text-[#101828] mb-1">{tpl.name}</h3>
                          <p className="text-xs text-[#667085]">{tpl.description}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#667085] mt-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>

          <div className="text-center mt-4">
            <Link to="/b2b/agents/create" onClick={() => setShowTemplates(false)}>
              <Button variant="outline">
                <Bot className="w-4 h-4 mr-2" />
                Start from Scratch
              </Button>
            </Link>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

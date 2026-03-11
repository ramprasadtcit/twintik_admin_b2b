import { useState, useMemo } from "react";
import { Link } from "react-router";
import { AgentsSubnav } from "./agents-subnav";
import {
  Plus, Search, Bot, MoreVertical, Edit, Play, UserPlus, Rocket, Copy, Archive,
  LayoutGrid, List, ChevronDown,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import { toast } from "sonner";

// ─── Types ─────────────────────────────────────────────────────────────────────

type AgentStatus = "Draft" | "Active" | "Testing" | "Archived";
type AgentType = "Support" | "Sales" | "FAQ" | "Internal" | "Lead Capture" | "Custom";
type DeploymentMode = "Internal" | "Public widget" | "Employee card" | "Embedded" | "—";

type AgentRow = {
  id: string;
  name: string;
  type: AgentType;
  templateOrCustom: "Template" | "Custom";
  assignedCount: number;
  deploymentMode: DeploymentMode;
  status: AgentStatus;
  lastUpdated: string;
};

// ─── Seed data ─────────────────────────────────────────────────────────────────

const seedAgents: AgentRow[] = [
  { id: "1", name: "Support Bot", type: "Support", templateOrCustom: "Template", assignedCount: 24, deploymentMode: "Public widget", status: "Active", lastUpdated: "Mar 8, 2026" },
  { id: "2", name: "Lead Qualifier", type: "Lead Capture", templateOrCustom: "Template", assignedCount: 12, deploymentMode: "Employee card", status: "Active", lastUpdated: "Mar 7, 2026" },
  { id: "3", name: "Sales Assistant", type: "Sales", templateOrCustom: "Custom", assignedCount: 18, deploymentMode: "Public widget", status: "Active", lastUpdated: "Mar 6, 2026" },
  { id: "4", name: "Onboarding Guide", type: "Internal", templateOrCustom: "Custom", assignedCount: 0, deploymentMode: "—", status: "Draft", lastUpdated: "Mar 5, 2026" },
  { id: "5", name: "HR Assistant", type: "Internal", templateOrCustom: "Template", assignedCount: 48, deploymentMode: "Internal", status: "Active", lastUpdated: "Mar 4, 2026" },
  { id: "6", name: "FAQ Bot", type: "FAQ", templateOrCustom: "Template", assignedCount: 0, deploymentMode: "—", status: "Testing", lastUpdated: "Mar 3, 2026" },
  { id: "7", name: "Event Concierge", type: "Custom", templateOrCustom: "Custom", assignedCount: 3, deploymentMode: "Embedded", status: "Archived", lastUpdated: "Feb 28, 2026" },
];

const statusStyles: Record<AgentStatus, string> = {
  Draft: "bg-[#F3F4F6] text-[#6B7280] border-0",
  Active: "bg-[#ECFDF5] text-[#059669] border-0",
  Testing: "bg-[#EFF6FF] text-[#1A56DB] border-0",
  Archived: "bg-[#FEF3C7] text-[#B45309] border-0",
};

// ─── Main ──────────────────────────────────────────────────────────────────────

export function AgentList() {
  const [agents, setAgents] = useState<AgentRow[]>(seedAgents);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterGroup, setFilterGroup] = useState<string>("all");
  const [filterDeploy, setFilterDeploy] = useState<string>("all");
  const [sort, setSort] = useState<string>("lastUpdated");
  const [viewMode, setViewMode] = useState<"table" | "card">("card");

  const filtered = useMemo(() => {
    let list = agents.filter((a) => {
      const matchSearch = !search || a.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === "all" || a.status === filterStatus;
      const matchType = filterType === "all" || a.type === filterType;
      const matchDeploy = filterDeploy === "all" || a.deploymentMode === filterDeploy;
      return matchSearch && matchStatus && matchType && matchDeploy;
    });
    if (sort === "lastUpdated") list = [...list].sort((a, b) => (b.lastUpdated > a.lastUpdated ? 1 : -1));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "assigned") list = [...list].sort((a, b) => b.assignedCount - a.assignedCount);
    return list;
  }, [agents, search, filterStatus, filterType, filterDeploy, sort]);

  const handleArchive = (id: string) => {
    setAgents((p) => p.map((a) => (a.id === id ? { ...a, status: "Archived" as const } : a)));
    toast.success("Agent archived");
  };

  const handleDuplicate = (agent: AgentRow) => {
    const copy = { ...agent, id: String(Date.now()), name: `${agent.name} (Copy)`, status: "Draft" as const, assignedCount: 0, lastUpdated: new Date().toISOString().split("T")[0] };
    setAgents((p) => [...p, copy]);
    toast.success("Agent duplicated");
  };

  return (
    <div className="space-y-6">
      <AgentsSubnav />
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Agents</h1>
          <p className="text-sm text-[#6B7280] mt-1">Create, configure, and deploy AI agents</p>
        </div>
        <Link to="/b2b/agents/create">
          <Button className="w-full sm:w-auto bg-[#1A56DB] hover:bg-[#1546B8] shadow-sm rounded-lg">
            <Plus className="w-4 h-4 mr-2" />
            Create Agent
          </Button>
        </Link>
      </div>

      {/* Top controls */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input placeholder="Search agents..." className="pl-9 h-10 rounded-lg border-[#E5E7EB]" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[130px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="Draft">Draft</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Testing">Testing</SelectItem>
              <SelectItem value="Archived">Archived</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[130px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="Support">Support</SelectItem>
              <SelectItem value="Sales">Sales</SelectItem>
              <SelectItem value="FAQ">FAQ</SelectItem>
              <SelectItem value="Internal">Internal</SelectItem>
              <SelectItem value="Lead Capture">Lead Capture</SelectItem>
              <SelectItem value="Custom">Custom</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterDeploy} onValueChange={setFilterDeploy}>
            <SelectTrigger className="w-[150px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Deployment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All deployment</SelectItem>
              <SelectItem value="Internal">Internal</SelectItem>
              <SelectItem value="Public widget">Public widget</SelectItem>
              <SelectItem value="Employee card">Employee card</SelectItem>
              <SelectItem value="Embedded">Embedded</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-[140px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lastUpdated">Last updated</SelectItem>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="assigned">Assigned count</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex rounded-lg border border-[#E5E7EB] p-0.5">
            <button type="button" onClick={() => setViewMode("table")} className={`p-2 rounded-md ${viewMode === "table" ? "bg-[#F3F4F6] text-[#111827]" : "text-[#6B7280]"}`} title="Table view"><List className="w-4 h-4" /></button>
            <button type="button" onClick={() => setViewMode("card")} className={`p-2 rounded-md ${viewMode === "card" ? "bg-[#F3F4F6] text-[#111827]" : "text-[#6B7280]"}`} title="Card view"><LayoutGrid className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Main area */}
      {viewMode === "table" ? (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F9FAFB] hover:bg-[#F9FAFB] border-[#E5E7EB]">
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Agent</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Type</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Source</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Assigned</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Deployment</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Status</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">Last updated</TableHead>
                <TableHead className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide w-12">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((agent) => (
                <TableRow key={agent.id} className="border-[#E5E7EB] hover:bg-[#F9FAFB]">
                  <TableCell>
                    <Link to={`/b2b/agents/${agent.id}`} className="flex items-center gap-2.5 hover:opacity-90">
                      <div className="w-9 h-9 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-[#1A56DB]" />
                      </div>
                      <span className="font-medium text-[#111827]">{agent.name}</span>
                    </Link>
                  </TableCell>
                  <TableCell className="text-sm text-[#6B7280]">{agent.type}</TableCell>
                  <TableCell className="text-sm text-[#6B7280]">{agent.templateOrCustom}</TableCell>
                  <TableCell className="text-sm text-[#111827]">{agent.assignedCount}</TableCell>
                  <TableCell className="text-sm text-[#6B7280]">{agent.deploymentMode}</TableCell>
                  <TableCell>
                    <Badge className={`text-[10px] font-medium ${statusStyles[agent.status]}`}>{agent.status}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-[#6B7280]">{agent.lastUpdated}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg" onClick={(e) => e.preventDefault()}>
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48 rounded-lg shadow-lg border-[#E5E7EB]">
                        <DropdownMenuItem asChild>
                          <Link to={`/b2b/agents/${agent.id}`}><Edit className="w-4 h-4 mr-2" />Edit</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/b2b/agents/${agent.id}?test=1`}><Play className="w-4 h-4 mr-2" />Test</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/b2b/agents/${agent.id}?assign=1`}><UserPlus className="w-4 h-4 mr-2" />Assign</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                          <Link to={`/b2b/agents/${agent.id}?deploy=1`}><Rocket className="w-4 h-4 mr-2" />Deploy</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDuplicate(agent)}>
                          <Copy className="w-4 h-4 mr-2" />Duplicate
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleArchive(agent.id)} className="text-[#DC2626]">
                          <Archive className="w-4 h-4 mr-2" />Archive
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((agent) => (
            <Card key={agent.id} className="rounded-xl border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <Link to={`/b2b/agents/${agent.id}`} className="flex items-center gap-2.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-[#1A56DB]" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#111827] truncate">{agent.name}</p>
                      <p className="text-xs text-[#6B7280]">{agent.type} · {agent.templateOrCustom}</p>
                    </div>
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg flex-shrink-0" onClick={(e) => e.preventDefault()}>
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 rounded-lg shadow-lg border-[#E5E7EB]">
                      <DropdownMenuItem asChild><Link to={`/b2b/agents/${agent.id}`}><Edit className="w-4 h-4 mr-2" />Edit</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link to={`/b2b/agents/${agent.id}?test=1`}><Play className="w-4 h-4 mr-2" />Test</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link to={`/b2b/agents/${agent.id}?assign=1`}><UserPlus className="w-4 h-4 mr-2" />Assign</Link></DropdownMenuItem>
                      <DropdownMenuItem asChild><Link to={`/b2b/agents/${agent.id}?deploy=1`}><Rocket className="w-4 h-4 mr-2" />Deploy</Link></DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDuplicate(agent)}><Copy className="w-4 h-4 mr-2" />Duplicate</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleArchive(agent.id)} className="text-[#DC2626]"><Archive className="w-4 h-4 mr-2" />Archive</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F3F4F6]">
                  <span className="text-xs text-[#6B7280]">{agent.assignedCount} assigned · {agent.deploymentMode}</span>
                  <Badge className={`text-[10px] font-medium ${statusStyles[agent.status]}`}>{agent.status}</Badge>
                </div>
                <p className="text-[11px] text-[#9CA3AF] mt-1">{agent.lastUpdated}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] py-16 text-center">
          <Bot className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#6B7280]">No agents match your filters</p>
          <Link to="/b2b/agents/create"><Button variant="outline" size="sm" className="mt-3">Create Agent</Button></Link>
        </div>
      )}
    </div>
  );
}

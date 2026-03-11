import { useState } from "react";
import { Link } from "react-router";
import { Shield, Bot, AlertTriangle, Search, Filter, Eye, XCircle, Flag, MessageSquare, TrendingUp } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Switch } from "../../components/ui/switch";
import { toast } from "sonner";

const agents = [
  { id: "ag-1", name: "Sales Bot", org: "Acme Corp", orgId: "org-1", type: "Public", model: "GPT-4o", status: "Active", conversations: 1247, flagged: 3, lastActive: "2 min ago" },
  { id: "ag-2", name: "Support Agent", org: "TechStart", orgId: "org-2", type: "Public", model: "Claude 3.5", status: "Active", conversations: 892, flagged: 0, lastActive: "15 min ago" },
  { id: "ag-3", name: "HR Assistant", org: "NexGen Solutions", orgId: "org-3", type: "Private", model: "GPT-4o", status: "Paused", conversations: 456, flagged: 1, lastActive: "3 hours ago" },
  { id: "ag-4", name: "Lead Qualifier", org: "DesignCo", orgId: "org-4", type: "Public", model: "Gemini 1.5", status: "Active", conversations: 2341, flagged: 0, lastActive: "1 min ago" },
  { id: "ag-5", name: "Onboarding Bot", org: "Acme Corp", orgId: "org-1", type: "Private", model: "Claude 3.5", status: "Disabled", conversations: 123, flagged: 5, lastActive: "2 days ago" },
  { id: "ag-6", name: "Product Expert", org: "TechStart", orgId: "org-2", type: "Public", model: "GPT-4o-mini", status: "Draft", conversations: 0, flagged: 0, lastActive: "Never" },
];

const flaggedConversations = [
  { id: "fc-1", agent: "Sales Bot", org: "Acme Corp", user: "Visitor #4821", reason: "Competitor mention", severity: "Medium", time: "1 hour ago", status: "Pending" },
  { id: "fc-2", agent: "HR Assistant", org: "NexGen Solutions", user: "employee@nexgen.com", reason: "PII exposure", severity: "High", time: "3 hours ago", status: "Pending" },
  { id: "fc-3", agent: "Onboarding Bot", org: "Acme Corp", user: "new.hire@acme.com", reason: "Off-topic response", severity: "Low", time: "5 hours ago", status: "Reviewed" },
];

const statusColors: Record<string, string> = {
  Active: "bg-[#12B76A]/10 text-[#12B76A]",
  Paused: "bg-[#F79009]/10 text-[#F79009]",
  Draft: "bg-[#D0D5DD]/20 text-[#667085]",
  Disabled: "bg-[#F04438]/10 text-[#F04438]",
};

const severityColors: Record<string, string> = {
  Low: "bg-[#F79009]/10 text-[#F79009]",
  Medium: "bg-orange-100 text-orange-600",
  High: "bg-[#F04438]/10 text-[#F04438]",
};

export function AdminGovernance() {
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const filtered = flaggedOnly ? agents.filter(a => a.flagged > 0) : agents;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">Agent Governance</h1>
          <p className="text-sm text-[#667085] mt-1">Monitor and manage all AI agents across the platform</p>
        </div>
        <Link to="/admin/governance/policies">
          <Button variant="outline"><Shield className="w-4 h-4 mr-2" />Guardrail Policies</Button>
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Agents" value={agents.length} icon={Bot} accentColor="purple" trend={{ value: 12, isPositive: true }} />
        <StatCard label="Active Agents" value={agents.filter(a => a.status === "Active").length} icon={Bot} accentColor="purple" />
        <StatCard label="Flagged Conversations" value={flaggedConversations.filter(f => f.status === "Pending").length} icon={AlertTriangle} accentColor="purple" />
        <StatCard label="Avg Satisfaction" value="4.2/5" icon={TrendingUp} accentColor="purple" />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">All Platform Agents</CardTitle>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
                <Input placeholder="Search agents..." className="pl-9 w-56 h-9" />
              </div>
              <Select><SelectTrigger className="w-36 h-9"><SelectValue placeholder="Model" /></SelectTrigger>
                <SelectContent><SelectItem value="all">All Models</SelectItem><SelectItem value="gpt4o">GPT-4o</SelectItem><SelectItem value="claude">Claude 3.5</SelectItem></SelectContent></Select>
              <Select><SelectTrigger className="w-32 h-9"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="active">Active</SelectItem><SelectItem value="disabled">Disabled</SelectItem></SelectContent></Select>
              <div className="flex items-center gap-2 text-sm text-[#667085]">
                <Switch checked={flaggedOnly} onCheckedChange={setFlaggedOnly} />
                <span>Flagged Only</span>
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-[#F2F4F7]">
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Agent</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Organization</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Type</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Model</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Status</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Conversations</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Flagged</th>
                <th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Actions</th>
              </tr></thead>
              <tbody>
                {filtered.map(a => (
                  <tr key={a.id} className={`border-b border-[#F2F4F7] hover:bg-[#F9FAFB] ${a.status === "Disabled" ? "bg-red-50/30" : ""}`}>
                    <td className="py-3 px-4"><div className="flex items-center gap-3"><Avatar className="w-8 h-8"><AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">{a.name[0]}</AvatarFallback></Avatar><div><p className="text-sm font-medium text-[#101828]">{a.name}</p><p className="text-xs text-[#667085]">Last active: {a.lastActive}</p></div></div></td>
                    <td className="py-3 px-4"><Link to={`/admin/organizations/${a.orgId}`} className="text-sm text-[#1A56DB] hover:underline">{a.org}</Link></td>
                    <td className="py-3 px-4"><Badge variant="outline" className="text-xs">{a.type}</Badge></td>
                    <td className="py-3 px-4"><Badge variant="secondary" className="text-xs font-mono">{a.model}</Badge></td>
                    <td className="py-3 px-4"><Badge className={`text-xs ${statusColors[a.status]}`}>{a.status}</Badge></td>
                    <td className="py-3 px-4 text-sm text-[#344054]">{a.conversations.toLocaleString()}</td>
                    <td className="py-3 px-4">{a.flagged > 0 ? <Badge className="bg-[#F04438]/10 text-[#F04438] text-xs">{a.flagged}</Badge> : <span className="text-sm text-[#667085]">0</span>}</td>
                    <td className="py-3 px-4"><div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => toast(`Viewing agent: ${a.name}`)}><Eye className="w-3 h-3 mr-1" />View</Button>
                      {a.status !== "Disabled" ? <Button variant="ghost" size="sm" className="h-7 text-xs text-[#F04438]" onClick={() => toast.error(`Disabling agent: ${a.name}`)}><XCircle className="w-3 h-3 mr-1" />Disable</Button>
                        : <Button variant="ghost" size="sm" className="h-7 text-xs text-[#12B76A]" onClick={() => toast.success(`Enabling agent: ${a.name}`)}>Enable</Button>}
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Recent Flagged Conversations</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {flaggedConversations.map(fc => (
            <div key={fc.id} className="flex items-center justify-between p-4 rounded-lg border border-[#F2F4F7] hover:bg-[#F9FAFB]">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[#F04438]/10 flex items-center justify-center"><Flag className="w-4 h-4 text-[#F04438]" /></div>
                <div><p className="text-sm font-medium text-[#101828]">{fc.agent} <span className="text-[#667085] font-normal">\u00B7 {fc.org}</span></p><p className="text-xs text-[#667085]">{fc.user} \u00B7 {fc.time}</p></div>
              </div>
              <div className="flex items-center gap-3">
                <Badge className={`text-xs ${severityColors[fc.severity]}`}>{fc.severity}</Badge>
                <Badge variant="outline" className="text-xs">{fc.reason}</Badge>
                <Badge variant={fc.status === "Pending" ? "default" : "secondary"} className="text-xs">{fc.status}</Badge>
                <Button variant="ghost" size="sm" className="h-7" onClick={() => toast(`Reviewing conversation: ${fc.agent}`)}><MessageSquare className="w-3 h-3 mr-1" />Review</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

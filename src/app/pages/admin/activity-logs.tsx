import { ScrollText, Search, Download, ChevronDown, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { toast } from "sonner";

const logs = [
  { id: "l1", timestamp: "Mar 9, 2026 14:32:08", actor: "Super Admin", role: "Admin", org: "Admin", action: "Update", resource: "Feature Flag: MCP Support", details: "Enabled MCP Server Support feature flag", ip: "192.168.1.100" },
  { id: "l2", timestamp: "Mar 9, 2026 14:28:15", actor: "Sarah Chen", role: "Account Admin", org: "Acme Corp", action: "Create", resource: "Agent: Sales Bot v2", details: "Created new agent from Sales template", ip: "10.0.0.45" },
  { id: "l3", timestamp: "Mar 9, 2026 14:15:42", actor: "John Park", role: "Member", org: "TechStart", action: "Export", resource: "Leads CSV", details: "Exported 342 leads to CSV", ip: "172.16.0.12" },
  { id: "l4", timestamp: "Mar 9, 2026 13:58:20", actor: "Maria Garcia", role: "B2C User", org: "B2C", action: "Update", resource: "Digital Card", details: "Updated profile bio and social links", ip: "203.0.113.5" },
  { id: "l5", timestamp: "Mar 9, 2026 13:45:10", actor: "Super Admin", role: "Admin", org: "Admin", action: "Delete", resource: "Org: TestCorp", details: "Deleted test organization and all associated data", ip: "192.168.1.100" },
  { id: "l6", timestamp: "Mar 9, 2026 13:30:55", actor: "David Kim", role: "Agent Manager", org: "NexGen Solutions", action: "Update", resource: "Agent: Support Bot", details: "Updated system prompt and guardrails", ip: "10.0.1.88" },
  { id: "l7", timestamp: "Mar 9, 2026 13:22:00", actor: "Lisa Wong", role: "Account Admin", org: "DesignCo", action: "Create", resource: "Sub-Org: DesignCo Asia", details: "Created sub-organization with 20 seat allocation", ip: "10.0.2.15" },
  { id: "l8", timestamp: "Mar 9, 2026 12:48:30", actor: "System", role: "System", org: "\u2014", action: "Login", resource: "Session", details: "Failed login attempt for admin@twintik.com", ip: "85.214.12.7" },
];
const actionColors: Record<string, string> = { Create: "bg-[#12B76A]/10 text-[#12B76A]", Update: "bg-[#1A56DB]/10 text-[#1A56DB]", Delete: "bg-[#F04438]/10 text-[#F04438]", Login: "bg-[#D0D5DD]/20 text-[#667085]", Export: "bg-[#7F56D9]/10 text-[#7F56D9]" };

export function AdminActivityLogs() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Activity Logs</h1><p className="text-sm text-[#667085] mt-1">Platform-wide audit trail</p></div><Button variant="outline" onClick={() => toast.success("Export started")}><Download className="w-4 h-4 mr-2" />Export CSV</Button></div>
      <Card><CardHeader><div className="flex items-center gap-3 flex-wrap"><div className="relative flex-1 min-w-[200px]"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" /><Input placeholder="Search by actor..." className="pl-9 h-9" /></div>
        <Select><SelectTrigger className="w-32 h-9"><SelectValue placeholder="Action" /></SelectTrigger><SelectContent><SelectItem value="all">All Actions</SelectItem><SelectItem value="create">Create</SelectItem><SelectItem value="update">Update</SelectItem><SelectItem value="delete">Delete</SelectItem><SelectItem value="login">Login</SelectItem><SelectItem value="export">Export</SelectItem></SelectContent></Select>
        <Select><SelectTrigger className="w-36 h-9"><SelectValue placeholder="Organization" /></SelectTrigger><SelectContent><SelectItem value="all">All Orgs</SelectItem><SelectItem value="acme">Acme Corp</SelectItem><SelectItem value="tech">TechStart</SelectItem></SelectContent></Select>
        <Select><SelectTrigger className="w-32 h-9"><SelectValue placeholder="Resource" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="agent">Agent</SelectItem><SelectItem value="user">User</SelectItem><SelectItem value="card">Card</SelectItem></SelectContent></Select>
      </div></CardHeader>
        <CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="w-8"></th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">Timestamp</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">Actor</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">Org</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">Action</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">Resource</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-3">IP</th></tr></thead>
          <tbody>{logs.map(l => (<React.Fragment key={l.id}>
            <tr className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB] cursor-pointer" onClick={() => setExpanded(expanded === l.id ? null : l.id)}>
              <td className="py-3 px-2">{expanded === l.id ? <ChevronDown className="w-4 h-4 text-[#667085]" /> : <ChevronRight className="w-4 h-4 text-[#667085]" />}</td>
              <td className="py-3 px-3 text-xs text-[#667085] font-mono">{l.timestamp}</td>
              <td className="py-3 px-3"><div className="flex items-center gap-2"><Avatar className="w-6 h-6"><AvatarFallback className="text-[10px] bg-[#1A56DB]/10 text-[#1A56DB]">{l.actor[0]}</AvatarFallback></Avatar><div><p className="text-sm">{l.actor}</p><p className="text-[10px] text-[#667085]">{l.role}</p></div></div></td>
              <td className="py-3 px-3 text-sm text-[#667085]">{l.org}</td>
              <td className="py-3 px-3"><Badge className={`text-[10px] ${actionColors[l.action] || "bg-gray-100"}`}>{l.action}</Badge></td>
              <td className="py-3 px-3 text-sm">{l.resource}</td>
              <td className="py-3 px-3 text-xs font-mono text-[#667085]">{l.ip}</td>
            </tr>
            {expanded === l.id && <tr className="bg-[#F9FAFB]"><td colSpan={7} className="px-12 py-3"><p className="text-sm text-[#667085]"><span className="font-medium text-[#344054]">Details: </span>{l.details}</p></td></tr>}
          </React.Fragment>))}</tbody></table>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#F2F4F7]"><p className="text-sm text-[#667085]">Showing 1\u201350 of 12,847 events</p><div className="flex gap-1"><Button variant="outline" size="sm" disabled>Previous</Button><Button variant="outline" size="sm" onClick={() => toast("Loading next page")}>Next</Button></div></div>
        </CardContent></Card>
    </div>
  );
}

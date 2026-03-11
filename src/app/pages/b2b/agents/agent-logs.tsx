import { Search } from "lucide-react";
import { AgentsSubnav } from "./agents-subnav";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";

const logEntries = [
  { time: "Mar 9, 2026 2:45 PM", agent: "Support Bot", event: "Conversation started", detail: "User: john@acme.com" },
  { time: "Mar 9, 2026 2:44 PM", agent: "Lead Qualifier", event: "Tool triggered", detail: "crm_lookup" },
  { time: "Mar 9, 2026 2:43 PM", agent: "Support Bot", event: "MCP call", detail: "search_files" },
  { time: "Mar 9, 2026 2:42 PM", agent: "HR Assistant", event: "Response sent", detail: "Internal" },
];

export function AgentLogs() {
  return (
    <div className="space-y-6">
      <AgentsSubnav />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Logs</h1>
          <p className="text-sm text-[#6B7280] mt-1">Agent activity and tool usage</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
            <Input placeholder="Search logs..." className="pl-9 w-56 rounded-lg" />
          </div>
          <Select>
            <SelectTrigger className="w-32 rounded-lg"><SelectValue placeholder="Agent" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All agents</SelectItem><SelectItem value="support">Support Bot</SelectItem></SelectContent>
          </Select>
        </div>
      </div>

      <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
        <CardHeader><CardTitle className="text-base">Activity log</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-0 divide-y divide-[#E5E7EB]">
            {logEntries.map((entry, i) => (
              <div key={i} className="flex items-center gap-4 py-3">
                <span className="text-xs text-[#9CA3AF] w-40 flex-shrink-0">{entry.time}</span>
                <span className="text-sm font-medium w-32 flex-shrink-0">{entry.agent}</span>
                <span className="text-sm text-[#6B7280] flex-1">{entry.event}</span>
                <span className="text-xs font-mono text-[#6B7280]">{entry.detail}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

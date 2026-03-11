import { Rocket } from "lucide-react";
import { AgentsSubnav } from "./agents-subnav";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";

const deployments = [
  { id: "1", agent: "Support Bot", channel: "Public widget", status: "Live", url: "https://widget.acme.com/support" },
  { id: "2", agent: "Lead Qualifier", channel: "Employee card", status: "Live", url: "—" },
  { id: "3", agent: "HR Assistant", channel: "Internal", status: "Live", url: "—" },
  { id: "4", agent: "Sales Assistant", channel: "Embedded site", status: "Staged", url: "https://acme.com/chat" },
];

export function AgentDeployments() {
  return (
    <div className="space-y-6">
      <AgentsSubnav />
      <div>
        <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Deployments</h1>
        <p className="text-sm text-[#6B7280] mt-1">Manage where agents are deployed</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {deployments.map((d) => (
          <Card key={d.id} className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-[#111827]">{d.agent}</p>
                  <p className="text-xs text-[#6B7280] mt-1">{d.channel}</p>
                  {d.url !== "—" && <p className="text-[11px] font-mono text-[#1A56DB] mt-1 truncate max-w-full">{d.url}</p>}
                </div>
                <Badge className={d.status === "Live" ? "bg-[#ECFDF5] text-[#059669] border-0" : "bg-[#FEF3C7] text-[#B45309] border-0"}>
                  {d.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

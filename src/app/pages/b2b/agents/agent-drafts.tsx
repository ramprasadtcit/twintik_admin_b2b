import { Link } from "react-router";
import { FileEdit, ChevronRight } from "lucide-react";
import { AgentsSubnav } from "./agents-subnav";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";

const drafts = [
  { id: "d1", name: "Onboarding Guide", step: 3, stepLabel: "Knowledge", lastUpdated: "Mar 5, 2026 2:30 PM" },
  { id: "d2", name: "Event Bot", step: 1, stepLabel: "Basic Setup", lastUpdated: "Mar 4, 2026 10:00 AM" },
  { id: "d3", name: "HR FAQ Agent", step: 5, stepLabel: "Behavior", lastUpdated: "Mar 3, 2026 4:15 PM" },
];

export function AgentDrafts() {
  return (
    <div className="space-y-6">
      <AgentsSubnav />
      <div>
        <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Drafts</h1>
        <p className="text-sm text-[#6B7280] mt-1">Resume or discard saved drafts</p>
      </div>

      {drafts.length > 0 ? (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardContent className="p-0">
            <div className="divide-y divide-[#E5E7EB]">
              {drafts.map((d) => (
                <Link key={d.id} to={`/b2b/agents/create/wizard?draft=${d.id}`}>
                  <div className="flex items-center gap-4 p-4 hover:bg-[#F9FAFB] transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center flex-shrink-0">
                      <FileEdit className="w-5 h-5 text-[#6B7280]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#111827]">{d.name}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">Step {d.step}: {d.stepLabel} · {d.lastUpdated}</p>
                    </div>
                    <Badge variant="secondary" className="rounded-lg">Draft</Badge>
                    <Button variant="ghost" size="sm" className="rounded-lg">
                      Resume <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] py-16 text-center">
          <FileEdit className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#6B7280]">No drafts</p>
          <Link to="/b2b/agents/create"><Button variant="outline" size="sm" className="mt-3">Create agent</Button></Link>
        </div>
      )}
    </div>
  );
}

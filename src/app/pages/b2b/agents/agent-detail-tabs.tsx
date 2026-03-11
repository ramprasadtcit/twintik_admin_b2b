import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft, Bot, Edit, Play, UserPlus, Rocket, Copy, BookOpen, Wrench, Sliders,
  Palette, Users, ScrollText, History, MessageSquare, CheckCircle2, Plug, Server,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { toast } from "sonner";

const tabList = [
  { id: "overview", label: "Overview", icon: Bot },
  { id: "configuration", label: "Configuration", icon: Sliders },
  { id: "knowledge", label: "Knowledge", icon: BookOpen },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "behavior", label: "Behavior", icon: MessageSquare },
  { id: "experience", label: "Experience", icon: Palette },
  { id: "assignments", label: "Assignments", icon: Users },
  { id: "logs", label: "Logs", icon: ScrollText },
  { id: "versions", label: "Versions", icon: History },
];

const mockAgent = {
  name: "Support Bot",
  description: "Handles customer support inquiries and troubleshooting",
  status: "Active",
  model: "GPT-4o",
  groups: ["Support Team", "Sales Team"],
  channels: ["Web Widget", "Internal"],
  kbs: 3,
  tools: 5,
};

export function AgentDetailTabs() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/agents">
          <Button variant="ghost" size="sm" className="text-[#6B7280]">
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to agents
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
            <Bot className="w-7 h-7 text-[#1A56DB]" />
          </div>
          <div>
            <h1 className="text-[28px] font-bold text-[#101828] tracking-tight">{mockAgent.name}</h1>
            <p className="text-sm text-[#6B7280] mt-1">{mockAgent.description}</p>
            <div className="flex items-center gap-2 mt-2">
              <Badge className="bg-[#ECFDF5] text-[#059669] border-0">{mockAgent.status}</Badge>
              <span className="text-xs text-[#9CA3AF]">{mockAgent.model}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Button variant="outline" size="sm" className="rounded-lg"><Edit className="w-4 h-4 mr-2" />Edit</Button>
          <Button variant="outline" size="sm" className="rounded-lg"><Play className="w-4 h-4 mr-2" />Test</Button>
          <Button variant="outline" size="sm" className="rounded-lg"><UserPlus className="w-4 h-4 mr-2" />Assign</Button>
          <Button size="sm" className="rounded-lg bg-[#1A56DB] hover:bg-[#1546B8]"><Rocket className="w-4 h-4 mr-2" />Deploy</Button>
          <Button variant="outline" size="sm" className="rounded-lg" onClick={() => toast.success("Duplicated")}><Copy className="w-4 h-4 mr-2" />Duplicate</Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="flex flex-wrap gap-1 rounded-xl p-1 bg-[#F3F4F6] h-auto">
          {tabList.map((t) => {
            const Icon = t.icon;
            return (
              <TabsTrigger key={t.id} value={t.id} className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm gap-1.5">
                <Icon className="w-3.5 h-3.5" />{t.label}
              </TabsTrigger>
            );
          })}
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Knowledge bases", value: mockAgent.kbs },
              { label: "Tools", value: mockAgent.tools },
              { label: "Groups", value: mockAgent.groups.length },
              { label: "Channels", value: mockAgent.channels.length },
            ].map((m) => (
              <Card key={m.label} className="rounded-xl border-[#E5E7EB]">
                <CardContent className="p-4"><p className="text-xs text-[#6B7280]">{m.label}</p><p className="text-xl font-bold text-[#111827] mt-1">{m.value}</p></CardContent>
              </Card>
            ))}
          </div>
          <Card className="rounded-xl border-[#E5E7EB] mt-4">
            <CardHeader><CardTitle className="text-base">Summary</CardTitle></CardHeader>
            <CardContent className="text-sm text-[#6B7280]">
              <p>Model: {mockAgent.model}. Assigned to {mockAgent.groups.join(", ")}. Deployed on {mockAgent.channels.join(", ")}.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="configuration" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Basic setup</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm text-[#6B7280]">
              <p>Name: {mockAgent.name}. Description: {mockAgent.description}. Category: Support. Language: English.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="knowledge" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Knowledge bases</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["Product Documentation", "Customer FAQs", "Sales Playbook"].map((name) => (
                  <div key={name} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB]">
                    <div className="flex items-center gap-2"><BookOpen className="w-4 h-4 text-[#6B7280]" /><span className="text-sm font-medium">{name}</span></div>
                    <Badge className="bg-[#ECFDF5] text-[#059669] text-[10px]">Synced</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tools" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Tools</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["CRM Lookup", "Ticket Creation", "Knowledge Search", "Send Email"].map((name) => (
                  <div key={name} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB]">
                    <div className="flex items-center gap-2"><Plug className="w-4 h-4 text-[#6B7280]" /><span className="text-sm font-medium">{name}</span></div>
                    <Badge className="bg-[#ECFDF5] text-[#059669] text-[10px]">Enabled</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavior" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Behavior</CardTitle></CardHeader>
            <CardContent className="text-sm text-[#6B7280]">
              <p>System instruction, task objective, tool usage rules, escalation logic, and compliance settings are configured.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="experience" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Experience</CardTitle></CardHeader>
            <CardContent className="text-sm text-[#6B7280]">
              <p>Org default theme. Chat bubble: Rounded. Accent: #1A56DB. Avatar frame: Circle.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Assignments</CardTitle></CardHeader>
            <CardContent>
              <p className="text-sm text-[#6B7280] mb-3">Groups: {mockAgent.groups.join(", ")}</p>
              <p className="text-sm text-[#6B7280]">Departments and individual user assignments appear here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Logs</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl border border-[#E5E7EB] p-4 font-mono text-xs text-[#6B7280] max-h-64 overflow-y-auto">
                [Mar 9 14:32] Conversation started<br />[Mar 9 14:32] Tool: search_kb triggered<br />[Mar 9 14:33] Response sent
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="versions" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB]">
            <CardHeader><CardTitle className="text-base">Versions</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["v2.4 (current)", "v2.3", "v2.2"].map((v) => (
                  <div key={v} className="flex items-center justify-between p-3 rounded-xl border border-[#E5E7EB]">
                    <span className="text-sm font-medium">{v}</span>
                    <Button variant="ghost" size="sm" className="text-xs">Restore</Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

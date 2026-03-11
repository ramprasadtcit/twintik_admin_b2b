import { Link } from "react-router";
import { ArrowLeft, Bot, FileEdit, Sparkles, Users, Target, HelpCircle, Building2, Zap } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

// ─── Templates ─────────────────────────────────────────────────────────────────

const templates = [
  { id: "support", name: "Support", desc: "Resolve issues, answer FAQs, handle escalations", icon: Users, color: "#2E90FA" },
  { id: "sales", name: "Sales", desc: "Engage prospects and guide the buying journey", icon: Target, color: "#7F56D9" },
  { id: "faq", name: "FAQ", desc: "Answer common questions from knowledge base", icon: HelpCircle, color: "#12B76A" },
  { id: "internal", name: "Internal", desc: "Internal assistant for employees", icon: Building2, color: "#1A56DB" },
  { id: "lead-capture", name: "Lead Capture", desc: "Qualify leads and capture contact details", icon: Zap, color: "#F79009" },
];

// ─── Recent drafts (mock) ───────────────────────────────────────────────────────

const recentDrafts = [
  { id: "d1", name: "Onboarding Guide", step: 3, lastUpdated: "Mar 5, 2026 2:30 PM" },
  { id: "d2", name: "Event Bot", step: 1, lastUpdated: "Mar 4, 2026 10:00 AM" },
];

export function AgentStartCreate() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/agents">
          <Button variant="ghost" size="sm" className="text-[#6B7280]">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Create agent</h1>
        <p className="text-sm text-[#6B7280] mt-1">Start from a template or build from scratch</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Start from Template */}
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#7F56D9]/10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#7F56D9]" />
              </div>
              Start from template
            </CardTitle>
            <p className="text-sm text-[#6B7280] mt-1">Pre-configured for common use cases</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {templates.map((t) => {
              const Icon = t.icon;
              return (
                <Link key={t.id} to={`/b2b/agents/create/wizard?template=${t.id}`}>
                  <div className="flex items-center gap-4 p-4 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/40 hover:bg-[#F9FAFB] transition-all group">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: t.color + "20" }}>
                      <Icon className="w-5 h-5" style={{ color: t.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#111827] group-hover:text-[#1A56DB]">{t.name}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">{t.desc}</p>
                    </div>
                    <span className="text-xs font-medium text-[#1A56DB] opacity-0 group-hover:opacity-100">Select →</span>
                  </div>
                </Link>
              );
            })}
          </CardContent>
        </Card>

        {/* Create from Scratch */}
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm overflow-hidden">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <Bot className="w-4 h-4 text-[#1A56DB]" />
              </div>
              Create from scratch
            </CardTitle>
            <p className="text-sm text-[#6B7280] mt-1">Full control over identity, knowledge, and tools</p>
          </CardHeader>
          <CardContent>
            <Link to="/b2b/agents/create/wizard">
              <div className="p-6 rounded-xl border-2 border-dashed border-[#D0D5DD] hover:border-[#1A56DB] hover:bg-[#EFF6FF] transition-all text-center cursor-pointer">
                <Bot className="w-12 h-12 text-[#9CA3AF] mx-auto mb-3 hover:text-[#1A56DB]" />
                <p className="font-medium text-[#111827]">Start blank agent</p>
                <p className="text-xs text-[#6B7280] mt-1">Configure every step yourself</p>
                <Button variant="outline" size="sm" className="mt-4 border-[#1A56DB] text-[#1A56DB] hover:bg-[#EFF6FF]">
                  Create from scratch
                </Button>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Resume draft */}
      {recentDrafts.length > 0 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <FileEdit className="w-4 h-4 text-[#6B7280]" />
              Resume draft
            </CardTitle>
            <p className="text-sm text-[#6B7280] mt-1">Continue where you left off</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentDrafts.map((d) => (
                <Link key={d.id} to={`/b2b/agents/create/wizard?draft=${d.id}`}>
                  <div className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/40 hover:bg-[#F9FAFB] transition-all">
                    <div>
                      <p className="font-medium text-[#111827]">{d.name}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">Step {d.step} · Last updated {d.lastUpdated}</p>
                    </div>
                    <Button variant="outline" size="sm" className="rounded-lg">Resume</Button>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

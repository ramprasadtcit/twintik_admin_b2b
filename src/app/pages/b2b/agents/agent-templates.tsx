import { Link } from "react-router";
import { LayoutTemplate, Users, Target, HelpCircle, Building2, Zap, ChevronRight } from "lucide-react";
import { AgentsSubnav } from "./agents-subnav";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

const templates = [
  { id: "support", name: "Support", desc: "Resolve issues, answer FAQs, handle escalations", icon: Users, color: "#2E90FA" },
  { id: "sales", name: "Sales", desc: "Engage prospects and guide the buying journey", icon: Target, color: "#7F56D9" },
  { id: "faq", name: "FAQ", desc: "Answer common questions from knowledge base", icon: HelpCircle, color: "#12B76A" },
  { id: "internal", name: "Internal", desc: "Internal assistant for employees", icon: Building2, color: "#1A56DB" },
  { id: "lead-capture", name: "Lead Capture", desc: "Qualify leads and capture contact details", icon: Zap, color: "#F79009" },
];

export function AgentTemplates() {
  return (
    <div className="space-y-6">
      <AgentsSubnav />
      <div>
        <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Templates</h1>
        <p className="text-sm text-[#6B7280] mt-1">Start from a pre-configured template</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((t) => {
          const Icon = t.icon;
          return (
            <Link key={t.id} to={`/b2b/agents/create/wizard?template=${t.id}`}>
              <Card className="rounded-xl border-[#E5E7EB] shadow-sm hover:shadow-md hover:border-[#1A56DB]/30 transition-all h-full">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: t.color + "20" }}>
                      <Icon className="w-6 h-6" style={{ color: t.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-[#111827]">{t.name}</p>
                      <p className="text-xs text-[#6B7280] mt-1">{t.desc}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#1A56DB] mt-2">
                        Use template <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

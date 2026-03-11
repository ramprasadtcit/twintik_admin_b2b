import { useState } from "react";
import { Link } from "react-router";
import {
  Search, CheckCircle2, AlertCircle, Play, Loader2,
  ChevronDown, ChevronRight, ExternalLink, Zap, Info
} from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";
import { toast } from "sonner";

// ─── Data ─────────────────────────────────────────────────────────────────────

const platformTools = [
  // CRM — from HubSpot
  { id: "crm-lookup",   name: "CRM Lookup",   category: "CRM", description: "Look up contacts and deals from your CRM.", integration: "HubSpot", integrationIcon: "🟠", integrationId: "hubspot", enabled: true,  agentsUsing: 3 },
  { id: "lead-create",  name: "Lead Creation", category: "CRM", description: "Create new leads from conversation data.", integration: "HubSpot", integrationIcon: "🟠", integrationId: "hubspot", enabled: true,  agentsUsing: 2 },
  { id: "contact-sync", name: "Contact Sync",  category: "CRM", description: "Sync and update existing contact data.",  integration: "HubSpot", integrationIcon: "🟠", integrationId: "hubspot", enabled: false, agentsUsing: 0 },
  // Scheduling — from Google Calendar
  { id: "calendar-book",  name: "Book a Meeting",       category: "Scheduling", description: "Check availability and create meeting events.", integration: "Google Calendar", integrationIcon: "📅", integrationId: "google-calendar", enabled: true,  agentsUsing: 2 },
  { id: "availability",   name: "Check Availability",   category: "Scheduling", description: "Check free/busy slots on a calendar.",          integration: "Google Calendar", integrationIcon: "📅", integrationId: "google-calendar", enabled: false, agentsUsing: 0 },
  // Support — from Jira
  { id: "ticket-create", name: "Create Support Ticket", category: "Support", description: "File a support ticket in your helpdesk.", integration: "Jira", integrationIcon: "🔷", integrationId: "jira", enabled: true,  agentsUsing: 2 },
  { id: "get-issue",     name: "Get Issue Status",      category: "Support", description: "Look up the status of a Jira issue.",  integration: "Jira", integrationIcon: "🔷", integrationId: "jira", enabled: false, agentsUsing: 0 },
  // Commerce — from Shopify
  { id: "order-status",   name: "Order Status",    category: "Commerce", description: "Look up order and shipping status.",  integration: "Shopify", integrationIcon: "🛍️", integrationId: "shopify", enabled: true,  agentsUsing: 1 },
  { id: "product-search", name: "Product Search",  category: "Commerce", description: "Search the product catalog.",         integration: "Shopify", integrationIcon: "🛍️", integrationId: "shopify", enabled: false, agentsUsing: 0 },
  // Communication — from Gmail
  { id: "send-email",  name: "Send Email",        category: "Communication", description: "Send transactional or follow-up emails.", integration: "Gmail",  integrationIcon: "📧", integrationId: "gmail",  enabled: true,  agentsUsing: 2 },
  { id: "send-slack",  name: "Send Slack Message", category: "Communication", description: "Post a message to a Slack channel.",       integration: "Slack",  integrationIcon: "💼", integrationId: "slack",  enabled: false, agentsUsing: 0 },
  // Built-in
  { id: "kb-search",   name: "Knowledge Search",  category: "Knowledge",  description: "Semantic search across connected knowledge bases.", integration: "Built-in", integrationIcon: "📚", integrationId: null, enabled: true,  agentsUsing: 4 },
  { id: "http-request", name: "HTTP Request",     category: "Developer", description: "Call any external API via HTTP.", integration: "Built-in", integrationIcon: "🌐", integrationId: null, enabled: true,  agentsUsing: 1 },
];

const connectedIntegrations = ["HubSpot", "Gmail", "Google Drive", "Built-in"];

const categories = ["All", "CRM", "Scheduling", "Support", "Commerce", "Communication", "Knowledge", "Developer"];

// ─── Component ────────────────────────────────────────────────────────────────

export function Tools() {
  const [search, setSearch]     = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [toolStates, setToolStates] = useState<Record<string, boolean>>(
    Object.fromEntries(platformTools.map(t => [t.id, t.enabled]))
  );
  const [testingId, setTestingId] = useState<string | null>(null);

  const filtered = platformTools.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = t.name.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.integration.toLowerCase().includes(q);
    const matchCat = catFilter === "All" || t.category === catFilter;
    return matchSearch && matchCat;
  });

  const grouped = filtered.reduce((acc, t) => {
    if (!acc[t.integration]) acc[t.integration] = [];
    acc[t.integration].push(t);
    return acc;
  }, {} as Record<string, typeof platformTools>);

  const toggle = (id: string) => {
    const next = !toolStates[id];
    setToolStates(p => ({ ...p, [id]: next }));
    toast(next ? "Tool enabled" : "Tool disabled");
  };

  const runTest = (id: string) => {
    setTestingId(id);
    setTimeout(() => { setTestingId(null); toast.success("Test returned 200 OK"); }, 1500);
  };

  const enabledCount = Object.values(toolStates).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">Tools</h1>
          <p className="text-sm text-[#667085] mt-1">
            Enable tools from your connected integrations. Assign them to agents during agent setup.
          </p>
        </div>
      </div>

      {/* Summary strip */}
      <div className="flex items-center gap-6 text-sm">
        <span className="text-[#667085]"><strong className="text-[#101828]">{enabledCount}</strong> enabled</span>
        <span className="text-[#667085]"><strong className="text-[#101828]">{platformTools.length}</strong> available</span>
        <span className="text-[#667085]"><strong className="text-[#101828]">{connectedIntegrations.length}</strong> integrations connected</span>
        <Link to="/b2b/integrations" className="text-[#1A56DB] text-xs font-medium hover:underline flex items-center gap-1 ml-auto">
          Manage integrations <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {/* Info */}
      <div className="flex items-start gap-3 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
        <Info className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#1D4ED8]">
          Tools are provided by your connected integrations. To unlock more tools,{" "}
          <Link to="/b2b/integrations" className="font-semibold underline">connect an integration</Link>.
          Once enabled here, select them in the <strong>Tools step</strong> when creating or editing an agent.
        </p>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input placeholder="Search tools…" className="pl-9 h-9 w-60" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1 flex-wrap">
          {categories.map(c => (
            <button key={c} onClick={() => setCatFilter(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors
                ${catFilter === c ? "bg-[#1A56DB] text-white" : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Tool groups */}
      <div className="space-y-7">
        {Object.entries(grouped).map(([integrationName, tools]) => {
          const isConnected = connectedIntegrations.includes(integrationName);
          const icon = tools[0].integrationIcon;
          const groupEnabled = tools.filter(t => toolStates[t.id]).length;

          return (
            <div key={integrationName}>
              {/* Group header */}
              <div className="flex items-center gap-3 mb-2.5">
                <span className="text-lg">{icon}</span>
                <span className="text-sm font-semibold text-[#111827]">{integrationName}</span>
                {isConnected ? (
                  <Badge className="bg-[#ECFDF5] text-[#059669] border-0 text-[10px] h-4">
                    <CheckCircle2 className="w-3 h-3 mr-1" />Connected
                  </Badge>
                ) : (
                  <>
                    <Badge className="bg-[#FEF3C7] text-[#D97706] border-0 text-[10px] h-4">Not connected</Badge>
                    <Link to="/b2b/integrations">
                      <Button variant="outline" size="sm" className="h-6 text-[11px] text-[#1A56DB] border-[#1A56DB]/30">
                        Connect <ExternalLink className="w-3 h-3 ml-1" />
                      </Button>
                    </Link>
                  </>
                )}
                <div className="flex-1 h-px bg-[#F3F4F6]" />
                <span className="text-[11px] text-[#9CA3AF]">{groupEnabled}/{tools.length} enabled</span>
              </div>

              <div className="space-y-2">
                {tools.map(tool => {
                  const isOn = toolStates[tool.id] && isConnected;
                  const isExpanded = expanded === tool.id;

                  return (
                    <Card key={tool.id} className={`shadow-sm ${!isConnected ? "opacity-50 pointer-events-none" : ""}`}>
                      <CardContent className="p-0">
                        <div className="flex items-center gap-4 px-4 py-3">
                          <Switch checked={isOn} onCheckedChange={() => toggle(tool.id)} disabled={!isConnected} />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-medium text-[#111827]">{tool.name}</span>
                              <Badge variant="outline" className="text-[10px] h-4 px-1.5">{tool.category}</Badge>
                              {tool.agentsUsing > 0 && (
                                <Badge className="bg-[#EFF6FF] text-[#1A56DB] border-0 text-[10px] h-4 px-1.5">
                                  {tool.agentsUsing} agent{tool.agentsUsing > 1 ? "s" : ""}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-[#6B7280] mt-0.5">{tool.description}</p>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[#9CA3AF]"
                              onClick={() => runTest(tool.id)} disabled={!isOn || testingId === tool.id}>
                              {testingId === tool.id
                                ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1A56DB]" />
                                : <Play className="w-3.5 h-3.5" />}
                            </Button>
                            <button className="p-1 text-[#9CA3AF] hover:text-[#111827]"
                              onClick={() => setExpanded(isExpanded ? null : tool.id)}>
                              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="border-t border-[#F3F4F6] bg-[#F9FAFB] px-4 py-3">
                            <p className="text-xs text-[#6B7280]">
                              Provided by <strong>{integrationName}</strong>.
                              This tool is available to any agent that has it assigned in the Tools step.
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <Zap className="w-3.5 h-3.5 text-[#1A56DB]" />
                              <span className="text-xs text-[#1A56DB]">
                                Status: <strong>{isOn ? "Enabled — agents can use this" : "Disabled — agents cannot use this"}</strong>
                              </span>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-[#9CA3AF]">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">No tools match your search</p>
        </div>
      )}
    </div>
  );
}

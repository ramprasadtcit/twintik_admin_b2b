import { useState } from "react";
import { Link } from "react-router";
import {
  Search, CheckCircle2, ExternalLink, Plug, Info, Loader2
} from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { toast } from "sonner";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Integration {
  id: string; name: string; category: string; description: string;
  icon: string; connected: boolean; authType: "oauth" | "api-key" | "manual";
  toolCount: number; toolNames: string[];
}

const integrations: Integration[] = [
  { id: "hubspot",          name: "HubSpot",             category: "CRM",               description: "Sync leads, contacts, and deals.",              icon: "🟠", connected: true,  authType: "oauth",   toolCount: 4, toolNames: ["CRM Lookup", "Lead Creation", "Contact Sync", "Deal Update"] },
  { id: "zoho",             name: "Zoho CRM",             category: "CRM",               description: "Lead and pipeline management.",                  icon: "🔴", connected: false, authType: "oauth",   toolCount: 2, toolNames: ["CRM Lookup", "Lead Creation"] },
  { id: "salesforce",       name: "Salesforce",           category: "CRM",               description: "Enterprise CRM — accounts and opportunities.",   icon: "☁️", connected: false, authType: "oauth",   toolCount: 3, toolNames: ["Account Lookup", "Opportunity Create", "Case Create"] },
  { id: "google-drive",     name: "Google Drive",         category: "Google Workspace",  description: "Access and search files from Drive.",             icon: "📁", connected: true,  authType: "oauth",   toolCount: 3, toolNames: ["File Search", "File Read", "Folder List"] },
  { id: "gmail",            name: "Gmail",                category: "Google Workspace",  description: "Send and read emails.",                          icon: "📧", connected: true,  authType: "oauth",   toolCount: 3, toolNames: ["Send Email", "Read Inbox", "Search Emails"] },
  { id: "google-calendar",  name: "Google Calendar",      category: "Google Workspace",  description: "Book meetings and check availability.",          icon: "📅", connected: false, authType: "oauth",   toolCount: 2, toolNames: ["Book Meeting", "Check Availability"] },
  { id: "google-sheets",    name: "Google Sheets",        category: "Google Workspace",  description: "Read and write spreadsheet data.",               icon: "📊", connected: false, authType: "oauth",   toolCount: 2, toolNames: ["Read Sheet", "Append Row"] },
  { id: "whatsapp",         name: "WhatsApp Business",    category: "Communication",     description: "Send messages via WhatsApp Business API.",       icon: "💬", connected: true,  authType: "api-key", toolCount: 2, toolNames: ["Send WhatsApp", "Send Template"] },
  { id: "slack",            name: "Slack",                category: "Communication",     description: "Post messages and receive Slack notifications.", icon: "💼", connected: false, authType: "oauth",   toolCount: 3, toolNames: ["Send Message", "DM User", "List Channels"] },
  { id: "notion",           name: "Notion",               category: "Productivity",      description: "Access Notion pages and databases.",             icon: "📝", connected: false, authType: "oauth",   toolCount: 2, toolNames: ["Page Search", "Create Page"] },
  { id: "jira",             name: "Jira",                 category: "Productivity",      description: "Create and manage Jira issues.",                 icon: "🔷", connected: false, authType: "api-key", toolCount: 3, toolNames: ["Create Issue", "Get Issue", "Update Issue"] },
  { id: "shopify",          name: "Shopify",              category: "Commerce",          description: "Orders, products, and customer data.",           icon: "🛍️", connected: false, authType: "api-key", toolCount: 3, toolNames: ["Order Status", "Product Search", "Customer Lookup"] },
  { id: "webhooks",         name: "Webhooks",             category: "Developer",         description: "Outbound webhooks triggered by agent events.",   icon: "🔗", connected: true,  authType: "manual",  toolCount: 1, toolNames: ["Trigger Webhook"] },
];

const CATEGORIES = ["All", "CRM", "Google Workspace", "Communication", "Productivity", "Commerce", "Developer"];

// ─── Connect Dialog ───────────────────────────────────────────────────────────

function ConnectDialog({
  integration, onClose, onConnect
}: { integration: Integration | null; onClose: () => void; onConnect: (id: string) => void }) {
  const [loading, setLoading] = useState(false);
  if (!integration) return null;

  const handleConnect = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onConnect(integration.id); onClose(); toast.success(`${integration.name} connected`); }, 2000);
  };

  return (
    <Dialog open={!!integration} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-2xl">{integration.icon}</span>
            Connect {integration.name}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-1">
          <p className="text-sm text-[#6B7280]">{integration.description}</p>

          {/* Tools preview */}
          <div className="p-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg">
            <p className="text-xs font-semibold text-[#111827] mb-2">Tools you'll unlock ({integration.toolCount})</p>
            <div className="flex flex-wrap gap-1.5">
              {integration.toolNames.map(t => (
                <span key={t} className="inline-flex items-center gap-1 text-[11px] bg-white border border-[#E5E7EB] px-2 py-0.5 rounded-full text-[#374151]">
                  <CheckCircle2 className="w-3 h-3 text-[#10B981]" />{t}
                </span>
              ))}
            </div>
          </div>

          {/* Auth note */}
          <div className="flex items-start gap-2 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
            <Info className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
            <p className="text-xs text-[#1D4ED8]">
              {integration.authType === "oauth"
                ? `You'll be redirected to ${integration.name} to authorise access. TwinTik requests only the minimum required permissions.`
                : `You'll need your ${integration.name} API key. Find it in your account settings.`}
            </p>
          </div>

          <div className="flex gap-2 pt-1">
            <Button className="flex-1 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleConnect} disabled={loading}>
              {loading ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Connecting…</>
                : integration.authType === "oauth"
                  ? <><ExternalLink className="w-4 h-4 mr-2" />Authorise with {integration.name}</>
                  : <><Plug className="w-4 h-4 mr-2" />Connect</>}
            </Button>
            <Button variant="outline" onClick={onClose}>Cancel</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function Integrations() {
  const [search, setSearch]     = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [items, setItems]       = useState<Integration[]>(integrations);
  const [connecting, setConnecting] = useState<Integration | null>(null);

  const handleConnect  = (id: string) => setItems(p => p.map(i => i.id === id ? { ...i, connected: true } : i));
  const handleDisconnect = (id: string) => { setItems(p => p.map(i => i.id === id ? { ...i, connected: false } : i)); toast("Integration disconnected"); };

  const filtered = items.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (activeCategory === "All" || i.category === activeCategory);
  });

  const grouped = filtered.reduce((acc, i) => {
    if (!acc[i.category]) acc[i.category] = [];
    acc[i.category].push(i);
    return acc;
  }, {} as Record<string, Integration[]>);

  const connectedCount    = items.filter(i => i.connected).length;
  const toolsUnlocked     = items.filter(i => i.connected).reduce((n, i) => n + i.toolCount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">Integrations</h1>
        <p className="text-sm text-[#667085] mt-1">
          Connect TwinTik to your existing tools. Each integration unlocks agent-callable tools.
        </p>
      </div>

      {/* Stats strip */}
      <div className="flex items-center gap-6 text-sm">
        <span className="text-[#667085]"><strong className="text-[#101828]">{connectedCount}</strong> connected</span>
        <span className="text-[#667085]"><strong className="text-[#101828]">{toolsUnlocked}</strong> tools unlocked</span>
        <Link to="/b2b/tools" className="text-[#1A56DB] text-xs font-medium hover:underline flex items-center gap-1 ml-auto">
          Manage tools <ExternalLink className="w-3 h-3" />
        </Link>
        <Link to="/b2b/mcp" className="text-[#1A56DB] text-xs font-medium hover:underline flex items-center gap-1">
          MCP Servers <ExternalLink className="w-3 h-3" />
        </Link>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input placeholder="Search integrations…" className="pl-9 h-9 w-60" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-1 flex-wrap">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setActiveCategory(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors
                ${activeCategory === c ? "bg-[#1A56DB] text-white" : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Integration list */}
      <div className="space-y-8">
        {Object.entries(grouped).map(([category, categoryItems]) => (
          <div key={category}>
            <h2 className="text-xs font-semibold text-[#9CA3AF] uppercase tracking-widest mb-3">{category}</h2>
            <div className="space-y-2">
              {categoryItems.map(item => (
                <Card key={item.id} className={`shadow-sm ${item.connected ? "border-[#10B981]/25" : ""}`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-lg bg-[#F9FAFB] border border-[#E5E7EB] flex items-center justify-center text-xl flex-shrink-0">
                        {item.icon}
                      </div>

                      {/* Name + desc */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-sm font-semibold text-[#111827]">{item.name}</p>
                          {item.connected
                            ? <Badge className="bg-[#ECFDF5] text-[#059669] border-0 text-[10px] h-4 px-2"><CheckCircle2 className="w-3 h-3 mr-1" />Connected</Badge>
                            : <Badge className="bg-[#F3F4F6] text-[#9CA3AF] border-0 text-[10px] h-4 px-2">Not connected</Badge>}
                          <Badge variant="outline" className="text-[10px] h-4 px-1.5">
                            {item.authType === "oauth" ? "OAuth" : item.authType === "api-key" ? "API Key" : "Manual"}
                          </Badge>
                        </div>
                        <p className="text-xs text-[#6B7280]">{item.description}</p>
                        {item.connected && (
                          <p className="text-[11px] text-[#1A56DB] mt-1 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            {item.toolCount} tool{item.toolCount > 1 ? "s" : ""} available in{" "}
                            <Link to="/b2b/tools" className="font-semibold hover:underline">AI Resources → Tools</Link>
                          </p>
                        )}
                        {!item.connected && (
                          <p className="text-[11px] text-[#9CA3AF] mt-1">Unlocks {item.toolCount} tool{item.toolCount > 1 ? "s" : ""} when connected</p>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex-shrink-0">
                        {item.connected ? (
                          <Button variant="outline" size="sm" className="text-xs text-[#F04438] border-[#F04438]/30 hover:bg-[#FEF2F2]"
                            onClick={() => handleDisconnect(item.id)}>
                            Disconnect
                          </Button>
                        ) : (
                          <Button size="sm" className="text-xs bg-[#1A56DB] hover:bg-[#1546B8]"
                            onClick={() => setConnecting(item)}>
                            <Plug className="w-3 h-3 mr-1.5" />Connect
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ConnectDialog integration={connecting} onClose={() => setConnecting(null)} onConnect={handleConnect} />
    </div>
  );
}

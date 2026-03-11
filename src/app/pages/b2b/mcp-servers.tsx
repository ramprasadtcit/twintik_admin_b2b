import { useState } from "react";
import { Link } from "react-router";
import {
  Plus, Plug, RefreshCw, Trash2, ChevronDown, ChevronRight, Bot, Info,
  CheckCircle2, AlertCircle, Loader2, Play, Server, Activity, X, Check
} from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Separator } from "../../components/ui/separator";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MCPTool { name: string; description: string; enabled: boolean }
interface MCPServer {
  id: string; name: string; url: string; transport: string; auth: string;
  status: "connected" | "error" | "disconnected";
  tools: MCPTool[]; lastPing: string; agentsUsing: string[];
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const seedServers: MCPServer[] = [
  {
    id: "mcp-1", name: "Internal Tools Server", url: "https://mcp.nexgen.com/sse",
    transport: "sse", auth: "bearer", status: "connected", lastPing: "2 min ago",
    agentsUsing: ["Support Bot", "Sales Agent", "Onboarding Agent"],
    tools: [
      { name: "lookup_customer",   description: "Look up customer by email or ID",    enabled: true  },
      { name: "create_ticket",     description: "Create a support ticket",             enabled: true  },
      { name: "check_inventory",   description: "Check product inventory levels",      enabled: true  },
      { name: "get_order_status",  description: "Get status of a customer order",      enabled: true  },
      { name: "send_notification", description: "Send internal notification",          enabled: false },
      { name: "update_crm_record", description: "Update a CRM record",                enabled: true  },
    ],
  },
  {
    id: "mcp-2", name: "Analytics Engine", url: "https://analytics-mcp.nexgen.com/sse",
    transport: "sse", auth: "api-key", status: "connected", lastPing: "5 min ago",
    agentsUsing: ["Sales Agent"],
    tools: [
      { name: "get_metrics",  description: "Fetch business metrics",      enabled: true  },
      { name: "run_report",   description: "Generate a business report",  enabled: true  },
      { name: "forecast",     description: "Generate revenue forecast",   enabled: false },
    ],
  },
  {
    id: "mcp-3", name: "Document Server", url: "https://docs-mcp.nexgen.com/sse",
    transport: "sse", auth: "none", status: "error", lastPing: "1 hour ago",
    agentsUsing: [], tools: [],
  },
];

const STATUS_META = {
  connected:    { label: "Connected",    color: "bg-[#ECFDF5] text-[#059669]", dot: "bg-[#10B981]" },
  error:        { label: "Error",        color: "bg-[#FEF2F2] text-[#DC2626]", dot: "bg-[#EF4444]" },
  disconnected: { label: "Disconnected", color: "bg-[#F3F4F6] text-[#6B7280]", dot: "bg-[#9CA3AF]" },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export function MCPServers() {
  const [servers, setServers] = useState<MCPServer[]>(seedServers);
  const [expanded, setExpanded] = useState<string | null>("mcp-1");

  // Add-server form
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", url: "", transport: "sse", auth: "none", authValue: "" });
  const [discovering, setDiscovering] = useState(false);

  // Tool test
  const [testingKey, setTestingKey] = useState<string | null>(null);
  const [reconnecting, setReconnecting] = useState<string | null>(null);

  const handleDiscover = () => {
    if (!addForm.name || !addForm.url) { toast.error("Name and URL are required"); return; }
    setDiscovering(true);
    setTimeout(() => {
      const newServer: MCPServer = {
        id: `mcp-${Date.now()}`,
        name: addForm.name, url: addForm.url,
        transport: addForm.transport, auth: addForm.auth,
        status: "connected", lastPing: "just now",
        agentsUsing: [],
        tools: [
          { name: "search_docs",  description: "Semantic search over documents", enabled: true  },
          { name: "get_document", description: "Retrieve a specific document",   enabled: true  },
          { name: "list_folders", description: "List folders in a repository",   enabled: false },
        ],
      };
      setServers(p => [...p, newServer]);
      setExpanded(newServer.id);
      setDiscovering(false);
      setShowAdd(false);
      setAddForm({ name: "", url: "", transport: "sse", auth: "none", authValue: "" });
      toast.success(`${newServer.name} connected — 3 tools discovered`);
    }, 2000);
  };

  const handleReconnect = (id: string) => {
    setReconnecting(id);
    setTimeout(() => {
      setServers(p => p.map(s => s.id === id ? { ...s, status: "connected", lastPing: "just now" } : s));
      setReconnecting(null);
      toast.success("Reconnected");
    }, 2000);
  };

  const toggleTool = (serverId: string, toolName: string) => {
    setServers(p => p.map(s => s.id === serverId
      ? { ...s, tools: s.tools.map(t => t.name === toolName ? { ...t, enabled: !t.enabled } : t) }
      : s));
  };

  const runTest = (serverId: string, toolName: string) => {
    const key = `${serverId}:${toolName}`;
    setTestingKey(key);
    setTimeout(() => { setTestingKey(null); toast.success(`${toolName} — 200 OK`); }, 1500);
  };

  const deleteServer = (id: string) => {
    setServers(p => p.filter(s => s.id !== id));
    toast("Server removed");
  };

  const connectedCount = servers.filter(s => s.status === "connected").length;
  const totalEnabled   = servers.reduce((n, s) => n + s.tools.filter(t => t.enabled).length, 0);
  const totalTools     = servers.reduce((n, s) => n + s.tools.length, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">MCP Servers</h1>
          <p className="text-sm text-[#667085] mt-1">
            Connect Model Context Protocol servers. Each server exposes tools your agents can call in real-time.
          </p>
        </div>
        {!showAdd && (
          <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setShowAdd(true)}>
            <Plus className="w-4 h-4 mr-2" />Add Server
          </Button>
        )}
      </div>

      {/* Stats strip */}
      <div className="flex items-center gap-6 text-sm">
        <span className="text-[#667085]"><strong className="text-[#101828]">{connectedCount}</strong> connected</span>
        <span className="text-[#667085]"><strong className="text-[#101828]">{totalEnabled}/{totalTools}</strong> tools enabled</span>
        <span className="text-[#667085]"><strong className="text-[#101828]">
          {Array.from(new Set(servers.flatMap(s => s.agentsUsing))).length}
        </strong> agents using</span>
      </div>

      {/* Info banner */}
      <div className="flex items-start gap-3 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
        <Info className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#1D4ED8]">
          Add servers here, choose which tools to enable per server, then select them in the
          <strong> MCP step</strong> when creating or editing an agent.
        </p>
        <Link to="/b2b/agents/create" className="ml-auto flex-shrink-0">
          <Button variant="outline" size="sm" className="text-[11px] border-[#1A56DB]/30 text-[#1A56DB] hover:bg-[#1A56DB]/5 whitespace-nowrap">
            <Bot className="w-3 h-3 mr-1.5" />Use in agent
          </Button>
        </Link>
      </div>

      {/* ── Add Server inline form ── */}
      {showAdd && (
        <Card className="border-[#1A56DB]/30 shadow-sm">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#111827]">New MCP Server</p>
              <button onClick={() => setShowAdd(false)} className="text-[#9CA3AF] hover:text-[#111827]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Server Name <span className="text-red-500">*</span></Label>
                <Input placeholder="e.g., Internal Tools" value={addForm.name}
                  onChange={e => setAddForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Transport</Label>
                <Select value={addForm.transport} onValueChange={v => setAddForm(p => ({ ...p, transport: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sse">SSE (Server-Sent Events)</SelectItem>
                    <SelectItem value="ws">WebSocket</SelectItem>
                    <SelectItem value="stdio">stdio (local)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Server URL <span className="text-red-500">*</span></Label>
              <Input className="font-mono text-sm" placeholder="https://mcp.example.com/sse"
                value={addForm.url} onChange={e => setAddForm(p => ({ ...p, url: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Authentication</Label>
                <Select value={addForm.auth} onValueChange={v => setAddForm(p => ({ ...p, auth: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="bearer">Bearer Token</SelectItem>
                    <SelectItem value="api-key">API Key</SelectItem>
                    <SelectItem value="oauth">OAuth 2.0</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {addForm.auth !== "none" && (
                <div className="space-y-1.5">
                  <Label>{addForm.auth === "bearer" ? "Bearer Token" : "API Key"}</Label>
                  <Input type="password" placeholder="Enter secret…" value={addForm.authValue}
                    onChange={e => setAddForm(p => ({ ...p, authValue: e.target.value }))} />
                </div>
              )}
            </div>
            <div className="flex gap-2 pt-1">
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleDiscover} disabled={discovering}>
                {discovering
                  ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />Connecting & discovering tools…</>
                  : <><Check className="w-4 h-4 mr-2" />Connect & Discover Tools</>}
              </Button>
              <Button variant="outline" onClick={() => setShowAdd(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ── Server list ── */}
      <div className="space-y-3">
        {servers.map(srv => {
          const meta = STATUS_META[srv.status];
          const isExpanded = expanded === srv.id;
          const enabledCount = srv.tools.filter(t => t.enabled).length;

          return (
            <Card key={srv.id} className={`shadow-sm ${srv.status === "error" ? "border-[#FCA5A5]" : ""}`}>
              <CardContent className="p-0">
                {/* Row */}
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer hover:bg-[#F9FAFB] rounded-lg transition-colors"
                  onClick={() => setExpanded(isExpanded ? null : srv.id)}
                >
                  {/* Icon + status dot */}
                  <div className="relative w-9 h-9 flex-shrink-0">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center">
                      <Server className="w-4.5 h-4.5 text-[#1A56DB]" />
                    </div>
                    <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white ${meta.dot}`} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-semibold text-[#111827]">{srv.name}</p>
                      <Badge className={`${meta.color} border-0 text-[10px] h-4 px-2`}>{meta.label}</Badge>
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5 font-mono uppercase">{srv.transport}</Badge>
                      {srv.auth !== "none" && <Badge className="bg-[#F3F4F6] text-[#6B7280] border-0 text-[10px] h-4 px-1.5">🔐 Auth</Badge>}
                    </div>
                    <p className="text-xs font-mono text-[#9CA3AF] truncate">{srv.url}</p>
                  </div>

                  {/* Stats */}
                  <div className="hidden md:flex items-center gap-4 text-xs text-[#9CA3AF]">
                    <span>{enabledCount}/{srv.tools.length} tools</span>
                    {srv.agentsUsing.length > 0 && (
                      <span className="flex items-center gap-1">
                        <Bot className="w-3 h-3" />{srv.agentsUsing.length} agent{srv.agentsUsing.length > 1 ? "s" : ""}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Activity className="w-3 h-3" />{srv.lastPing}
                    </span>
                  </div>

                  {/* Actions — stop propagation so they don't toggle expand */}
                  <div className="flex items-center gap-1" onClick={e => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Reconnect"
                      onClick={() => handleReconnect(srv.id)} disabled={reconnecting === srv.id}>
                      {reconnecting === srv.id
                        ? <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1A56DB]" />
                        : <RefreshCw className="w-3.5 h-3.5 text-[#9CA3AF]" />}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0"
                      onClick={() => deleteServer(srv.id)}>
                      <Trash2 className="w-3.5 h-3.5 text-[#F04438]" />
                    </Button>
                    {isExpanded ? <ChevronDown className="w-4 h-4 text-[#9CA3AF]" /> : <ChevronRight className="w-4 h-4 text-[#9CA3AF]" />}
                  </div>
                </div>

                {/* Expanded */}
                {isExpanded && (
                  <div className="border-t border-[#F3F4F6]">
                    {/* Error state */}
                    {srv.status === "error" && (
                      <div className="flex items-center gap-3 px-4 py-3 bg-[#FEF2F2]">
                        <AlertCircle className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
                        <p className="text-sm text-[#DC2626] flex-1">Connection failed: server not responding.</p>
                        <Button size="sm" variant="outline" className="border-[#DC2626] text-[#DC2626] h-7 text-xs"
                          onClick={() => handleReconnect(srv.id)} disabled={reconnecting === srv.id}>
                          {reconnecting === srv.id ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : <RefreshCw className="w-3 h-3 mr-1" />}
                          Retry
                        </Button>
                      </div>
                    )}

                    {/* Tools list */}
                    {srv.tools.length > 0 && (
                      <div className="p-4 bg-[#F9FAFB] space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wide">
                            Discovered Tools — {enabledCount}/{srv.tools.length} enabled
                          </p>
                          <div className="flex gap-2">
                            <button className="text-[11px] text-[#1A56DB] hover:underline"
                              onClick={() => setServers(p => p.map(s => s.id === srv.id ? { ...s, tools: s.tools.map(t => ({ ...t, enabled: true })) } : s))}>
                              Enable all
                            </button>
                            <span className="text-[#D1D5DB]">·</span>
                            <button className="text-[11px] text-[#6B7280] hover:underline"
                              onClick={() => setServers(p => p.map(s => s.id === srv.id ? { ...s, tools: s.tools.map(t => ({ ...t, enabled: false })) } : s))}>
                              Disable all
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2">
                          {srv.tools.map(tool => {
                            const tKey = `${srv.id}:${tool.name}`;
                            return (
                              <div key={tool.name}
                                className={`flex items-center gap-3 p-3 rounded-lg border bg-white transition-opacity
                                  ${tool.enabled ? "border-[#E5E7EB]" : "border-[#F3F4F6] opacity-60"}`}>
                                <Switch checked={tool.enabled} onCheckedChange={() => toggleTool(srv.id, tool.name)} />
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-mono font-medium text-[#111827]">{tool.name}</p>
                                  <p className="text-xs text-[#6B7280]">{tool.description}</p>
                                </div>
                                <Button variant="outline" size="sm" className="h-6 text-[10px] gap-1"
                                  disabled={!tool.enabled || testingKey === tKey}
                                  onClick={() => runTest(srv.id, tool.name)}>
                                  {testingKey === tKey
                                    ? <Loader2 className="w-3 h-3 animate-spin" />
                                    : <><Play className="w-3 h-3" />Test</>}
                                </Button>
                              </div>
                            );
                          })}
                        </div>

                        {srv.agentsUsing.length > 0 && (
                          <div className="pt-2 border-t border-[#E5E7EB]">
                            <p className="text-[11px] text-[#9CA3AF] mb-1.5">Used by</p>
                            <div className="flex flex-wrap gap-2">
                              {srv.agentsUsing.map(a => (
                                <Badge key={a} className="bg-[#EFF6FF] text-[#1A56DB] border-0 text-xs">
                                  <Bot className="w-3 h-3 mr-1" />{a}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {srv.tools.length === 0 && srv.status !== "error" && (
                      <div className="p-5 text-center text-[#9CA3AF]">
                        <Server className="w-8 h-8 mx-auto mb-2 opacity-30" />
                        <p className="text-sm">No tools discovered yet.</p>
                        <Button variant="outline" size="sm" className="mt-3 text-xs" onClick={() => handleReconnect(srv.id)}>
                          <RefreshCw className="w-3.5 h-3.5 mr-1.5" />Re-discover
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}

        {servers.length === 0 && (
          <div className="text-center py-14 text-[#9CA3AF]">
            <Server className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm font-medium">No MCP servers connected</p>
            <Button className="mt-4 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setShowAdd(true)}>
              <Plus className="w-4 h-4 mr-2" />Add MCP Server
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

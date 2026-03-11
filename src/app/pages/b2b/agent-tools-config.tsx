import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import {
  ArrowLeft, Settings, Database, Plug, Check, X,
  Loader2, RefreshCw, Trash2, Plus, ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Switch } from "../../components/ui/switch";

const builtInTools = [
  {
    id: "gdrive",
    name: "Google Drive",
    category: "Google Workspace",
    icon: "📁",
    connected: true,
    permissions: ["Search files", "Read file content", "List files in folder"],
  },
  {
    id: "gmail",
    name: "Gmail",
    category: "Google Workspace",
    icon: "📧",
    connected: true,
    permissions: ["Send email", "Read inbox"],
  },
  {
    id: "gcal",
    name: "Google Calendar",
    category: "Google Workspace",
    icon: "📅",
    connected: false,
    permissions: ["Check availability", "Create events"],
  },
  {
    id: "zoho",
    name: "Zoho CRM",
    category: "CRM",
    icon: "🔷",
    connected: false,
    permissions: ["Read contacts", "Write contacts", "Read deals"],
  },
  {
    id: "hubspot",
    name: "HubSpot",
    category: "CRM",
    icon: "🟠",
    connected: true,
    permissions: ["Read contacts", "Write contacts", "Read deals", "Write deals"],
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    category: "Communication",
    icon: "💬",
    connected: false,
    permissions: ["Send messages", "Read messages"],
  },
];

const mcpServers = [
  {
    id: "internal",
    name: "Internal Tools Server",
    url: "https://mcp.company.com/sse",
    status: "connected",
    toolsCount: 12,
  },
  {
    id: "analytics",
    name: "Analytics MCP",
    url: "https://analytics.mcp.io/sse",
    status: "connected",
    toolsCount: 5,
  },
];

const customAPIs = [
  {
    id: "crm",
    name: "Custom CRM API",
    endpoint: "https://api.company.com/crm",
    method: "POST",
    status: "active",
  },
];

export function AgentToolsConfig() {
  const [activeTab, setActiveTab] = useState("built-in");
  const [showAddMCP, setShowAddMCP] = useState(false);
  const [showAddAPI, setShowAddAPI] = useState(false);

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/b2b/agents" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to Agents
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">Agent Tools & Integrations</h1>
        <p className="text-sm text-[#667085] mt-1">
          Assign tools and MCP servers to your agent. Connect new tools in{" "}
          <Link to="/b2b/tools" className="text-[#1A56DB] font-medium hover:underline">Configuration → Tools</Link>
          {" "}and MCP servers in{" "}
          <Link to="/b2b/mcp" className="text-[#1A56DB] font-medium hover:underline">Configuration → MCP Servers</Link>
          , then enable them for your agents here.
        </p>
      </div>

      {/* Summary Bar */}
      <Card className="shadow-sm bg-[#F9FAFB]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-[#667085] uppercase tracking-wide">Built-in Tools</p>
                <p className="text-xl font-bold text-[#101828]">
                  {builtInTools.filter(t => t.connected).length} / {builtInTools.length}
                </p>
              </div>
              <div className="w-px h-10 bg-[#D0D5DD]" />
              <div>
                <p className="text-xs text-[#667085] uppercase tracking-wide">MCP Servers</p>
                <p className="text-xl font-bold text-[#101828]">{mcpServers.length}</p>
              </div>
              <div className="w-px h-10 bg-[#D0D5DD]" />
              <div>
                <p className="text-xs text-[#667085] uppercase tracking-wide">Custom APIs</p>
                <p className="text-xl font-bold text-[#101828]">{customAPIs.length}</p>
              </div>
              <div className="w-px h-10 bg-[#D0D5DD]" />
              <div>
                <p className="text-xs text-[#667085] uppercase tracking-wide">Total Tools Available</p>
                <p className="text-xl font-bold text-[#1A56DB]">
                  {builtInTools.filter(t => t.connected).length + 
                   mcpServers.reduce((acc, s) => acc + s.toolsCount, 0) + 
                   customAPIs.length}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-[#D0D5DD]">
        <div className="flex gap-6">
          {["built-in", "mcp", "custom-api"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                pb-3 px-1 text-sm transition-colors relative
                ${activeTab === tab 
                  ? 'text-[#1A56DB] font-semibold' 
                  : 'text-[#667085] hover:text-[#101828]'
                }
              `}
            >
              {tab === "built-in" && "Built-In Integrations"}
              {tab === "mcp" && "MCP Servers"}
              {tab === "custom-api" && "Custom API Endpoints"}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "built-in" && (
        <div className="space-y-6">
          {/* Group by Category */}
          {["Google Workspace", "CRM", "Communication"].map((category) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-[#667085] uppercase tracking-wide mb-3">
                {category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {builtInTools.filter(t => t.category === category).map((tool) => (
                  <Card key={tool.id} className={`shadow-sm ${tool.connected ? 'border-[#12B76A]' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="text-3xl">{tool.icon}</div>
                          <div>
                            <h4 className="font-semibold text-[#101828]">{tool.name}</h4>
                            <Badge 
                              className={tool.connected 
                                ? "bg-[#12B76A] hover:bg-[#12B76A]" 
                                : "bg-[#667085] hover:bg-[#667085]"
                              }
                            >
                              {tool.connected ? (
                                <><Check className="w-3 h-3 mr-1" />Connected</>
                              ) : (
                                "Not Connected"
                              )}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {tool.connected && (
                        <div className="space-y-2 mb-4">
                          <p className="text-xs text-[#667085] uppercase tracking-wide">Permissions</p>
                          {tool.permissions.map((permission, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm">
                              <Switch defaultChecked size="sm" />
                              <span className="text-[#101828]">{permission}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex gap-2">
                        {tool.connected ? (
                          <>
                            <Button variant="outline" size="sm" className="flex-1" onClick={() => toast(`Opening configuration for ${tool.name}`)}>
                              <Settings className="w-4 h-4 mr-2" />
                              Configure
                            </Button>
                            <Button variant="outline" size="sm" className="text-[#F04438]" onClick={() => toast.error(`${tool.name} disconnected`)}>
                              Disconnect
                            </Button>
                          </>
                        ) : (
                          <Button size="sm" className="w-full bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success(`${tool.name} connected successfully`)}>
                            Connect
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "mcp" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#667085]">
              MCP (Model Context Protocol) servers expose tools via a standardized protocol
            </p>
            <Button onClick={() => setShowAddMCP(!showAddMCP)}>
              <Plus className="w-4 h-4 mr-2" />
              Add MCP Server
            </Button>
          </div>

          {/* Add MCP Server Form */}
          {showAddMCP && (
            <Card className="shadow-sm border-[#1A56DB]">
              <CardHeader>
                <CardTitle>Add New MCP Server</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    Server Name
                  </label>
                  <Input placeholder="e.g., Internal Tools Server" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    Server URL / Endpoint
                  </label>
                  <Input placeholder="https://mcp.yourcompany.com/sse" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    Authentication Method
                  </label>
                  <select className="w-full p-2 border border-[#D0D5DD] rounded-md">
                    <option>None</option>
                    <option>API Key</option>
                    <option>Bearer Token</option>
                    <option>OAuth 2.0</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Discovering tools from MCP server...")}>
                    <Loader2 className="w-4 h-4 mr-2" />
                    Discover Tools
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddMCP(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* MCP Server List */}
          <div className="space-y-4">
            {mcpServers.map((server) => (
              <Card key={server.id} className="shadow-sm border-[#12B76A]">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                        <Database className="w-5 h-5 text-[#1A56DB]" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-[#101828]">{server.name}</h4>
                          <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">
                            <Check className="w-3 h-3 mr-1" />
                            Connected
                          </Badge>
                        </div>
                        <p className="text-sm text-[#667085] font-mono mb-2">{server.url}</p>
                        <p className="text-sm text-[#1A56DB] font-medium">
                          {server.toolsCount} tools discovered
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => toast.success(`${server.name} refreshed — ${server.toolsCount} tools found`)}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Refresh
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => toast(`Opening settings for ${server.name}`)}>
                        <Settings className="w-4 h-4 mr-2" />
                        Manage
                      </Button>
                      <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error(`${server.name} removed`)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "custom-api" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#667085]">
              Connect custom API endpoints that your agent can call
            </p>
            <Button onClick={() => setShowAddAPI(!showAddAPI)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Custom API
            </Button>
          </div>

          {/* Add API Form */}
          {showAddAPI && (
            <Card className="shadow-sm border-[#1A56DB]">
              <CardHeader>
                <CardTitle>Add Custom API Endpoint</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    API Name
                  </label>
                  <Input placeholder="e.g., Custom CRM API" />
                </div>
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    Endpoint URL
                  </label>
                  <Input placeholder="https://api.company.com/endpoint" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-[#101828] mb-2 block">
                      Method
                    </label>
                    <select className="w-full p-2 border border-[#D0D5DD] rounded-md">
                      <option>GET</option>
                      <option>POST</option>
                      <option>PUT</option>
                      <option>DELETE</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-[#101828] mb-2 block">
                      Authentication
                    </label>
                    <select className="w-full p-2 border border-[#D0D5DD] rounded-md">
                      <option>None</option>
                      <option>API Key</option>
                      <option>Bearer Token</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-[#101828] mb-2 block">
                    Request Body (JSON)
                  </label>
                  <Textarea rows={4} placeholder='{"key": "value"}' />
                </div>
                <div className="flex gap-3">
                  <Button className="flex-1 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Testing API connection...")}>
                    Test Connection
                  </Button>
                  <Button className="flex-1" onClick={() => toast.success("Custom API saved successfully")}>
                    Save API
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddAPI(false)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* API List */}
          <div className="space-y-4">
            {customAPIs.map((api) => (
              <Card key={api.id} className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-[#7F56D9]/10 flex items-center justify-center">
                        <Plug className="w-5 h-5 text-[#7F56D9]" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-[#101828] mb-1">{api.name}</h4>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{api.method}</Badge>
                          <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">{api.status}</Badge>
                        </div>
                        <p className="text-sm text-[#667085] font-mono flex items-center gap-2">
                          {api.endpoint}
                          <ExternalLink className="w-3 h-3" />
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => toast(`Opening configuration for ${api.name}`)}>
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                      <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error(`${api.name} removed`)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <Card className="shadow-sm bg-[#F9FAFB]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#667085]">
              Changes will be applied to the agent after saving
            </p>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => toast("Configuration saved as draft")}>
                Save as Draft
              </Button>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Configuration saved and published")}>
                Save & Publish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
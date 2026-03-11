import { useState } from "react";
import { useParams, Link, useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft, Edit, Trash2, MoreVertical, Bot, MessageSquare,
  TrendingUp, Settings, Play, Save, X, Pause, Copy,
  BookOpen, Wrench, Server, Plug, Rocket, BarChart3,
  MessageCircle, FileText, Globe, Upload, Plus, RefreshCw,
  CheckCircle2, AlertCircle, ExternalLink, Monitor, Code,
  QrCode, Users, Shield, Clock, Eye, Download, Search,
  ChevronRight, Star, ThumbsUp, ThumbsDown, Archive,
  History, Smartphone, Zap, Activity
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Switch } from "../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { Separator } from "../../components/ui/separator";
import { Progress } from "../../components/ui/progress";
import { Slider } from "../../components/ui/slider";
import { toast } from "sonner";

// ─── Tab Configuration ──────────────────────────────────────────────────────

const tabs = [
  { id: "overview", label: "Overview", icon: Eye },
  { id: "knowledge", label: "Knowledge Base", icon: BookOpen },
  { id: "tools", label: "Tools", icon: Wrench },
  { id: "mcp", label: "MCP", icon: Server },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "deploy", label: "Deploy / Embed", icon: Rocket },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "conversations", label: "Conversations", icon: MessageCircle },
  { id: "settings", label: "Settings", icon: Settings },
];

// ─── Mock Data ──────────────────────────────────────────────────────────────

const mockAgent = {
  id: "1",
  name: "Support Bot",
  description: "Handles customer support inquiries, troubleshooting, and escalation to human agents.",
  model: "GPT-4o",
  provider: "OpenAI",
  status: "Active",
  version: "2.4",
  created: "Jan 15, 2025",
  lastModified: "Mar 5, 2025",
  tone: "Professional",
  agentType: "Conversational",
  visibility: "Public",
  systemPrompt: "You are a helpful customer support assistant for Acme Corp. Help users resolve their issues efficiently, provide accurate information from the knowledge base, and escalate to a human agent when needed.",
  greetingMessage: "Hi! How can I help you today?",
  fallbackMessage: "I'm not sure about that. Would you like to speak with a human?",
  leadQualification: true,
  temperature: 0.7,
  maxTokens: 4096,
  groups: ["Support Team", "Sales Team"],
  channels: ["Web Widget", "WhatsApp", "Internal"],
};

const metrics = [
  { label: "Total Conversations", value: "3,247", change: "+18%", trend: "up" },
  { label: "Avg Response Time", value: "1.8s", change: "-22%", trend: "up" },
  { label: "Resolution Rate", value: "87%", change: "+5%", trend: "up" },
  { label: "User Satisfaction", value: "4.7/5", change: "+3%", trend: "up" },
  { label: "Leads Captured", value: "156", change: "+31%", trend: "up" },
  { label: "Escalations", value: "4.2%", change: "-8%", trend: "up" },
];

const recentConversations = [
  { id: "c1", user: "John Smith", email: "john@company.com", timestamp: "12 min ago", messages: 8, resolved: true, rating: 5, topic: "Billing inquiry" },
  { id: "c2", user: "Sarah Johnson", email: "sarah@startup.io", timestamp: "1h ago", messages: 12, resolved: true, rating: 4, topic: "Integration setup" },
  { id: "c3", user: "Mike Chen", email: "mike@corp.com", timestamp: "3h ago", messages: 6, resolved: false, rating: 0, topic: "Technical issue" },
  { id: "c4", user: "Emma Wilson", email: "emma@biz.com", timestamp: "5h ago", messages: 15, resolved: true, rating: 5, topic: "Product demo" },
  { id: "c5", user: "Alex Rivera", email: "alex@enterprise.io", timestamp: "8h ago", messages: 4, resolved: true, rating: 3, topic: "Pricing questions" },
  { id: "c6", user: "Lisa Park", email: "lisa@tech.co", timestamp: "1d ago", messages: 22, resolved: true, rating: 5, topic: "Onboarding help" },
];

const connectedKBs = [
  { id: "kb-1", name: "Product Documentation", docs: 47, status: "Synced", lastSync: "2 hours ago" },
  { id: "kb-2", name: "Customer FAQs", docs: 89, status: "Synced", lastSync: "30 min ago" },
  { id: "kb-3", name: "Sales Playbook", docs: 15, status: "Syncing", lastSync: "Now" },
];

const connectedTools = [
  { id: "t1", name: "CRM Lookup", calls: 342, successRate: "98%", enabled: true },
  { id: "t2", name: "Ticket Creation", calls: 156, successRate: "99%", enabled: true },
  { id: "t3", name: "Knowledge Search", calls: 1247, successRate: "97%", enabled: true },
  { id: "t4", name: "Send Email", calls: 89, successRate: "100%", enabled: true },
  { id: "t5", name: "Order Status", calls: 67, successRate: "95%", enabled: false },
];

const connectedMCP = [
  { id: "mcp-1", name: "Internal Tools Server", url: "https://mcp.company.com/sse", status: "Connected", tools: 6, lastPing: "2 min ago" },
  { id: "mcp-2", name: "Analytics Engine", url: "https://analytics-mcp.company.com/sse", status: "Connected", tools: 3, lastPing: "5 min ago" },
];

const connectedIntegrations = [
  { id: "i1", name: "HubSpot", status: "Active", icon: "🟠", lastUsed: "12 min ago" },
  { id: "i2", name: "Google Drive", status: "Active", icon: "📁", lastUsed: "1h ago" },
  { id: "i3", name: "WhatsApp Business", status: "Active", icon: "💬", lastUsed: "30 min ago" },
  { id: "i4", name: "Gmail", status: "Active", icon: "📧", lastUsed: "2h ago" },
];

const versionHistory = [
  { version: "2.4", date: "Mar 5, 2025", changes: "Updated system prompt, added lead capture", author: "Admin" },
  { version: "2.3", date: "Feb 20, 2025", changes: "Connected CRM tool, added FAQ KB", author: "Admin" },
  { version: "2.2", date: "Feb 10, 2025", changes: "Changed model to GPT-4o", author: "John D." },
  { version: "2.1", date: "Jan 28, 2025", changes: "Added WhatsApp channel", author: "Admin" },
  { version: "2.0", date: "Jan 20, 2025", changes: "Major configuration overhaul", author: "Admin" },
  { version: "1.0", date: "Jan 15, 2025", changes: "Initial deployment", author: "Admin" },
];

// ─── Main Component ─────────────────────────────────────────────────────────

export function AgentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activeTab, setActiveTab] = useState(tabParam || "overview");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [testMessages, setTestMessages] = useState<{ role: string; content: string }[]>([]);
  const [testInput, setTestInput] = useState("");
  const [analyticsRange, setAnalyticsRange] = useState("30d");

  const handleDelete = () => {
    toast.success("Agent deleted");
    setTimeout(() => navigate("/b2b/agents"), 1000);
  };

  const sendTestMessage = () => {
    if (!testInput.trim()) return;
    setTestMessages(prev => [
      ...prev,
      { role: "user", content: testInput },
      { role: "assistant", content: `I'd be happy to help with that! Based on our product documentation, here's what I found...

This is a simulated response demonstrating how ${mockAgent.name} would respond using connected knowledge bases and tools.` },
    ]);
    setTestInput("");
  };

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/b2b/agents" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to Agents
      </Link>

      {/* ═══════════ Agent Header ═══════════ */}
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] flex items-center justify-center flex-shrink-0">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <h1 className="text-2xl font-bold text-[#101828]">{mockAgent.name}</h1>
                  <Badge className={isPaused ? "bg-[#F79009]" : mockAgent.status === "Active" ? "bg-[#12B76A]" : "bg-[#667085]"}>
                    {isPaused ? "Paused" : mockAgent.status}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">v{mockAgent.version}</Badge>
                </div>
                <p className="text-sm text-[#667085] mb-2 max-w-xl">{mockAgent.description}</p>
                <div className="flex items-center gap-4 text-xs text-[#667085]">
                  <span className="flex items-center gap-1"><Zap className="w-3 h-3" />{mockAgent.model}</span>
                  <span>•</span>
                  <span>{mockAgent.agentType}</span>
                  <span>•</span>
                  <span>{mockAgent.visibility}</span>
                  <span>•</span>
                  <span>Modified {mockAgent.lastModified}</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  {mockAgent.groups.map((g, i) => (
                    <Badge key={i} variant="outline" className="text-[10px] h-5">{g}</Badge>
                  ))}
                  {mockAgent.channels.map((c, i) => (
                    <Badge key={i} className="bg-[#1A56DB]/10 text-[#1A56DB] text-[10px] h-5">{c}</Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline" size="sm"
                className={isPaused ? "bg-[#12B76A] text-white hover:bg-[#0F9A5A] hover:text-white" : ""}
                onClick={() => { setIsPaused(!isPaused); toast(isPaused ? "Agent resumed" : "Agent paused"); }}
              >
                {isPaused ? <Play className="w-4 h-4 mr-1.5" /> : <Pause className="w-4 h-4 mr-1.5" />}
                {isPaused ? "Resume" : "Pause"}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setActiveTab("settings")}>
                <Settings className="w-4 h-4 mr-1.5" />
                Configure
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F79009]" onClick={() => setIsArchiveDialogOpen(true)}>
                <Archive className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => setIsDeleteDialogOpen(true)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ═══════════ Tab Navigation ═══════════ */}
      <div className="border-b border-[#E5E7EB] overflow-x-auto">
        <div className="flex gap-1 min-w-max">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-1.5 pb-3 px-3 text-sm transition-colors relative whitespace-nowrap
                  ${activeTab === tab.id ? 'text-[#1A56DB] font-semibold' : 'text-[#667085] hover:text-[#101828]'}
                `}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
                {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* ═══════════════════════ OVERVIEW TAB ═══════════════════════ */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metrics.map((m) => (
              <Card key={m.label} className="shadow-sm">
                <CardContent className="p-4">
                  <p className="text-[10px] text-[#667085] uppercase tracking-wide mb-1">{m.label}</p>
                  <p className="text-xl font-bold text-[#101828]">{m.value}</p>
                  <p className="text-xs text-[#12B76A] mt-0.5">{m.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Quick Stats */}
            <div className="col-span-2 space-y-6">
              {/* Activity Chart Placeholder */}
              <Card className="shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Conversation Activity</CardTitle>
                    <div className="flex gap-1">
                      {["7d", "30d", "90d"].map(r => (
                        <Button key={r} variant={analyticsRange === r ? "default" : "outline"} size="sm" className="text-xs h-7"
                          onClick={() => setAnalyticsRange(r)}>
                          {r}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-48 flex items-end gap-1 px-4">
                    {Array.from({ length: 30 }, (_, i) => {
                      const h = Math.random() * 100 + 20;
                      return (
                        <div key={i} className="flex-1 bg-[#1A56DB]/20 hover:bg-[#1A56DB]/40 rounded-t transition-colors" style={{ height: `${h}%` }} />
                      );
                    })}
                  </div>
                  <div className="flex justify-between text-[10px] text-[#667085] mt-2 px-4">
                    <span>30 days ago</span>
                    <span>Today</span>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Conversations */}
              <Card className="shadow-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Recent Conversations</CardTitle>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab("conversations")}>
                      View All <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {recentConversations.slice(0, 4).map((conv) => (
                      <div key={conv.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F9FAFB] transition-colors cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#1A56DB]/10 flex items-center justify-center text-xs font-medium text-[#1A56DB]">
                            {conv.user.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#101828]">{conv.user}</p>
                            <p className="text-[11px] text-[#667085]">{conv.topic} · {conv.messages} msgs · {conv.timestamp}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {conv.rating > 0 && (
                            <div className="flex items-center gap-0.5">
                              <Star className={`w-3 h-3 ${conv.rating >= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-[#667085]'}`} />
                              <span className="text-xs text-[#667085]">{conv.rating}</span>
                            </div>
                          )}
                          <Badge className={conv.resolved ? "bg-[#12B76A]/10 text-[#12B76A] text-[10px]" : "bg-[#F79009]/10 text-[#F79009] text-[10px]"}>
                            {conv.resolved ? "Resolved" : "Open"}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right sidebar */}
            <div className="space-y-4">
              {/* Quick Test */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Quick Test</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border border-[#E5E7EB] rounded-lg p-3 h-48 overflow-y-auto mb-3 bg-[#F9FAFB]">
                    {testMessages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <Bot className="w-6 h-6 text-[#667085] mb-1" />
                        <p className="text-[10px] text-[#667085]">Test your agent</p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {testMessages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[85%] rounded-lg p-2 ${
                              msg.role === "user" ? "bg-[#1A56DB] text-white" : "bg-white border text-[#101828]"
                            }`}>
                              <p className="text-[11px]">{msg.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1.5">
                    <Input placeholder="Message..." value={testInput} onChange={(e) => setTestInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendTestMessage()} className="text-xs h-8" />
                    <Button size="sm" className="h-8 bg-[#1A56DB]" onClick={sendTestMessage}>Send</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Connected Resources */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Connected Resources</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#667085]">Knowledge Bases</span>
                    <Badge variant="outline" className="text-[10px]">{connectedKBs.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#667085]">Tools</span>
                    <Badge variant="outline" className="text-[10px]">{connectedTools.filter(t => t.enabled).length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#667085]">MCP Servers</span>
                    <Badge variant="outline" className="text-[10px]">{connectedMCP.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#667085]">Integrations</span>
                    <Badge variant="outline" className="text-[10px]">{connectedIntegrations.length}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#667085]">Channels</span>
                    <Badge variant="outline" className="text-[10px]">{mockAgent.channels.length}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Version History */}
              <Card className="shadow-sm">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm">Version History</CardTitle>
                    <History className="w-3.5 h-3.5 text-[#667085]" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {versionHistory.slice(0, 4).map((v) => (
                      <div key={v.version} className="flex items-start gap-2 py-1.5">
                        <Badge variant="outline" className="text-[10px] h-5 mt-0.5">v{v.version}</Badge>
                        <div>
                          <p className="text-[11px] text-[#101828]">{v.changes}</p>
                          <p className="text-[10px] text-[#667085]">{v.date} · {v.author}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* ═══════════════════════ KNOWLEDGE BASE TAB ═══════════════════════ */}
      {activeTab === "knowledge" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Connected Knowledge Bases</h2>
              <p className="text-sm text-[#667085]">Knowledge sources powering this agent. Manage KBs in <Link to="/b2b/knowledge-base" className="text-[#1A56DB] font-medium hover:underline">Configuration → Knowledge Bases</Link>.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm"><RefreshCw className="w-4 h-4 mr-1.5" />Sync All</Button>
              <Button size="sm"><Plus className="w-4 h-4 mr-1.5" />Add Knowledge Base</Button>
            </div>
          </div>

          <div className="space-y-4">
            {connectedKBs.map((kb) => (
              <Card key={kb.id} className="shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-[#1A56DB]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#101828]">{kb.name}</h3>
                        <p className="text-xs text-[#667085]">{kb.docs} documents · Last synced {kb.lastSync}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className={
                        kb.status === "Synced" ? "bg-[#12B76A]/10 text-[#12B76A]" : "bg-[#F79009]/10 text-[#F79009]"
                      }>{kb.status}</Badge>
                      <Button variant="outline" size="sm"><RefreshCw className="w-3.5 h-3.5 mr-1.5" />Re-sync</Button>
                      <Link to={`/b2b/knowledge-base/${kb.id}`}>
                        <Button variant="outline" size="sm">Manage</Button>
                      </Link>
                      <Button variant="ghost" size="sm" className="text-[#F04438]"><X className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="shadow-sm border-dashed border-2 border-[#D0D5DD] hover:border-[#1A56DB] transition-colors cursor-pointer">
            <CardContent className="p-8 text-center">
              <Upload className="w-8 h-8 text-[#667085] mx-auto mb-2" />
              <p className="text-sm font-medium text-[#101828]">Upload new documents directly</p>
              <p className="text-xs text-[#667085]">PDF, TXT, DOCX, CSV — Max 10MB per file</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ═══════════════════════ TOOLS TAB ═══════════════════════ */}
      {activeTab === "tools" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Connected Tools</h2>
              <p className="text-sm text-[#667085]">Tools this agent can use. Connect more in <Link to="/b2b/tools" className="text-[#1A56DB] font-medium hover:underline">Configuration → Tools</Link>, then assign here.</p>
            </div>
            <Link to="/b2b/agents/tools-config">
              <Button size="sm"><Plus className="w-4 h-4 mr-1.5" />Add Tools</Button>
            </Link>
          </div>

          <div className="space-y-3">
            {connectedTools.map((tool) => (
              <Card key={tool.id} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Switch defaultChecked={tool.enabled} />
                      <div>
                        <h4 className="text-sm font-semibold text-[#101828]">{tool.name}</h4>
                        <div className="flex items-center gap-3 text-xs text-[#667085] mt-0.5">
                          <span>{tool.calls} calls</span>
                          <span>·</span>
                          <span>{tool.successRate} success rate</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={tool.enabled ? "bg-[#12B76A]/10 text-[#12B76A]" : "bg-[#667085]/10 text-[#667085]"}>
                        {tool.enabled ? "Enabled" : "Disabled"}
                      </Badge>
                      <Button variant="outline" size="sm" className="text-xs">Test</Button>
                      <Button variant="outline" size="sm" className="text-xs">Configure</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════ MCP TAB ═══════════════════════ */}
      {activeTab === "mcp" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">MCP Servers</h2>
              <p className="text-sm text-[#667085]">MCP servers attached to this agent. Add servers in <Link to="/b2b/mcp" className="text-[#1A56DB] font-medium hover:underline">Configuration → MCP Servers</Link>.</p>
            </div>
            <Link to="/b2b/mcp">
              <Button size="sm"><Plus className="w-4 h-4 mr-1.5" />Add MCP Server</Button>
            </Link>
          </div>

          <div className="space-y-4">
            {connectedMCP.map((server) => (
              <Card key={server.id} className="shadow-sm border-[#12B76A]/20">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                        <Server className="w-5 h-5 text-[#1A56DB]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#101828]">{server.name}</h3>
                        <p className="text-xs text-[#667085] font-mono">{server.url}</p>
                        <p className="text-xs text-[#1A56DB] mt-0.5">{server.tools} tools · Last ping {server.lastPing}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge className="bg-[#12B76A]/10 text-[#12B76A]">
                        <CheckCircle2 className="w-3 h-3 mr-1" />{server.status}
                      </Badge>
                      <Button variant="outline" size="sm"><RefreshCw className="w-3.5 h-3.5 mr-1.5" />Refresh</Button>
                      <Button variant="outline" size="sm">Manage</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════ INTEGRATIONS TAB ═══════════════════════ */}
      {activeTab === "integrations" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Active Integrations</h2>
              <p className="text-sm text-[#667085]">Third-party services connected to this agent</p>
            </div>
            <Link to="/b2b/integrations">
              <Button size="sm"><Plus className="w-4 h-4 mr-1.5" />Add Integration</Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {connectedIntegrations.map((intg) => (
              <Card key={intg.id} className="shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{intg.icon}</div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#101828]">{intg.name}</h4>
                        <p className="text-xs text-[#667085]">Last used {intg.lastUsed}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#12B76A]/10 text-[#12B76A]">{intg.status}</Badge>
                      <Button variant="outline" size="sm">Configure</Button>
                      <Button variant="ghost" size="sm" className="text-[#F04438]"><X className="w-4 h-4" /></Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* ═══════════════════════ DEPLOY / EMBED TAB ═══════════════════════ */}
      {activeTab === "deploy" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#101828]">Deployment & Embedding</h2>
            <p className="text-sm text-[#667085]">Manage where and how this agent is accessible</p>
          </div>

          {/* Active Channels */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Active Channels</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { id: "web", name: "Web Widget", icon: Monitor, status: "Live", description: "Embedded on acme.com" },
                { id: "whatsapp", name: "WhatsApp", icon: Smartphone, status: "Live", description: "+1 (555) 000-1234" },
                { id: "internal", name: "Internal Workspace", icon: Users, status: "Live", description: "Available to all team members" },
              ].map((ch) => {
                const Icon = ch.icon;
                return (
                  <div key={ch.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#1A56DB]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#101828]">{ch.name}</p>
                        <p className="text-xs text-[#667085]">{ch.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-[#12B76A]/10 text-[#12B76A]">{ch.status}</Badge>
                      <Button variant="outline" size="sm">Configure</Button>
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Embed Code */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Embed Code</CardTitle>
              <p className="text-xs text-[#667085]">Add this snippet to your website to embed the chat widget</p>
            </CardHeader>
            <CardContent>
              <div className="bg-[#101828] rounded-lg p-4 relative">
                <pre className="text-xs text-[#12B76A] font-mono overflow-x-auto">
{`<script src="https://cdn.twintik.com/widget.js"></script>
<script>
  TwinTik.init({
    agentId: "agent-${id}",
    color: "#1A56DB",
    position: "bottom-right"
  });
</script>`}
                </pre>
                <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-white/60 hover:text-white"
                  onClick={() => toast.success("Copied to clipboard")}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* QR Code */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">QR Code / Share Link</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-6">
                <div className="w-32 h-32 bg-[#F9FAFB] rounded-lg flex items-center justify-center border">
                  <QrCode className="w-16 h-16 text-[#667085]" />
                </div>
                <div className="space-y-3">
                  <div>
                    <Label className="text-xs text-[#667085]">Share URL</Label>
                    <div className="flex items-center gap-2 mt-1">
                      <Input value={`https://chat.twintik.com/agent-${id}`} readOnly className="font-mono text-xs w-80" />
                      <Button variant="outline" size="sm" onClick={() => toast.success("Link copied")}>
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1.5" />Download QR Code</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ═══════════════════════ ANALYTICS TAB ═══════════════════════ */}
      {activeTab === "analytics" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Agent Analytics</h2>
              <p className="text-sm text-[#667085]">Performance metrics and insights</p>
            </div>
            <div className="flex items-center gap-2">
              {["7d", "30d", "90d", "Custom"].map(r => (
                <Button key={r} variant={analyticsRange === r ? "default" : "outline"} size="sm" className="text-xs h-7"
                  onClick={() => setAnalyticsRange(r)}>
                  {r}
                </Button>
              ))}
              <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1.5" />Export</Button>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
            {metrics.map((m) => (
              <Card key={m.label} className="shadow-sm">
                <CardContent className="p-4">
                  <p className="text-[10px] text-[#667085] uppercase tracking-wide mb-1">{m.label}</p>
                  <p className="text-lg font-bold text-[#101828]">{m.value}</p>
                  <p className="text-[11px] text-[#12B76A]">{m.change}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-2 gap-6">
            <Card className="shadow-sm">
              <CardHeader><CardTitle>Conversations Over Time</CardTitle></CardHeader>
              <CardContent>
                <div className="h-48 flex items-end gap-1">
                  {Array.from({ length: 30 }, (_, i) => (
                    <div key={i} className="flex-1 bg-[#1A56DB]/20 hover:bg-[#1A56DB]/40 rounded-t transition-colors" style={{ height: `${Math.random() * 80 + 20}%` }} />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader><CardTitle>Resolution Rate</CardTitle></CardHeader>
              <CardContent>
                <div className="h-48 flex items-end gap-1">
                  {Array.from({ length: 30 }, (_, i) => (
                    <div key={i} className="flex-1 bg-[#12B76A]/20 hover:bg-[#12B76A]/40 rounded-t transition-colors" style={{ height: `${Math.random() * 30 + 70}%` }} />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <Card className="shadow-sm">
              <CardHeader><CardTitle>Top Topics</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {["Billing & Pricing", "Product Features", "Technical Support", "Account Setup", "Integration Help"].map((t, i) => (
                    <div key={t} className="flex items-center justify-between">
                      <span className="text-sm text-[#667085]">{t}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                          <div className="h-full bg-[#1A56DB] rounded-full" style={{ width: `${90 - i * 15}%` }} />
                        </div>
                        <span className="text-xs font-medium text-[#101828] w-8 text-right">{90 - i * 15}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader><CardTitle>Satisfaction Distribution</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[5, 4, 3, 2, 1].map(r => (
                    <div key={r} className="flex items-center gap-3">
                      <div className="flex items-center gap-0.5 w-16">
                        {Array.from({ length: r }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                      <div className="flex-1 h-2 bg-[#E5E7EB] rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${r === 5 ? 55 : r === 4 ? 30 : r === 3 ? 10 : r === 2 ? 3 : 2}%` }} />
                      </div>
                      <span className="text-xs text-[#667085] w-8 text-right">{r === 5 ? '55%' : r === 4 ? '30%' : r === 3 ? '10%' : r === 2 ? '3%' : '2%'}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm">
              <CardHeader><CardTitle>Tool Usage</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {connectedTools.filter(t => t.enabled).map(t => (
                    <div key={t.id} className="flex items-center justify-between">
                      <span className="text-sm text-[#667085]">{t.name}</span>
                      <span className="text-xs font-medium text-[#101828]">{t.calls} calls</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* ═══════════════════════ CONVERSATIONS TAB ═══════════════════════ */}
      {activeTab === "conversations" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Conversations</h2>
              <p className="text-sm text-[#667085]">{recentConversations.length} conversations in the last 7 days</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
                <Input placeholder="Search conversations..." className="pl-9 h-9 w-64" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-32 h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1.5" />Export</Button>
            </div>
          </div>

          <Card className="shadow-sm">
            <CardContent className="p-0">
              <div className="divide-y divide-[#E5E7EB]">
                {recentConversations.map((conv) => (
                  <div key={conv.id} className="flex items-center justify-between p-4 hover:bg-[#F9FAFB] transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center text-sm font-medium text-[#1A56DB]">
                        {conv.user.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-[#101828]">{conv.user}</p>
                          <span className="text-[10px] text-[#667085]">{conv.email}</span>
                        </div>
                        <p className="text-xs text-[#667085]">{conv.topic} · {conv.messages} messages</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-xs text-[#667085]">{conv.timestamp}</p>
                        {conv.rating > 0 && (
                          <div className="flex items-center justify-end gap-0.5 mt-0.5">
                            {Array.from({ length: conv.rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                            ))}
                          </div>
                        )}
                      </div>
                      <Badge className={conv.resolved ? "bg-[#12B76A]/10 text-[#12B76A]" : "bg-[#F79009]/10 text-[#F79009]"}>
                        {conv.resolved ? "Resolved" : "Open"}
                      </Badge>
                      <ChevronRight className="w-4 h-4 text-[#667085]" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ═══════════════════════ SETTINGS TAB ═══════════════════════ */}
      {activeTab === "settings" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#101828]">Agent Settings</h2>
            <p className="text-sm text-[#667085]">Configure your agent's core settings and behavior</p>
          </div>

          {/* Basic Settings */}
          <Card className="shadow-sm">
            <CardHeader><CardTitle className="text-base">Basic Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Agent Name</Label>
                  <Input defaultValue={mockAgent.name} />
                </div>
                <div className="space-y-2">
                  <Label>Agent Type</Label>
                  <Select defaultValue="conversational">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="conversational">Conversational</SelectItem>
                      <SelectItem value="task">Task-Oriented</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea defaultValue={mockAgent.description} rows={2} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Visibility</Label>
                  <Select defaultValue="public">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="internal">Internal</SelectItem>
                      <SelectItem value="public">Public</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Persona / Tone</Label>
                  <Select defaultValue="Professional">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Professional">Professional</SelectItem>
                      <SelectItem value="Friendly">Friendly</SelectItem>
                      <SelectItem value="Casual">Casual</SelectItem>
                      <SelectItem value="Formal">Formal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Model Settings */}
          <Card className="shadow-sm">
            <CardHeader><CardTitle className="text-base">Model Configuration</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Provider</Label>
                  <Select defaultValue="openai">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="openai">OpenAI</SelectItem>
                      <SelectItem value="anthropic">Anthropic</SelectItem>
                      <SelectItem value="google">Google</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Model</Label>
                  <Select defaultValue="GPT-4o">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="GPT-4o">GPT-4o</SelectItem>
                      <SelectItem value="GPT-4o-mini">GPT-4o Mini</SelectItem>
                      <SelectItem value="Claude 3.5">Claude 3.5 Sonnet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Temperature</Label>
                  <span className="text-sm font-mono text-[#101828]">0.7</span>
                </div>
                <Slider defaultValue={[0.7]} min={0} max={2} step={0.1} />
              </div>
              <div className="space-y-2">
                <Label>Max Tokens</Label>
                <Input type="number" defaultValue={4096} />
              </div>
            </CardContent>
          </Card>

          {/* Prompts */}
          <Card className="shadow-sm">
            <CardHeader><CardTitle className="text-base">Prompts & Messages</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>System Prompt</Label>
                <Textarea defaultValue={mockAgent.systemPrompt} rows={5} className="font-mono text-xs" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Greeting Message</Label>
                  <Input defaultValue={mockAgent.greetingMessage} />
                </div>
                <div className="space-y-2">
                  <Label>Fallback Message</Label>
                  <Input defaultValue={mockAgent.fallbackMessage} />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                <div>
                  <Label className="font-medium">Enable Lead Capture</Label>
                  <p className="text-xs text-[#667085] mt-0.5">Automatically qualify and capture leads</p>
                </div>
                <Switch defaultChecked={mockAgent.leadQualification} />
              </div>
            </CardContent>
          </Card>

          {/* Version History */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Version History</CardTitle>
                <Badge variant="outline">Current: v{mockAgent.version}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {versionHistory.map((v) => (
                  <div key={v.version} className="flex items-center justify-between p-3 rounded-lg hover:bg-[#F9FAFB]">
                    <div className="flex items-center gap-3">
                      <Badge variant="outline" className="text-xs">v{v.version}</Badge>
                      <div>
                        <p className="text-sm text-[#101828]">{v.changes}</p>
                        <p className="text-xs text-[#667085]">{v.date} · {v.author}</p>
                      </div>
                    </div>
                    {v.version !== mockAgent.version && (
                      <Button variant="ghost" size="sm" className="text-xs">Rollback</Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="shadow-sm border-[#F04438]/20">
            <CardHeader>
              <CardTitle className="text-base text-[#F04438]">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
                <div>
                  <p className="text-sm font-medium text-[#101828]">Pause Agent</p>
                  <p className="text-xs text-[#667085]">Temporarily disable the agent. Can be resumed anytime.</p>
                </div>
                <Button variant="outline" onClick={() => { setIsPaused(!isPaused); toast(isPaused ? "Agent resumed" : "Agent paused"); }}>
                  {isPaused ? "Resume" : "Pause"}
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-[#E5E7EB] rounded-lg">
                <div>
                  <p className="text-sm font-medium text-[#101828]">Archive Agent</p>
                  <p className="text-xs text-[#667085]">Remove from active agents list. Data is preserved.</p>
                </div>
                <Button variant="outline" className="text-[#F79009] border-[#F79009]" onClick={() => setIsArchiveDialogOpen(true)}>
                  Archive
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 border border-[#F04438]/20 rounded-lg bg-[#F04438]/5">
                <div>
                  <p className="text-sm font-medium text-[#F04438]">Delete Agent</p>
                  <p className="text-xs text-[#667085]">Permanently delete this agent and all its data.</p>
                </div>
                <Button className="bg-[#F04438] hover:bg-[#D92D20]" onClick={() => setIsDeleteDialogOpen(true)}>
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
            <Button variant="outline">Cancel</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Settings saved")}>
              <Save className="w-4 h-4 mr-1.5" />
              Save Changes
            </Button>
          </div>
        </div>
      )}

      {/* ═══════════ Dialogs ═══════════ */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Agent</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete <strong>{mockAgent.name}</strong>? This will permanently remove the agent, all conversations, and configuration data. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
            <Button className="bg-[#F04438] hover:bg-[#D92D20]" onClick={handleDelete}>Delete Agent</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Archive Agent</DialogTitle>
            <DialogDescription>
              Archiving <strong>{mockAgent.name}</strong> will remove it from the active agents list. All configuration and data will be preserved and can be restored later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsArchiveDialogOpen(false)}>Cancel</Button>
            <Button className="bg-[#F79009] hover:bg-[#DC6803]" onClick={() => { toast.success("Agent archived"); setIsArchiveDialogOpen(false); }}>
              Archive Agent
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

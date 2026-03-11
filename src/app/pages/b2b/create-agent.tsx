import { useState } from "react";
import { useNavigate, Link } from "react-router";
import {
  ArrowLeft, Check, Brain, Settings as SettingsIcon, Link2, Wrench, TestTube,
  Rocket, Bot, Users, Target, ShoppingCart, BookOpen, Calendar, Sparkles,
  ChevronRight, Upload, Globe, HelpCircle, FileText, Plus, X, Search,
  Database, Plug, RefreshCw, CheckCircle2, AlertCircle, MessageSquare,
  Monitor, Smartphone, QrCode, CreditCard, Save, Eye, Loader2, Zap,
  Thermometer, Hash, Key, Radio, Server, Shield, ExternalLink, Play,
  AlertTriangle, Info, Copy, Code
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { Badge } from "../../components/ui/badge";
import { Slider } from "../../components/ui/slider";
import { Checkbox } from "../../components/ui/checkbox";
import { Progress } from "../../components/ui/progress";
import { Separator } from "../../components/ui/separator";
import { toast } from "sonner";

// ─── Step Definitions ───────────────────────────────────────────────────────

const steps = [
  { number: 1, label: "Template", icon: Sparkles },
  { number: 2, label: "Basic Setup", icon: Brain },
  { number: 3, label: "Model", icon: Zap },
  { number: 4, label: "Knowledge", icon: BookOpen },
  { number: 5, label: "Tools", icon: Wrench },
  { number: 6, label: "MCP", icon: Server },
  { number: 7, label: "Integrations", icon: Plug },
  { number: 8, label: "Preview", icon: Eye },
  { number: 9, label: "Deploy", icon: Rocket },
];

// ─── Template Data ──────────────────────────────────────────────────────────

const agentTemplates = [
  {
    id: "sales-assistant",
    name: "Sales Assistant",
    description: "Engages prospects, answers product questions, and guides them through the buying journey.",
    icon: ShoppingCart,
    color: "#7F56D9",
    popular: true,
    defaults: { agentType: "conversational", persona: "Friendly", model: "gpt-4o", provider: "openai", systemPrompt: "You are a helpful sales assistant. Engage prospects warmly, answer product questions, highlight key benefits, and guide them toward making a purchase decision." },
  },
  {
    id: "customer-support",
    name: "Customer Support Agent",
    description: "Resolves customer issues, answers FAQs, and escalates complex cases to human agents.",
    icon: Users,
    color: "#2E90FA",
    popular: true,
    defaults: { agentType: "conversational", persona: "Professional", model: "gpt-4o", provider: "openai", systemPrompt: "You are a customer support agent. Help users resolve their issues efficiently, provide accurate information from the knowledge base, and escalate to a human agent when needed." },
  },
  {
    id: "lead-qualifier",
    name: "Lead Qualification Agent",
    description: "Qualifies leads by asking targeted questions and scoring them based on criteria.",
    icon: Target,
    color: "#12B76A",
    popular: true,
    defaults: { agentType: "task", persona: "Professional", model: "gpt-4o-mini", provider: "openai", systemPrompt: "You are a lead qualification agent. Ask prospects targeted questions about their needs, budget, timeline, and authority. Score leads based on BANT criteria and capture their information." },
  },
  {
    id: "product-advisor",
    name: "Product Advisor",
    description: "Recommends products based on customer needs, preferences, and browsing behavior.",
    icon: Sparkles,
    color: "#F79009",
    popular: false,
    defaults: { agentType: "conversational", persona: "Friendly", model: "gpt-4o", provider: "openai", systemPrompt: "You are a product advisor. Help customers find the right products based on their needs, preferences, and budget. Provide detailed comparisons and personalized recommendations." },
  },
  {
    id: "knowledge-assistant",
    name: "Internal Knowledge Assistant",
    description: "Helps employees find information from internal docs, policies, and knowledge bases.",
    icon: BookOpen,
    color: "#1A56DB",
    popular: false,
    defaults: { agentType: "conversational", persona: "Professional", model: "gpt-4o-mini", provider: "openai", systemPrompt: "You are an internal knowledge assistant. Help employees find accurate information from company documentation, policies, and knowledge bases. Always cite your sources." },
  },
  {
    id: "event-concierge",
    name: "Event / Concierge Agent",
    description: "Assists with event information, scheduling, check-ins, and attendee support.",
    icon: Calendar,
    color: "#F04438",
    popular: false,
    defaults: { agentType: "hybrid", persona: "Friendly", model: "gpt-4o-mini", provider: "openai", systemPrompt: "You are an event concierge agent. Help attendees with event schedules, venue information, speaker details, and check-in assistance. Be welcoming and proactive." },
  },
  {
    id: "custom",
    name: "Custom Agent",
    description: "Start from scratch and configure every aspect of your agent manually.",
    icon: Bot,
    color: "#667085",
    popular: false,
    defaults: { agentType: "conversational", persona: "Professional", model: "gpt-4o", provider: "openai", systemPrompt: "" },
  },
];

// ─── Tool Data ──────────────────────────────────────────────────────────────

const availableTools = [
  { id: "crm-lookup", name: "CRM Lookup", description: "Look up contacts and deals in CRM", category: "CRM", icon: "🔍" },
  { id: "lead-create", name: "Lead Creation", description: "Create new leads from conversations", category: "CRM", icon: "➕" },
  { id: "calendar-book", name: "Booking / Scheduling", description: "Book meetings and schedule appointments", category: "Scheduling", icon: "📅" },
  { id: "order-status", name: "Order Status Lookup", description: "Check order and shipping status", category: "Commerce", icon: "📦" },
  { id: "send-email", name: "Send Email", description: "Send transactional or follow-up emails", category: "Communication", icon: "📧" },
  { id: "http-request", name: "HTTP Request", description: "Make custom HTTP API calls", category: "Developer", icon: "🌐" },
  { id: "knowledge-search", name: "Knowledge Search", description: "Search the connected knowledge base", category: "Knowledge", icon: "📚" },
  { id: "ticket-create", name: "Ticket Creation", description: "Create support tickets in helpdesk", category: "Support", icon: "🎫" },
  { id: "product-search", name: "Product Search", description: "Search product catalog", category: "Commerce", icon: "🛒" },
  { id: "invoice-gen", name: "Invoice Generator", description: "Generate and send invoices", category: "Finance", icon: "💰" },
];

// ─── MCP Server Data ────────────────────────────────────────────────────────

const existingMCPServers = [
  { id: "mcp-1", name: "Internal Tools Server", url: "https://mcp.company.com/sse", status: "connected", tools: 6 },
  { id: "mcp-2", name: "Analytics Engine", url: "https://analytics-mcp.company.com/sse", status: "connected", tools: 3 },
  { id: "mcp-3", name: "Document Server", url: "https://docs-mcp.company.com/sse", status: "error", tools: 0 },
];

// ─── Integration Data ───────────────────────────────────────────────────────

const enterpriseIntegrations = [
  { id: "google-workspace", name: "Google Workspace", description: "Drive, Gmail, Calendar, Sheets", icon: "🔵", category: "Productivity", connected: true },
  { id: "slack", name: "Slack", description: "Messaging, notifications, and channels", icon: "💼", category: "Communication", connected: false },
  { id: "salesforce", name: "Salesforce", description: "Enterprise CRM and sales platform", icon: "☁️", category: "CRM", connected: false },
  { id: "hubspot", name: "HubSpot", description: "Marketing, sales, and service CRM", icon: "🟠", category: "CRM", connected: true },
  { id: "whatsapp", name: "WhatsApp Business", description: "Customer messaging channel", icon: "💬", category: "Communication", connected: true },
  { id: "email-smtp", name: "Email (SMTP)", description: "Custom email sending", icon: "📧", category: "Communication", connected: false },
  { id: "google-calendar", name: "Google Calendar", description: "Calendar and scheduling", icon: "📅", category: "Scheduling", connected: false },
  { id: "jira", name: "Jira", description: "Issue tracking and project management", icon: "🔷", category: "Productivity", connected: false },
  { id: "notion", name: "Notion", description: "Docs, wikis, and databases", icon: "📝", category: "Productivity", connected: false },
  { id: "zoho-crm", name: "Zoho CRM", description: "CRM for lead and contact management", icon: "🔴", category: "CRM", connected: false },
  { id: "shopify", name: "Shopify", description: "E-commerce platform", icon: "🛍️", category: "Commerce", connected: false },
  { id: "stripe", name: "Stripe", description: "Payment processing", icon: "💳", category: "Finance", connected: false },
];

// ─── KB Data ────────────────────────────────────────────────────────────────

const existingKBs = [
  { id: "kb-1", name: "Product Documentation", docs: 47, status: "Ready" },
  { id: "kb-2", name: "HR Policies", docs: 23, status: "Ready" },
  { id: "kb-3", name: "Sales Playbook", docs: 15, status: "Indexing" },
  { id: "kb-4", name: "Customer FAQs", docs: 89, status: "Ready" },
];

// ─── Form State Type ────────────────────────────────────────────────────────

interface AgentFormData {
  template: string;
  name: string;
  description: string;
  agentType: string;
  visibility: string;
  persona: string;
  systemPrompt: string;
  greetingMessage: string;
  fallbackMessage: string;
  enableLeadCapture: boolean;
  provider: string;
  model: string;
  temperature: number;
  maxTokens: number;
  byokEnabled: boolean;
  apiKey: string;
  responseMode: string;
  selectedKBs: string[];
  uploadedDocs: { name: string; size: string }[];
  kbUrls: string[];
  faqs: { question: string; answer: string }[];
  selectedTools: string[];
  selectedMCPServers: string[];
  newMCPServer: { name: string; url: string; auth: string };
  selectedIntegrations: string[];
  deployChannels: string[];
  widgetColor: string;
  widgetPosition: string;
}

const initialFormData: AgentFormData = {
  template: "",
  name: "",
  description: "",
  agentType: "conversational",
  visibility: "private",
  persona: "Professional",
  systemPrompt: "",
  greetingMessage: "Hi! How can I help you today?",
  fallbackMessage: "I'm not sure about that. Would you like to speak with a human?",
  enableLeadCapture: false,
  provider: "openai",
  model: "gpt-4o",
  temperature: 0.7,
  maxTokens: 4096,
  byokEnabled: false,
  apiKey: "",
  responseMode: "streaming",
  selectedKBs: [],
  uploadedDocs: [],
  kbUrls: [],
  faqs: [],
  selectedTools: [],
  selectedMCPServers: [],
  newMCPServer: { name: "", url: "", auth: "none" },
  selectedIntegrations: [],
  deployChannels: [],
  widgetColor: "#1A56DB",
  widgetPosition: "bottom-right",
};

// ─── Main Component ─────────────────────────────────────────────────────────

export function CreateAgent() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<AgentFormData>(initialFormData);
  const [showNewMCPForm, setShowNewMCPForm] = useState(false);
  const [newUrlInput, setNewUrlInput] = useState("");
  const [newFaqQ, setNewFaqQ] = useState("");
  const [newFaqA, setNewFaqA] = useState("");
  const [testMessages, setTestMessages] = useState<{ role: string; content: string }[]>([]);
  const [testInput, setTestInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const update = (field: keyof AgentFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: keyof AgentFormData, item: string) => {
    const arr = formData[field] as string[];
    update(field, arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item]);
  };

  const handleSelectTemplate = (templateId: string) => {
    const tpl = agentTemplates.find(t => t.id === templateId);
    if (tpl) {
      setFormData(prev => ({
        ...prev,
        template: templateId,
        agentType: tpl.defaults.agentType,
        persona: tpl.defaults.persona,
        model: tpl.defaults.model,
        provider: tpl.defaults.provider,
        systemPrompt: tpl.defaults.systemPrompt,
        name: templateId === "custom" ? "" : tpl.name,
        description: templateId === "custom" ? "" : tpl.description,
      }));
    }
    setCurrentStep(2);
  };

  const handleSaveDraft = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Draft saved successfully");
    }, 800);
  };

  const handleDeploy = () => {
    toast.success("Agent deployed successfully!");
    setTimeout(() => navigate("/b2b/agents/1"), 1200);
  };

  const handleNext = () => {
    if (currentStep < 9) setCurrentStep(currentStep + 1);
  };
  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const sendTestMessage = () => {
    if (!testInput.trim()) return;
    setTestMessages(prev => [
      ...prev,
      { role: "user", content: testInput },
      { role: "assistant", content: `Based on my configuration as "${formData.name || "your agent"}", here's a simulated response. In production, this would use ${formData.model} with the system prompt and connected knowledge base to generate real responses.` },
    ]);
    setTestInput("");
  };

  const completionPercentage = () => {
    let filled = 0;
    let total = 8;
    if (formData.template) filled++;
    if (formData.name) filled++;
    if (formData.systemPrompt) filled++;
    if (formData.model) filled++;
    if (formData.selectedKBs.length > 0 || formData.uploadedDocs.length > 0) filled++;
    if (formData.selectedTools.length > 0) filled++;
    if (formData.selectedMCPServers.length > 0) filled++;
    if (formData.deployChannels.length > 0) filled++;
    return Math.round((filled / total) * 100);
  };

  const getValidationIssues = () => {
    const issues: string[] = [];
    if (!formData.name) issues.push("Agent name is required");
    if (!formData.systemPrompt) issues.push("System prompt is required");
    if (!formData.model) issues.push("Model must be selected");
    if (formData.byokEnabled && !formData.apiKey) issues.push("API key is required when BYOK is enabled");
    if (formData.deployChannels.length === 0) issues.push("At least one deployment channel must be selected");
    return issues;
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Button variant="ghost" size="sm" className="mb-3" onClick={() => navigate("/b2b/agents")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Agents
          </Button>
          <h1 className="text-[28px] font-bold text-[#101828]">Create AI Agent</h1>
          <p className="text-sm text-[#667085] mt-1">Build and configure your AI agent step by step</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleSaveDraft} disabled={isSaving}>
            {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Save Draft
          </Button>
          <div className="text-right">
            <p className="text-xs text-[#667085]">Completion</p>
            <p className="text-sm font-semibold text-[#1A56DB]">{completionPercentage()}%</p>
          </div>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-4 overflow-x-auto">
        <div className="flex items-center min-w-max">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = currentStep > step.number;
            const isCurrent = currentStep === step.number;
            return (
              <div key={step.number} className="flex items-center">
                <button
                  onClick={() => step.number <= currentStep && setCurrentStep(step.number)}
                  className="flex flex-col items-center group"
                  disabled={step.number > currentStep}
                >
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all
                    ${isCompleted ? 'bg-[#12B76A] border-[#12B76A] text-white' :
                      isCurrent ? 'bg-[#1A56DB] border-[#1A56DB] text-white shadow-lg shadow-[#1A56DB]/25' :
                      'bg-white border-[#D0D5DD] text-[#667085]'}
                    ${step.number <= currentStep ? 'cursor-pointer' : 'cursor-default'}
                  `}>
                    {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <span className={`text-[11px] mt-1.5 font-medium whitespace-nowrap ${
                    isCurrent ? 'text-[#1A56DB]' : isCompleted ? 'text-[#12B76A]' : 'text-[#667085]'
                  }`}>
                    {step.label}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-1 mb-5 rounded transition-colors ${
                    currentStep > step.number ? 'bg-[#12B76A]' : 'bg-[#E5E7EB]'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ════════════════════ STEP 1: Template Selection ════════════════════ */}
      {currentStep === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Choose a Template</h2>
            <p className="text-sm text-[#667085] mt-1">
              Start with a pre-configured template or build from scratch. Templates prefill recommended settings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentTemplates.map((tpl) => {
              const Icon = tpl.icon;
              const isSelected = formData.template === tpl.id;
              return (
                <Card
                  key={tpl.id}
                  className={`cursor-pointer transition-all hover:shadow-md relative ${
                    isSelected ? 'ring-2 ring-[#1A56DB] shadow-md' : 'hover:border-[#1A56DB]/30'
                  }`}
                  onClick={() => handleSelectTemplate(tpl.id)}
                >
                  {tpl.popular && (
                    <div className="absolute -top-2 right-3">
                      <Badge className="bg-[#F79009] text-white text-[10px]">Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${tpl.color}15` }}
                      >
                        <Icon className="w-5 h-5" style={{ color: tpl.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-[#101828]">{tpl.name}</h3>
                        <p className="text-xs text-[#667085] mt-1 line-clamp-2">{tpl.description}</p>
                      </div>
                    </div>
                    {tpl.id !== "custom" && (
                      <div className="flex items-center gap-2 text-[10px] text-[#667085]">
                        <Badge variant="outline" className="text-[10px] h-5">{tpl.defaults.model}</Badge>
                        <Badge variant="outline" className="text-[10px] h-5">{tpl.defaults.persona}</Badge>
                      </div>
                    )}
                    {isSelected && (
                      <div className="absolute top-3 right-3">
                        <CheckCircle2 className="w-5 h-5 text-[#1A56DB]" />
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════════════════ STEP 2: Basic Agent Setup ════════════════════ */}
      {currentStep === 2 && (
        <Card className="shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#101828]">Basic Agent Setup</h2>
              <p className="text-sm text-[#667085] mt-1">Define your agent's identity and core behavior</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Agent Name <span className="text-[#F04438]">*</span></Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="e.g., Sales Assistant, Support Bot"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="agentType">Agent Type</Label>
                <Select value={formData.agentType} onValueChange={(v) => update("agentType", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="conversational">Conversational</SelectItem>
                    <SelectItem value="task">Task-Oriented</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-[11px] text-[#667085]">
                  {formData.agentType === "conversational" && "Best for customer-facing chat interactions"}
                  {formData.agentType === "task" && "Best for executing specific tasks and workflows"}
                  {formData.agentType === "hybrid" && "Combines conversational and task execution capabilities"}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe what this agent does and its primary purpose"
                rows={2}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Visibility</Label>
                <Select value={formData.visibility} onValueChange={(v) => update("visibility", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">Private — Only assigned team members</SelectItem>
                    <SelectItem value="internal">Internal — All organization members</SelectItem>
                    <SelectItem value="public">Public — External users via widget</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Persona / Tone</Label>
                <Select value={formData.persona} onValueChange={(v) => update("persona", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Professional">Professional</SelectItem>
                    <SelectItem value="Friendly">Friendly</SelectItem>
                    <SelectItem value="Casual">Casual</SelectItem>
                    <SelectItem value="Formal">Formal</SelectItem>
                    <SelectItem value="Empathetic">Empathetic</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="space-y-2">
              <Label htmlFor="systemPrompt">System Prompt / Instructions <span className="text-[#F04438]">*</span></Label>
              <Textarea
                id="systemPrompt"
                value={formData.systemPrompt}
                onChange={(e) => update("systemPrompt", e.target.value)}
                placeholder="Define the agent's behavior, rules, and personality. E.g.: You are a helpful assistant that..."
                rows={6}
                className="font-mono text-xs"
              />
              <p className="text-[11px] text-[#667085]">
                {formData.systemPrompt.length} characters — This defines how the agent behaves and responds
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="greeting">Greeting Message</Label>
                <Input
                  id="greeting"
                  value={formData.greetingMessage}
                  onChange={(e) => update("greetingMessage", e.target.value)}
                  placeholder="First message shown to users"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fallback">Fallback Message</Label>
                <Input
                  id="fallback"
                  value={formData.fallbackMessage}
                  onChange={(e) => update("fallbackMessage", e.target.value)}
                  placeholder="Message when agent can't answer"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
              <div>
                <Label className="font-medium">Enable Lead Capture</Label>
                <p className="text-xs text-[#667085] mt-1">Automatically qualify and capture lead information from conversations</p>
              </div>
              <Switch
                checked={formData.enableLeadCapture}
                onCheckedChange={(v) => update("enableLeadCapture", v)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* ════════════════════ STEP 3: Model Configuration ══════════════════ */}
      {currentStep === 3 && (
        <Card className="shadow-sm">
          <CardContent className="p-8 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-[#101828]">Model Configuration</h2>
              <p className="text-sm text-[#667085] mt-1">Choose the AI model and fine-tune its behavior</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Provider</Label>
                <Select value={formData.provider} onValueChange={(v) => update("provider", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="openai">OpenAI</SelectItem>
                    <SelectItem value="anthropic">Anthropic</SelectItem>
                    <SelectItem value="google">Google</SelectItem>
                    <SelectItem value="custom">Custom / Self-hosted</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Model</Label>
                <Select value={formData.model} onValueChange={(v) => update("model", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {formData.provider === "openai" && (
                      <>
                        <SelectItem value="gpt-4o">GPT-4o (Recommended)</SelectItem>
                        <SelectItem value="gpt-4o-mini">GPT-4o Mini (Cost-efficient)</SelectItem>
                        <SelectItem value="gpt-4-turbo">GPT-4 Turbo</SelectItem>
                        <SelectItem value="o1">o1 (Advanced reasoning)</SelectItem>
                      </>
                    )}
                    {formData.provider === "anthropic" && (
                      <>
                        <SelectItem value="claude-3.5-sonnet">Claude 3.5 Sonnet (Recommended)</SelectItem>
                        <SelectItem value="claude-3-haiku">Claude 3 Haiku (Fast)</SelectItem>
                        <SelectItem value="claude-3-opus">Claude 3 Opus (Powerful)</SelectItem>
                      </>
                    )}
                    {formData.provider === "google" && (
                      <>
                        <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                        <SelectItem value="gemini-flash">Gemini Flash (Fast)</SelectItem>
                      </>
                    )}
                    {formData.provider === "custom" && (
                      <SelectItem value="custom-model">Custom Model</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-[#667085]" />
                    Temperature
                  </Label>
                  <span className="text-sm font-mono font-medium text-[#101828]">{formData.temperature}</span>
                </div>
                <Slider
                  value={[formData.temperature]}
                  onValueChange={([v]) => update("temperature", v)}
                  min={0}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
                <div className="flex justify-between text-[10px] text-[#667085]">
                  <span>Precise (0)</span>
                  <span>Balanced (0.7)</span>
                  <span>Creative (2)</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Hash className="w-4 h-4 text-[#667085]" />
                  Max Tokens
                </Label>
                <Input
                  type="number"
                  value={formData.maxTokens}
                  onChange={(e) => update("maxTokens", parseInt(e.target.value) || 0)}
                  min={256}
                  max={128000}
                />
                <p className="text-[11px] text-[#667085]">Maximum response length. Higher values allow longer responses but cost more.</p>
              </div>

              <div className="space-y-2">
                <Label>Response Mode</Label>
                <Select value={formData.responseMode} onValueChange={(v) => update("responseMode", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="streaming">Streaming — Token by token (recommended)</SelectItem>
                    <SelectItem value="complete">Complete — Full response at once</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            <div className="p-4 bg-[#F9FAFB] rounded-lg space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-medium flex items-center gap-2">
                    <Key className="w-4 h-4" />
                    Bring Your Own Key (BYOK)
                  </Label>
                  <p className="text-xs text-[#667085] mt-1">Use your own API key for direct billing with the provider</p>
                </div>
                <Switch
                  checked={formData.byokEnabled}
                  onCheckedChange={(v) => update("byokEnabled", v)}
                />
              </div>
              {formData.byokEnabled && (
                <div className="space-y-2">
                  <Label>API Key</Label>
                  <Input
                    type="password"
                    value={formData.apiKey}
                    onChange={(e) => update("apiKey", e.target.value)}
                    placeholder={formData.provider === "openai" ? "sk-..." : "Enter API key"}
                  />
                  <p className="text-[11px] text-[#667085] flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    Your key is encrypted and stored securely. Never shared or logged.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* ════════════════════ STEP 4: Knowledge Base Setup ═════════════════ */}
      {currentStep === 4 && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Knowledge Base</h2>
            <p className="text-sm text-[#667085] mt-1">Select which knowledge bases this agent can search and answer from.</p>
          </div>

          <div className="flex items-start gap-3 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
            <BookOpen className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#1D4ED8]">
              Manage and create knowledge bases in{" "}
              <Link to="/b2b/knowledge-base" className="font-semibold hover:underline">AI Resources → Knowledge Bases</Link>.
              Come back here to attach them to this agent.
            </p>
          </div>

          <Card className="shadow-sm">
            <CardContent className="p-5 space-y-3">
              {existingKBs.length === 0 ? (
                <div className="text-center py-8 text-[#9CA3AF]">
                  <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No knowledge bases configured yet.</p>
                  <Link to="/b2b/knowledge-base">
                    <Button variant="outline" size="sm" className="mt-3">Create a knowledge base</Button>
                  </Link>
                </div>
              ) : (
                existingKBs.map((kb) => (
                  <div
                    key={kb.id}
                    className={`flex items-center justify-between p-4 rounded-lg border transition-colors cursor-pointer ${
                      formData.selectedKBs.includes(kb.id)
                        ? "border-[#1A56DB] bg-[#1A56DB]/5"
                        : "border-[#E5E7EB] hover:border-[#1A56DB]/30"
                    }`}
                    onClick={() => toggleArrayItem("selectedKBs", kb.id)}
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox checked={formData.selectedKBs.includes(kb.id)} />
                      <div>
                        <p className="text-sm font-medium text-[#101828]">{kb.name}</p>
                        <p className="text-xs text-[#667085]">{kb.docs} documents</p>
                      </div>
                    </div>
                    <Badge className={
                      kb.status === "Ready"    ? "bg-[#12B76A]/10 text-[#12B76A]" :
                      kb.status === "Indexing" ? "bg-[#F79009]/10 text-[#F79009]" :
                                                 "bg-[#F04438]/10 text-[#F04438]"
                    }>{kb.status}</Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {formData.selectedKBs.length > 0 && (
            <p className="text-sm text-[#1A56DB] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <strong>{formData.selectedKBs.length}</strong> knowledge base{formData.selectedKBs.length > 1 ? "s" : ""} selected
            </p>
          )}
        </div>
      )}

      {/* ════════════════════ STEP 5: Tool Connection ══════════════════════ */}
      {currentStep === 5 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Tool Connection</h2>
            <p className="text-sm text-[#667085] mt-1">Select which tools this agent can use. Connect and configure tools in Configuration first, then choose them here.</p>
          </div>

          <div className="flex items-start gap-3 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
            <Wrench className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#1D4ED8]">
              Enable tools in{" "}
              <Link to="/b2b/tools" className="font-semibold hover:underline">AI Resources → Tools</Link>
              {" "}first, then select them here. Tools come from your connected integrations.
            </p>
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#1A56DB]/5 border border-[#1A56DB]/20 rounded-lg">
            <Info className="w-5 h-5 text-[#1A56DB] flex-shrink-0" />
            <p className="text-sm text-[#1A56DB]">
              <strong>{formData.selectedTools.length}</strong> tools selected. The agent will decide when to call each tool based on the conversation context.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableTools.map((tool) => {
              const isSelected = formData.selectedTools.includes(tool.id);
              return (
                <Card
                  key={tool.id}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-[#1A56DB] bg-[#1A56DB]/5' : 'hover:border-[#1A56DB]/30'
                  }`}
                  onClick={() => toggleArrayItem("selectedTools", tool.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl">{tool.icon}</div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-[#101828]">{tool.name}</h4>
                          <Checkbox checked={isSelected} />
                        </div>
                        <p className="text-xs text-[#667085] mt-1">{tool.description}</p>
                        <Badge variant="outline" className="text-[10px] mt-2 h-5">{tool.category}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {formData.selectedTools.length > 0 && (
            <Card className="shadow-sm bg-[#F9FAFB]">
              <CardContent className="p-4">
                <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-3">Selected Tools</p>
                <div className="flex flex-wrap gap-2">
                  {formData.selectedTools.map((toolId) => {
                    const tool = availableTools.find(t => t.id === toolId);
                    return tool ? (
                      <Badge key={toolId} className="bg-[#1A56DB]/10 text-[#1A56DB] gap-1.5">
                        {tool.icon} {tool.name}
                        <button onClick={(e) => { e.stopPropagation(); toggleArrayItem("selectedTools", toolId); }}>
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ) : null;
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* ════════════════════ STEP 6: MCP Server Setup ═════════════════════ */}
      {currentStep === 6 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">MCP Server Setup</h2>
            <p className="text-sm text-[#667085] mt-1">Attach MCP (Model Context Protocol) servers so this agent can use their tools. Add servers in Configuration first, then select them here.</p>
          </div>

          <div className="flex items-start gap-3 p-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-lg">
            <Server className="w-4 h-4 text-[#1A56DB] flex-shrink-0 mt-0.5" />
            <p className="text-sm text-[#1D4ED8]">
              Add and manage MCP servers in{" "}
              <Link to="/b2b/mcp" className="font-semibold hover:underline">AI Resources → MCP Servers</Link>
              {" "}first, then select them here. Each server's tools will be available to this agent.
            </p>
          </div>

          <Card className="shadow-sm">
            <CardContent className="p-5 space-y-3">
              {existingMCPServers.length === 0 ? (
                <div className="text-center py-8 text-[#9CA3AF]">
                  <Server className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">No MCP servers configured yet.</p>
                  <Link to="/b2b/mcp">
                    <Button variant="outline" size="sm" className="mt-3">Add an MCP server</Button>
                  </Link>
                </div>
              ) : (
                existingMCPServers.map((server) => {
                  const isSelected = formData.selectedMCPServers.includes(server.id);
                  return (
                    <div
                      key={server.id}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-colors cursor-pointer ${
                        isSelected            ? "border-[#1A56DB] bg-[#1A56DB]/5" :
                        server.status === "error" ? "border-[#F04438]/30 bg-[#F04438]/5 opacity-60 pointer-events-none" :
                                               "border-[#E5E7EB] hover:border-[#1A56DB]/30"
                      }`}
                      onClick={() => server.status !== "error" && toggleArrayItem("selectedMCPServers", server.id)}
                    >
                      <div className="flex items-center gap-3">
                        <Checkbox checked={isSelected} disabled={server.status === "error"} />
                        <div className="w-9 h-9 rounded-lg bg-[#EFF6FF] flex items-center justify-center">
                          <Server className="w-4 h-4 text-[#1A56DB]" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#101828]">{server.name}</p>
                          <p className="text-xs text-[#9CA3AF] font-mono">{server.url}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {server.tools > 0 && (
                          <span className="text-xs text-[#1A56DB]">{server.tools} tools</span>
                        )}
                        <Badge className={
                          server.status === "connected" ? "bg-[#12B76A]/10 text-[#12B76A]" : "bg-[#F04438]/10 text-[#F04438]"
                        }>
                          {server.status === "connected" ? "Connected" : "Error"}
                        </Badge>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          {formData.selectedMCPServers.length > 0 && (
            <p className="text-sm text-[#1A56DB] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <strong>{formData.selectedMCPServers.length}</strong> server{formData.selectedMCPServers.length > 1 ? "s" : ""} selected
            </p>
          )}
        </div>
      )}

      {/* ════════════════════ STEP 7: Integrations ═════════════════════════ */}
      {currentStep === 7 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Enterprise Integrations</h2>
            <p className="text-sm text-[#667085] mt-1">Connect third-party services to extend your agent's reach and capabilities</p>
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#12B76A]/5 border border-[#12B76A]/20 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-[#12B76A] flex-shrink-0" />
            <p className="text-sm text-[#12B76A]">
              <strong>{formData.selectedIntegrations.length}</strong> integrations selected.
              {enterpriseIntegrations.filter(i => i.connected).length} already authorized in your workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {enterpriseIntegrations.map((integration) => {
              const isSelected = formData.selectedIntegrations.includes(integration.id);
              return (
                <Card
                  key={integration.id}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-2 ring-[#1A56DB]' : 'hover:border-[#1A56DB]/30'
                  }`}
                  onClick={() => toggleArrayItem("selectedIntegrations", integration.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{integration.icon}</div>
                        <div>
                          <h4 className="text-sm font-semibold text-[#101828]">{integration.name}</h4>
                          <p className="text-[11px] text-[#667085]">{integration.description}</p>
                        </div>
                      </div>
                      <Checkbox checked={isSelected} />
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-[10px] h-5">{integration.category}</Badge>
                      {integration.connected ? (
                        <Badge className="bg-[#12B76A]/10 text-[#12B76A] text-[10px]">
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                          Authorized
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px]">
                          Needs Setup
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* ════════════════════ STEP 8: Preview & Testing ════════════════════ */}
      {currentStep === 8 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Preview & Testing</h2>
            <p className="text-sm text-[#667085] mt-1">Review your agent's configuration and test it before deployment</p>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Left: Configuration Summary */}
            <div className="col-span-2 space-y-4">
              {/* Completion */}
              <Card className="shadow-sm">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-[#101828]">Configuration Completeness</h3>
                    <span className="text-sm font-bold text-[#1A56DB]">{completionPercentage()}%</span>
                  </div>
                  <Progress value={completionPercentage()} className="h-2" />
                </CardContent>
              </Card>

              {/* Validation */}
              {getValidationIssues().length > 0 && (
                <Card className="shadow-sm border-[#F79009]/30">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-[#F79009]" />
                      <h3 className="text-sm font-semibold text-[#F79009]">Missing Required Fields</h3>
                    </div>
                    <ul className="space-y-2">
                      {getValidationIssues().map((issue, i) => (
                        <li key={i} className="text-sm text-[#667085] flex items-center gap-2">
                          <AlertCircle className="w-3.5 h-3.5 text-[#F79009] flex-shrink-0" />
                          {issue}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}

              {/* Agent Summary */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">Agent Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <SummaryRow label="Name" value={formData.name || "—"} />
                    <SummaryRow label="Template" value={agentTemplates.find(t => t.id === formData.template)?.name || "—"} />
                    <SummaryRow label="Type" value={formData.agentType} />
                    <SummaryRow label="Visibility" value={formData.visibility} />
                    <SummaryRow label="Persona" value={formData.persona} />
                    <SummaryRow label="Lead Capture" value={formData.enableLeadCapture ? "Enabled" : "Disabled"} />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <SummaryRow label="Provider" value={formData.provider} />
                    <SummaryRow label="Model" value={formData.model} />
                    <SummaryRow label="Temperature" value={String(formData.temperature)} />
                    <SummaryRow label="Max Tokens" value={String(formData.maxTokens)} />
                    <SummaryRow label="Response Mode" value={formData.responseMode} />
                    <SummaryRow label="BYOK" value={formData.byokEnabled ? "Enabled" : "Platform Key"} />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <SummaryRow label="Knowledge Bases" value={`${formData.selectedKBs.length} selected`} />
                    <SummaryRow label="Uploaded Docs" value={`${formData.uploadedDocs.length} files`} />
                    <SummaryRow label="URLs" value={`${formData.kbUrls.length} URLs`} />
                    <SummaryRow label="FAQ Pairs" value={`${formData.faqs.length} pairs`} />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-2 gap-4">
                    <SummaryRow label="Tools" value={`${formData.selectedTools.length} tools`} />
                    <SummaryRow label="MCP Servers" value={`${formData.selectedMCPServers.length} servers`} />
                    <SummaryRow label="Integrations" value={`${formData.selectedIntegrations.length} connected`} />
                  </div>
                </CardContent>
              </Card>

              {/* Connected items detail */}
              {formData.selectedTools.length > 0 && (
                <Card className="shadow-sm">
                  <CardHeader><CardTitle className="text-base">Connected Tools</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {formData.selectedTools.map(id => {
                        const tool = availableTools.find(t => t.id === id);
                        return tool ? <Badge key={id} variant="outline">{tool.icon} {tool.name}</Badge> : null;
                      })}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right: Test Chat */}
            <div className="space-y-4">
              <Card className="shadow-sm h-fit">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">Test Chat</CardTitle>
                    <Button variant="ghost" size="sm" onClick={() => setTestMessages([])}>Clear</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border border-[#E5E7EB] rounded-lg p-3 h-80 overflow-y-auto mb-3 bg-[#F9FAFB]">
                    {testMessages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <Bot className="w-8 h-8 text-[#667085] mb-2" />
                        <p className="text-xs text-[#667085]">Send a message to test your agent</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {testMessages.map((msg, i) => (
                          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                            <div className={`max-w-[85%] rounded-lg p-2.5 ${
                              msg.role === "user" ? "bg-[#1A56DB] text-white" : "bg-white border border-[#E5E7EB] text-[#101828]"
                            }`}>
                              <p className="text-xs">{msg.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={testInput}
                      onChange={(e) => setTestInput(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && sendTestMessage()}
                      className="text-xs h-8"
                    />
                    <Button size="sm" className="h-8 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={sendTestMessage}>
                      Send
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {formData.systemPrompt && (
                <Card className="shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs text-[#667085]">System Prompt Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-[#101828] font-mono line-clamp-6">{formData.systemPrompt}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════ STEP 9: Deployment ═══════════════════════════ */}
      {currentStep === 9 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-[#101828]">Deploy Agent</h2>
            <p className="text-sm text-[#667085] mt-1">Choose how and where to make your agent available</p>
          </div>

          {/* Deployment Channels */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Deployment Channels</CardTitle>
              <p className="text-xs text-[#667085]">Select one or more channels to deploy your agent</p>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: "web-widget", icon: Monitor, name: "Web Widget", description: "Embed a chat widget on your website. Visitors can interact with the agent directly." },
                { id: "internal", icon: Users, name: "Internal Workspace", description: "Available to your organization's team members inside the TwinTik workspace." },
                { id: "employee-tool", icon: Bot, name: "Employee Tool", description: "Accessible to employees for internal tasks like HR, IT support, or knowledge lookup." },
                { id: "embedded", icon: Code, name: "Embedded Bot", description: "Embed the agent in your app or product via iframe or SDK." },
                { id: "whatsapp", icon: MessageSquare, name: "WhatsApp", description: "Deploy the agent on WhatsApp Business for customer messaging." },
                { id: "qr-card", icon: QrCode, name: "QR / NFC Card", description: "Link the agent to a QR code or NFC card for tap-to-chat experiences." },
              ].map((channel) => {
                const Icon = channel.icon;
                const isSelected = formData.deployChannels.includes(channel.id);
                return (
                  <div
                    key={channel.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition-colors cursor-pointer ${
                      isSelected ? 'border-[#1A56DB] bg-[#1A56DB]/5' : 'border-[#E5E7EB] hover:border-[#1A56DB]/30'
                    }`}
                    onClick={() => toggleArrayItem("deployChannels", channel.id)}
                  >
                    <Checkbox checked={isSelected} />
                    <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#1A56DB]" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#101828]">{channel.name}</h4>
                      <p className="text-xs text-[#667085]">{channel.description}</p>
                    </div>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-[#1A56DB]" />}
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Widget Customization */}
          {formData.deployChannels.includes("web-widget") && (
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-base">Widget Customization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Primary Color</Label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={formData.widgetColor}
                        onChange={(e) => update("widgetColor", e.target.value)}
                        className="w-10 h-10 rounded border border-[#D0D5DD] cursor-pointer"
                      />
                      <Input value={formData.widgetColor} onChange={(e) => update("widgetColor", e.target.value)} className="w-32 font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Widget Position</Label>
                    <Select value={formData.widgetPosition} onValueChange={(v) => update("widgetPosition", v)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bottom-right">Bottom Right</SelectItem>
                        <SelectItem value="bottom-left">Bottom Left</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Embed code preview */}
                <div className="space-y-2">
                  <Label>Embed Code</Label>
                  <div className="bg-[#101828] rounded-lg p-4 relative">
                    <pre className="text-xs text-[#12B76A] font-mono overflow-x-auto">
{`<script src="https://cdn.twintik.com/widget.js"></script>
<script>
  TwinTik.init({
    agentId: "${formData.name ? formData.name.toLowerCase().replace(/\s+/g, '-') : 'your-agent-id'}",
    color: "${formData.widgetColor}",
    position: "${formData.widgetPosition}"
  });
</script>`}
                    </pre>
                    <Button variant="ghost" size="sm" className="absolute top-2 right-2 text-white/60 hover:text-white" onClick={() => toast.success("Code copied to clipboard")}>
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Final Summary */}
          <Card className="shadow-sm bg-gradient-to-r from-[#1A56DB]/5 to-[#7F56D9]/5 border-[#1A56DB]/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-6 h-6 text-[#1A56DB]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#101828] mb-1">Ready to Deploy</h3>
                  <p className="text-sm text-[#667085] mb-3">
                    Your agent <strong>{formData.name || "Unnamed Agent"}</strong> is configured with{" "}
                    {formData.selectedTools.length} tools, {formData.selectedMCPServers.length} MCP servers,
                    and {formData.selectedIntegrations.length} integrations.
                    It will be deployed to {formData.deployChannels.length} channel(s).
                  </p>
                  {getValidationIssues().length > 0 && (
                    <div className="p-3 bg-[#F79009]/10 rounded-lg mb-3">
                      <p className="text-xs text-[#F79009] font-medium">
                        {getValidationIssues().length} validation issue(s) found. You can still save as draft.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* ════════════════════ Navigation Footer ════════════════════════════ */}
      <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="flex items-center gap-2 text-sm text-[#667085]">
          Step {currentStep} of {steps.length}
        </div>

        <div className="flex items-center gap-3">
          {currentStep === 9 && (
            <Button variant="outline" onClick={handleSaveDraft}>
              <Save className="w-4 h-4 mr-2" />
              Save as Draft
            </Button>
          )}
          {currentStep === 9 ? (
            <Button className="bg-[#12B76A] hover:bg-[#0F9A5A]" onClick={handleDeploy}>
              <Rocket className="w-4 h-4 mr-2" />
              Deploy Agent
            </Button>
          ) : (
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleNext}>
              Continue
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Helper Component ───────────────────────────────────────────────────────

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[11px] text-[#667085] uppercase tracking-wide">{label}</p>
      <p className="text-sm font-medium text-[#101828] capitalize">{value}</p>
    </div>
  );
}

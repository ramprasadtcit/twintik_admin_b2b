import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router";
import {
  ChevronLeft, ChevronRight, Check, Save, Eye, Trash2, Loader2, Bot, User, BookOpen, Wrench,
  Sliders, Palette, Play, UserPlus, Rocket, Upload, Link2, Plus, Plug, Server, Code,
  MessageSquare, CheckCircle2, XCircle, Smartphone, Monitor, LayoutTemplate,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import { Textarea } from "../../../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Switch } from "../../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../components/ui/tabs";
import { Slider } from "../../../components/ui/slider";
import { Checkbox } from "../../../components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../../components/ui/dialog";
import { toast } from "sonner";

// ─── Sticky action bar ────────────────────────────────────────────────────────

function WizardActionBar({
  onSaveDraft,
  onSaveExit,
  onPreview,
  onDiscard,
  autosaveStatus,
}: {
  onSaveDraft: () => void;
  onSaveExit: () => void;
  onPreview: () => void;
  onDiscard: () => void;
  autosaveStatus: "idle" | "saving" | "saved";
}) {
  return (
    <div className="sticky top-0 z-10 -mx-6 px-6 py-3 bg-white/95 backdrop-blur border-b border-[#E5E7EB] flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        {autosaveStatus === "saving" && (
          <span className="flex items-center gap-1.5 text-xs text-[#6B7280]">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving…
          </span>
        )}
        {autosaveStatus === "saved" && (
          <span className="flex items-center gap-1.5 text-xs text-[#059669]">
            <Check className="w-3.5 h-3.5" /> Saved
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" className="rounded-lg" onClick={onSaveDraft}>
          <Save className="w-4 h-4 mr-2" /> Save Draft
        </Button>
        <Button variant="outline" size="sm" className="rounded-lg" onClick={onSaveExit}>
          Save & Exit
        </Button>
        <Button variant="outline" size="sm" className="rounded-lg" onClick={onPreview}>
          <Eye className="w-4 h-4 mr-2" /> Preview
        </Button>
        <Button variant="ghost" size="sm" className="rounded-lg text-[#DC2626] hover:bg-[#FEF2F2]" onClick={onDiscard}>
          <Trash2 className="w-4 h-4 mr-2" /> Discard
        </Button>
      </div>
    </div>
  );
}

// ─── Stepper ───────────────────────────────────────────────────────────────────

const STEPS = [
  { num: 1, label: "Basic Setup", icon: Bot },
  { num: 2, label: "Identity", icon: User },
  { num: 3, label: "Knowledge", icon: BookOpen },
  { num: 4, label: "Tools", icon: Wrench },
  { num: 5, label: "Behavior", icon: Sliders },
  { num: 6, label: "Experience", icon: Palette },
  { num: 7, label: "Test", icon: Play },
  { num: 8, label: "Assign & Deploy", icon: Rocket },
];

// ─── Main wizard ──────────────────────────────────────────────────────────────

export function AgentCreateWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [autosaveStatus, setAutosaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [showDiscardModal, setShowDiscardModal] = useState(false);

  const handleSaveDraft = () => {
    setAutosaveStatus("saving");
    setTimeout(() => {
      setAutosaveStatus("saved");
      toast.success("Draft saved");
    }, 800);
  };

  const handleSaveExit = () => {
    handleSaveDraft();
    setTimeout(() => navigate("/b2b/agents/drafts"), 500);
  };

  const handleDiscard = () => {
    setShowDiscardModal(false);
    navigate("/b2b/agents");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center gap-4">
        <Link to="/b2b/agents/create">
          <Button variant="ghost" size="sm" className="text-[#6B7280]">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </Button>
        </Link>
      </div>

      <WizardActionBar
        onSaveDraft={handleSaveDraft}
        onSaveExit={handleSaveExit}
        onPreview={() => toast("Preview opening…")}
        onDiscard={() => setShowDiscardModal(true)}
        autosaveStatus={autosaveStatus}
      />

      {/* Stepper — horizontal, scrollable on small */}
      <div className="flex gap-1 overflow-x-auto pb-2">
        {STEPS.map((s, i) => {
          const isActive = step === s.num;
          const isPast = step > s.num;
          const Icon = s.icon;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all flex-shrink-0 text-left ${
                isActive ? "border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]" : isPast ? "border-[#10B981] bg-[#ECFDF5] text-[#059669]" : "border-[#E5E7EB] text-[#6B7280]"
              }`}
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${isActive ? "bg-[#1A56DB] text-white" : isPast ? "bg-[#10B981] text-white" : "bg-[#F3F4F6]"}`}>
                {isPast ? <Check className="w-3 h-3" /> : s.num}
              </span>
              <span className="text-xs font-medium hidden sm:inline">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Step content */}
      {step === 1 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader><CardTitle className="text-base">Basic setup</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Agent name</Label><Input placeholder="e.g. Support Bot" /></div>
            <div className="space-y-2"><Label>Category</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="support">Support</SelectItem><SelectItem value="sales">Sales</SelectItem><SelectItem value="internal">Internal</SelectItem></SelectContent></Select></div>
            <div className="col-span-2 space-y-2"><Label>Description</Label><Textarea placeholder="What does this agent do?" rows={2} /></div>
            <div className="space-y-2"><Label>Department</Label><Input placeholder="e.g. Customer Success" /></div>
            <div className="space-y-2"><Label>Audience type</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="external">External</SelectItem><SelectItem value="internal">Internal</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Language</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="en">English</SelectItem><SelectItem value="es">Spanish</SelectItem></SelectContent></Select></div>
            <div className="space-y-2"><Label>Region</Label><Input placeholder="e.g. Americas" /></div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader><CardTitle className="text-base">Identity</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Display name</Label><Input placeholder="e.g. Support Assistant" /></div>
                <div className="space-y-2"><Label>Avatar</Label><div className="border-2 border-dashed border-[#D0D5DD] rounded-xl p-6 text-center cursor-pointer hover:border-[#1A56DB]"><Upload className="w-8 h-8 text-[#9CA3AF] mx-auto mb-2" /><p className="text-sm text-[#6B7280]">Upload avatar</p></div></div>
                <div className="space-y-2"><Label>Welcome message</Label><Textarea placeholder="Hi! How can I help you today?" rows={2} /></div>
                <div className="space-y-2"><Label>Tone</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="friendly">Friendly</SelectItem><SelectItem value="professional">Professional</SelectItem><SelectItem value="casual">Casual</SelectItem></SelectContent></Select></div>
                <div className="space-y-2"><Label>Personality traits</Label><Input placeholder="e.g. Helpful, concise, empathetic" /></div>
                <div className="space-y-2"><Label>Response style</Label><Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger><SelectContent><SelectItem value="short">Short & direct</SelectItem><SelectItem value="detailed">Detailed</SelectItem></SelectContent></Select></div>
              </CardContent>
            </Card>
          </div>
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader><CardTitle className="text-base">Preview</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl border border-[#E5E7EB] p-4 bg-[#F9FAFB]">
                <div className="flex gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#1A56DB]/20 flex items-center justify-center"><Bot className="w-4 h-4 text-[#1A56DB]" /></div>
                  <div className="bg-white rounded-lg p-2.5 text-sm shadow-sm max-w-[85%]">Hi! How can I help you today?</div>
                </div>
                <p className="text-[10px] text-[#9CA3AF]">Greeting preview</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {step === 3 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader><CardTitle className="text-base">Knowledge</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label className="mb-2 block">Select existing knowledge</Label>
              <Select><SelectTrigger className="w-full max-w-md"><SelectValue placeholder="Choose knowledge base" /></SelectTrigger><SelectContent><SelectItem value="kb1">Product Docs</SelectItem><SelectItem value="kb2">HR Policies</SelectItem></SelectContent></Select>
            </div>
            <div>
              <Label className="mb-2 block">Upload files</Label>
              <div className="border-2 border-dashed border-[#D0D5DD] rounded-xl p-6 text-center cursor-pointer hover:border-[#1A56DB]"><Upload className="w-8 h-8 text-[#9CA3AF] mx-auto mb-2" /><p className="text-sm text-[#6B7280]">Drag & drop or click</p></div>
            </div>
            <div>
              <Label className="mb-2 block">Add URLs</Label>
              <div className="flex gap-2"><Input placeholder="https://..." className="flex-1" /><Button size="sm" variant="outline"><Plus className="w-4 h-4" /></Button></div>
            </div>
            <div>
              <Label className="mb-2 block">FAQs</Label>
              <div className="flex gap-2"><Input placeholder="Question" className="flex-1" /><Input placeholder="Answer" className="flex-1" /><Button size="sm" variant="outline"><Plus className="w-4 h-4" /></Button></div>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] p-4 bg-[#F9FAFB]">
              <p className="text-xs font-medium text-[#6B7280] mb-2">Knowledge cards</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="rounded-lg">Product Docs · Ready · 2h ago</Badge>
                <Badge variant="secondary" className="rounded-lg">HR Policies · Syncing</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 4 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader><CardTitle className="text-base">Tools</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="connectors" className="w-full">
              <TabsList className="grid w-full grid-cols-3 rounded-xl p-1 bg-[#F3F4F6]">
                <TabsTrigger value="connectors" className="rounded-lg data-[state=active]:bg-white">Live Connectors</TabsTrigger>
                <TabsTrigger value="mcp" className="rounded-lg data-[state=active]:bg-white">MCP Servers</TabsTrigger>
                <TabsTrigger value="direct" className="rounded-lg data-[state=active]:bg-white">Direct Config</TabsTrigger>
              </TabsList>
              <TabsContent value="connectors" className="mt-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {["Google Drive", "HubSpot", "Zoho", "Slack", "WhatsApp", "Stripe", "Calendar"].map((name) => (
                    <div key={name} className="p-4 rounded-xl border border-[#E5E7EB] flex items-center justify-between">
                      <div className="flex items-center gap-2"><Plug className="w-4 h-4 text-[#6B7280]" /><span className="text-sm font-medium">{name}</span></div>
                      <div className="flex gap-1"><Badge className="bg-[#ECFDF5] text-[#059669] text-[10px]">Connected</Badge><Button size="sm" variant="ghost" className="h-7 text-xs">Configure</Button></div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="mcp" className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Server name</Label><Input placeholder="My MCP Server" /></div>
                  <div className="space-y-2"><Label>Endpoint</Label><Input placeholder="https://..." /></div>
                  <div className="space-y-2"><Label>Auth</Label><Select><SelectTrigger><SelectValue placeholder="None" /></SelectTrigger><SelectContent><SelectItem value="none">None</SelectItem><SelectItem value="api-key">API Key</SelectItem></SelectContent></Select></div>
                </div>
                <Button size="sm" variant="outline"><Server className="w-4 h-4 mr-2" />Discover tools</Button>
                <div className="rounded-xl border border-[#E5E7EB] overflow-hidden">
                  <table className="w-full text-sm">
                    <thead><tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]"><th className="text-left p-3 font-medium">Tool</th><th className="text-left p-3 font-medium">Description</th><th className="p-3 w-20">Enable</th></tr></thead>
                    <tbody>
                      <tr className="border-b border-[#E5E7EB]"><td className="p-3">search_files</td><td className="p-3 text-[#6B7280]">Search in Drive</td><td className="p-3"><Switch /></td></tr>
                      <tr className="border-b border-[#E5E7EB]"><td className="p-3">read_file</td><td className="p-3 text-[#6B7280]">Read file content</td><td className="p-3"><Switch defaultChecked /></td></tr>
                    </tbody>
                  </table>
                </div>
              </TabsContent>
              <TabsContent value="direct" className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Endpoint</Label><Input placeholder="https://api.example.com/action" /></div>
                  <div className="space-y-2"><Label>Method</Label><Select><SelectTrigger><SelectValue placeholder="POST" /></SelectTrigger><SelectContent><SelectItem value="GET">GET</SelectItem><SelectItem value="POST">POST</SelectItem></SelectContent></Select></div>
                  <div className="col-span-2 space-y-2"><Label>Headers</Label><Textarea placeholder='{"Authorization": "Bearer ..."}' rows={2} className="font-mono text-xs" /></div>
                  <div className="col-span-2 space-y-2"><Label>Payload</Label><Textarea placeholder="Request body" rows={2} className="font-mono text-xs" /></div>
                </div>
                <Button size="sm" variant="outline"><Play className="w-4 h-4 mr-2" />Test</Button>
                <p className="text-xs text-[#6B7280]">Validation drawer shows request/response logs</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {step === 5 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader><CardTitle className="text-base">Behavior</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label>System instruction</Label><Textarea placeholder="You are a helpful support agent..." rows={3} /></div>
            <div className="space-y-2"><Label>Task objective</Label><Textarea placeholder="Primary goal of this agent" rows={2} /></div>
            <div className="space-y-2"><Label>Tool usage rules</Label><Textarea placeholder="When to use which tool" rows={2} /></div>
            <div className="space-y-2"><Label>Escalation logic</Label><Input placeholder="When to escalate to human" /></div>
            <div className="space-y-2"><Label>Restrictions</Label><Textarea placeholder="What the agent must not do" rows={2} /></div>
            <div className="space-y-2"><Label>Compliance</Label><Textarea placeholder="Disclaimer, compliance text" rows={2} /></div>
            <div className="space-y-2"><Label>Test prompt</Label><Textarea placeholder="Try a prompt to validate behavior" rows={2} /></div>
          </CardContent>
        </Card>
      )}

      {step === 6 && (
        <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
          <CardHeader><CardTitle className="text-base">Experience (AI styling only)</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <p className="text-sm text-[#6B7280]">Theme alignment limited to AI experience. Full theme management is under Cards.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Org default theme</Label><Select><SelectTrigger><SelectValue placeholder="Use default" /></SelectTrigger><SelectContent><SelectItem value="default">Use default</SelectItem><SelectItem value="custom">Custom</SelectItem></SelectContent></Select></div>
              <div className="space-y-2"><Label>Chat bubble style</Label><Select><SelectTrigger><SelectValue placeholder="Rounded" /></SelectTrigger><SelectContent><SelectItem value="rounded">Rounded</SelectItem><SelectItem value="minimal">Minimal</SelectItem></SelectContent></Select></div>
              <div className="space-y-2"><Label>Accent color</Label><div className="flex gap-2"><input type="color" defaultValue="#1A56DB" className="w-10 h-9 rounded border cursor-pointer" /><Input defaultValue="#1A56DB" className="font-mono" /></div></div>
              <div className="space-y-2"><Label>Avatar frame</Label><Select><SelectTrigger><SelectValue placeholder="Circle" /></SelectTrigger><SelectContent><SelectItem value="circle">Circle</SelectItem><SelectItem value="square">Square</SelectItem></SelectContent></Select></div>
            </div>
            <Tabs defaultValue="web" className="w-full">
              <TabsList className="rounded-lg p-1 bg-[#F3F4F6]">
                <TabsTrigger value="web" className="rounded-md">Web chat</TabsTrigger>
                <TabsTrigger value="mobile" className="rounded-md">Mobile</TabsTrigger>
                <TabsTrigger value="widget" className="rounded-md">Embedded widget</TabsTrigger>
              </TabsList>
              <TabsContent value="web" className="mt-4">
                <div className="rounded-xl border border-[#E5E7EB] p-6 bg-[#F9FAFB] flex justify-center">
                  <div className="w-48 rounded-xl border-2 border-[#E5E7EB] bg-white p-3 shadow">
                    <div className="flex gap-2 mb-2"><div className="w-6 h-6 rounded-full bg-[#1A56DB]/20" /><div className="h-6 flex-1 rounded-lg bg-[#E5E7EB]" /></div>
                    <div className="h-4 w-3/4 rounded bg-[#1A56DB]/30 ml-8" />
                    <p className="text-[10px] text-[#9CA3AF] mt-2">Widget preview</p>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="mobile" className="mt-4"><div className="rounded-xl border border-[#E5E7EB] p-6 bg-[#F9FAFB] text-center text-sm text-[#6B7280]">Mobile preview</div></TabsContent>
              <TabsContent value="widget" className="mt-4"><div className="rounded-xl border border-[#E5E7EB] p-6 bg-[#F9FAFB] text-center text-sm text-[#6B7280]">Embedded widget preview</div></TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}

      {step === 7 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader><CardTitle className="text-base">Chat test console</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 min-h-[240px] space-y-3">
                <div className="flex gap-2"><div className="w-8 h-8 rounded-full bg-[#1A56DB]/20 flex items-center justify-center"><Bot className="w-4 h-4 text-[#1A56DB]" /></div><div className="bg-white rounded-lg p-2.5 text-sm shadow max-w-[85%]">Hi! How can I help?</div></div>
                <div className="flex gap-2 justify-end"><div className="bg-[#1A56DB] text-white rounded-lg p-2.5 text-sm max-w-[85%]">What are your support hours?</div></div>
              </div>
              <div className="flex gap-2 mt-3"><Input placeholder="Type a message..." className="flex-1" /><Button size="sm">Send</Button></div>
            </CardContent>
          </Card>
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader><CardTitle className="text-base">Validation checklist</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {["Setup complete", "Knowledge working", "Tools working", "Behavior OK", "Experience applied"].map((item, i) => (
                <div key={item} className="flex items-center gap-2 p-2 rounded-lg bg-[#F9FAFB]">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] flex-shrink-0" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </CardContent>
            <div className="mt-4">
              <p className="text-xs font-medium text-[#6B7280] mb-2">Logs</p>
              <div className="rounded-lg border border-[#E5E7EB] p-3 font-mono text-[10px] text-[#6B7280] max-h-24 overflow-y-auto">
                [12:00] Tool: search_files triggered<br />[12:00] MCP: read_file called<br />[12:01] Response sent
              </div>
            </div>
          </Card>
        </div>
      )}

      {step === 8 && (
        <div className="space-y-6">
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader><CardTitle className="text-base">Assign to</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Groups</Label><div className="flex flex-wrap gap-2"><Checkbox id="g1" /><label htmlFor="g1" className="text-sm mr-4">Sales Team</label><Checkbox id="g2" /><label htmlFor="g2" className="text-sm mr-4">Support</label><Checkbox id="g3" /><label htmlFor="g3" className="text-sm">Marketing</label></div></div>
              <div className="space-y-2"><Label>Departments</Label><Select><SelectTrigger className="w-full max-w-xs"><SelectValue placeholder="Select departments" /></SelectTrigger><SelectContent><SelectItem value="cs">Customer Success</SelectItem><SelectItem value="sales">Sales</SelectItem></SelectContent></Select></div>
              <div className="space-y-2"><Label>Users</Label><Input placeholder="Search users to assign" className="max-w-md" /></div>
            </CardContent>
          </Card>
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader><CardTitle className="text-base">Deploy to</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {["Internal", "Public widget", "Employee card AI", "Embedded site"].map((ch) => (
                  <div key={ch} className="flex items-center gap-2 p-3 rounded-xl border border-[#E5E7EB]">
                    <Checkbox id={ch} />
                    <label htmlFor={ch} className="text-sm font-medium cursor-pointer">{ch}</label>
                  </div>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <Button className="bg-[#1A56DB] hover:bg-[#1546B8]"><Rocket className="w-4 h-4 mr-2" />Deploy now</Button>
                <Button variant="outline">Schedule</Button>
                <Button variant="outline">Staged rollout</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-[#E5E7EB]">
        <Button variant="outline" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>
          <ChevronLeft className="w-4 h-4 mr-2" /> Previous
        </Button>
        {step < 8 ? (
          <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep((s) => s + 1)}>
            Next: {STEPS[step]?.label} <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => { toast.success("Agent created"); navigate("/b2b/agents"); }}>
            Create agent
          </Button>
        )}
      </div>

      <Dialog open={showDiscardModal} onOpenChange={setShowDiscardModal}>
        <DialogContent className="rounded-xl max-w-md">
          <DialogHeader><DialogTitle>Discard draft?</DialogTitle></DialogHeader>
          <p className="text-sm text-[#6B7280]">Your progress will be lost. You can save as draft instead.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDiscardModal(false)}>Cancel</Button>
            <Button variant="destructive" onClick={handleDiscard}>Discard</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

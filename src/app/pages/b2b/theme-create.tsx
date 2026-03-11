import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Palette,
  Image,
  Building2,
  Type,
  Layout,
  Upload,
  User,
  Mail,
  Phone,
  Sparkles,
  Smartphone,
  Monitor,
  Nfc,
  Sun,
  Moon,
  Users,
  UserPlus,
  Calendar,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Slider } from "../../components/ui/slider";
import { Switch } from "../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Checkbox } from "../../components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { toast } from "sonner";

// ─── Types ─────────────────────────────────────────────────────────────────────

type TemplateId = "Minimal" | "Corporate" | "Creative" | "Executive" | "Event";

type ThemeDraft = {
  name: string;
  template: TemplateId;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  ctaColor: string;
  bgImage: string | null;
  bgGradient: boolean;
  blurIntensity: number;
  logoImage: string | null;
  logoPlacement: "Top" | "Center" | "Floating";
  watermark: boolean;
  headingFont: string;
  bodyFont: string;
  fontScale: number;
  sectionSpacing: number;
  cardRadius: number;
  shadowIntensity: number;
};

const TEMPLATES: { id: TemplateId; label: string; desc: string; gradient: string }[] = [
  { id: "Minimal", label: "Minimal", desc: "Clean, text-focused", gradient: "linear-gradient(180deg,#F9FAFB,#FFFFFF)" },
  { id: "Corporate", label: "Corporate", desc: "Professional & trusted", gradient: "linear-gradient(135deg,#1A56DB,#3B82F6)" },
  { id: "Creative", label: "Creative", desc: "Bold and expressive", gradient: "linear-gradient(135deg,#7F56D9,#EC4899)" },
  { id: "Executive", label: "Executive", desc: "Premium, refined", gradient: "linear-gradient(135deg,#0A1F44,#1E3A5F)" },
  { id: "Event", label: "Event", desc: "Vibrant, high-energy", gradient: "linear-gradient(135deg,#E11D48,#F97316)" },
];

const GROUPS = ["Sales Team", "Executives", "Marketing Team", "Event Staff", "Support", "Engineering"];
const SAMPLE_USERS = ["Sarah Chen", "Mike Johnson", "Emma Wilson", "David Lee", "Lisa Anderson", "Priya Singh"];

const defaultDraft: ThemeDraft = {
  name: "",
  template: "Corporate",
  primaryColor: "#1A56DB",
  secondaryColor: "#0A1F44",
  accentColor: "#3B82F6",
  ctaColor: "#1A56DB",
  bgImage: null,
  bgGradient: true,
  blurIntensity: 0,
  logoImage: null,
  logoPlacement: "Top",
  watermark: false,
  headingFont: "Inter",
  bodyFont: "Inter",
  fontScale: 1,
  sectionSpacing: 24,
  cardRadius: 12,
  shadowIntensity: 2,
};

// ─── Live preview card ────────────────────────────────────────────────────────

function LivePreviewCard({ draft, dark }: { draft: ThemeDraft; dark?: boolean }) {
  const bg = draft.bgImage
    ? `url(${draft.bgImage}) center/cover`
    : draft.bgGradient
      ? `linear-gradient(135deg, ${draft.primaryColor}, ${draft.accentColor})`
      : draft.primaryColor;
  const bgClass = dark ? "bg-[#111827]" : "bg-[#F9FAFB]";

  return (
    <div className={`rounded-2xl border border-[#E5E7EB] overflow-hidden shadow-lg ${bgClass} transition-colors`}>
      <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
        <span className="text-xs font-medium text-[#6B7280]">Live preview</span>
        <span className="text-[10px] text-[#9CA3AF]">Updates as you edit</span>
      </div>
      <div className="p-6 flex justify-center min-h-[320px]">
        <div
          className="w-[220px] rounded-[24px] border-[6px] border-[#1C1C1E] overflow-hidden shadow-xl"
          style={{ backgroundColor: draft.secondaryColor || "#FFF" }}
        >
          <div className="h-20 w-full relative" style={{ background: bg, filter: draft.blurIntensity ? `blur(${draft.blurIntensity}px)` : undefined }}>
            {draft.logoImage && draft.logoPlacement === "Top" && (
              <div className="absolute top-2 left-2 w-8 h-8 rounded-lg bg-white/90 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-[#374151]" />
              </div>
            )}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-14 h-14 rounded-full bg-white border-[3px] border-white shadow flex items-center justify-center">
              <User className="w-7 h-7 text-[#9CA3AF]" />
            </div>
          </div>
          <div className="pt-8 pb-4 px-4 bg-white">
            <p className="text-sm font-bold text-[#111827] text-center">Jane Doe</p>
            <p className="text-[10px] text-[#6B7280] text-center">Sales Executive</p>
            <p className="text-[10px] font-medium text-center mt-0.5" style={{ color: draft.primaryColor }}>Acme Corp</p>
            <div className="grid grid-cols-2 gap-1.5 mt-3">
              <button className="py-2 rounded-lg text-[10px] font-medium text-white" style={{ backgroundColor: draft.ctaColor }}>Save</button>
              <button className="py-2 rounded-lg text-[10px] font-medium border" style={{ borderColor: draft.primaryColor, color: draft.primaryColor }}>Message</button>
            </div>
            <div className="mt-2 space-y-1">
              {[Mail, Phone].map((Icon, i) => (
                <div key={i} className="flex items-center gap-1.5 bg-[#F3F4F6] rounded-lg px-2 py-1.5">
                  <Icon className="w-3 h-3 text-[#9CA3AF]" />
                  <span className="text-[9px] text-[#6B7280] truncate">{i ? "+1 555 000 0000" : "jane@acme.com"}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-2 mt-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-6 h-6 rounded-full" style={{ backgroundColor: draft.primaryColor + "20" }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Create Theme Wizard ──────────────────────────────────────────────────────

export function ThemeCreate() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<ThemeDraft>(defaultDraft);
  const [previewDark, setPreviewDark] = useState(false);
  const [assignedGroups, setAssignedGroups] = useState<string[]>([]);
  const [assignedUsers, setAssignedUsers] = useState<string[]>([]);
  const [applyImmediately, setApplyImmediately] = useState(true);
  const [scheduleDate, setScheduleDate] = useState("");
  const bgInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    { num: 1, label: "Select Template", icon: Layout },
    { num: 2, label: "Customize Theme", icon: Palette },
    { num: 3, label: "Preview", icon: Smartphone },
    { num: 4, label: "Assign", icon: Users },
  ];

  const up = (partial: Partial<ThemeDraft>) => setDraft((p) => ({ ...p, ...partial }));

  const toggleGroup = (g: string) => setAssignedGroups((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));
  const toggleUser = (u: string) => setAssignedUsers((p) => (p.includes(u) ? p.filter((x) => x !== u) : [...p, u]));

  const handleImage = (field: "bgImage" | "logoImage", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    up({ [field]: url });
    toast.success(field === "bgImage" ? "Background uploaded" : "Logo uploaded");
  };

  const handleFinish = () => {
    toast.success("Theme created and assigned");
    navigate("/b2b/cards");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/cards">
          <Button variant="ghost" size="sm" className="text-[#6B7280]">
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2">
        {steps.map((s, i) => {
          const isActive = step === s.num;
          const isPast = step > s.num;
          const Icon = s.icon;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => setStep(s.num)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border transition-all flex-shrink-0 ${
                isActive ? "border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]" : isPast ? "border-[#10B981] bg-[#ECFDF5] text-[#059669]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#1A56DB]/50"
              }`}
            >
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${isActive ? "bg-[#1A56DB] text-white" : isPast ? "bg-[#10B981] text-white" : "bg-[#F3F4F6] text-[#9CA3AF]"}`}>
                {isPast ? <Check className="w-3.5 h-3.5" /> : s.num}
              </span>
              <span className="text-sm font-medium hidden sm:inline">{s.label}</span>
              {i < steps.length - 1 && <ChevronRight className="w-4 h-4 text-[#D1D5DB] flex-shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* ─── Step 1: Select Template ─── */}
      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#101828]">Choose a template</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Start from a preset style. You can customize everything in the next step.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => up({ template: t.id })}
                className={`rounded-xl border-2 overflow-hidden text-left transition-all hover:shadow-md ${
                  draft.template === t.id ? "border-[#1A56DB] shadow ring-2 ring-[#1A56DB]/20" : "border-[#E5E7EB] hover:border-[#D0D5DD]"
                }`}
              >
                <div className="aspect-[3/2] w-full" style={{ background: t.gradient }} />
                <div className="p-3 bg-white">
                  <p className="text-sm font-semibold text-[#111827]">{t.label}</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">{t.desc}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="flex justify-end">
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(2)}>
              Next: Customize <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      )}

      {/* ─── Step 2: Customize Theme ─── */}
      {step === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardContent className="pt-6">
                <div className="space-y-2">
                  <Label>Theme name</Label>
                  <Input placeholder="e.g. Corporate Blue" value={draft.name} onChange={(e) => up({ name: e.target.value })} className="rounded-lg" />
                </div>
              </CardContent>
            </Card>
            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Palette className="w-4 h-4 text-[#1A56DB]" />
                  Colors
                </CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                {(["primaryColor", "secondaryColor", "accentColor", "ctaColor"] as const).map((key, i) => (
                  <div key={key} className="space-y-1.5">
                    <Label className="text-xs">{key.replace(/([A-Z])/g, " $1").trim()}</Label>
                    <div className="flex gap-2">
                      <input type="color" value={draft[key]} onChange={(e) => up({ [key]: e.target.value })} className="w-10 h-9 rounded-lg border border-[#E5E7EB] cursor-pointer" />
                      <Input value={draft[key]} onChange={(e) => up({ [key]: e.target.value })} className="font-mono text-sm" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Image className="w-4 h-4 text-[#7F56D9]" />
                  Background
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div onClick={() => bgInputRef.current?.click()} className="border-2 border-dashed border-[#D0D5DD] rounded-xl p-6 text-center cursor-pointer hover:border-[#1A56DB] transition-colors">
                  <Upload className="w-8 h-8 text-[#9CA3AF] mx-auto mb-2" />
                  <p className="text-sm text-[#6B7280]">Upload background image</p>
                  <input ref={bgInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImage("bgImage", e)} />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Use gradient</Label>
                  <Switch checked={draft.bgGradient} onCheckedChange={(v) => up({ bgGradient: v })} />
                </div>
                <div className="space-y-2">
                  <Label>Blur intensity</Label>
                  <Slider value={[draft.blurIntensity]} onValueChange={([v]) => up({ blurIntensity: v })} max={10} step={1} className="w-full" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#059669]" />
                  Branding
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div onClick={() => logoInputRef.current?.click()} className="border-2 border-dashed border-[#D0D5DD] rounded-xl p-4 text-center cursor-pointer hover:border-[#1A56DB] transition-colors">
                  <Upload className="w-6 h-6 text-[#9CA3AF] mx-auto mb-1" />
                  <p className="text-xs text-[#6B7280]">Upload organisation logo</p>
                  <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleImage("logoImage", e)} />
                </div>
                <div className="space-y-2">
                  <Label>Logo placement</Label>
                  <Select value={draft.logoPlacement} onValueChange={(v) => up({ logoPlacement: v as ThemeDraft["logoPlacement"] })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Top">Top</SelectItem>
                      <SelectItem value="Center">Center</SelectItem>
                      <SelectItem value="Floating">Floating</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center justify-between">
                  <Label>Watermark</Label>
                  <Switch checked={draft.watermark} onCheckedChange={(v) => up({ watermark: v })} />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Type className="w-4 h-4 text-[#D97706]" />
                  Typography
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>Heading font</Label>
                    <Select value={draft.headingFont} onValueChange={(v) => up({ headingFont: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Inter", "Satoshi", "DM Sans", "Poppins"].map((f) => (
                          <SelectItem key={f} value={f}>{f}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Body font</Label>
                    <Select value={draft.bodyFont} onValueChange={(v) => up({ bodyFont: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["Inter", "Satoshi", "DM Sans", "Poppins"].map((f) => (
                          <SelectItem key={f} value={f}>{f}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Font scale</Label>
                  <Slider value={[draft.fontScale]} onValueChange={([v]) => up({ fontScale: v })} min={0.8} max={1.4} step={0.1} className="w-full" />
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Layout className="w-4 h-4 text-[#6B7280]" />
                  Layout options
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Section spacing</Label>
                  <Slider value={[draft.sectionSpacing]} onValueChange={([v]) => up({ sectionSpacing: v })} min={8} max={48} step={4} className="w-full" />
                </div>
                <div className="space-y-2">
                  <Label>Card radius</Label>
                  <Slider value={[draft.cardRadius]} onValueChange={([v]) => up({ cardRadius: v })} min={0} max={24} step={2} className="w-full" />
                </div>
                <div className="space-y-2">
                  <Label>Shadow intensity</Label>
                  <Slider value={[draft.shadowIntensity]} onValueChange={([v]) => up({ shadowIntensity: v })} min={0} max={4} step={1} className="w-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <LivePreviewCard draft={draft} />
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}><ChevronLeft className="w-4 h-4 mr-2" />Back</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(3)}>Next: Preview <ChevronRight className="w-4 h-4 ml-2" /></Button>
          </div>
        </div>
      )}

      {/* ─── Step 3: Preview ─── */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[#101828]">Preview</h2>
              <p className="text-sm text-[#6B7280] mt-0.5">See how your theme looks across devices.</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] p-1 bg-[#F9FAFB]">
              <button type="button" onClick={() => setPreviewDark(false)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${!previewDark ? "bg-white text-[#111827] shadow-sm" : "text-[#6B7280]"}`}>
                <Sun className="w-4 h-4" /> Light
              </button>
              <button type="button" onClick={() => setPreviewDark(true)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${previewDark ? "bg-white text-[#111827] shadow-sm" : "text-[#6B7280]"}`}>
                <Moon className="w-4 h-4" /> Dark
              </button>
            </div>
          </div>

          <Tabs defaultValue="mobile" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 rounded-xl p-1 bg-[#F3F4F6]">
              <TabsTrigger value="mobile" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Smartphone className="w-4 h-4 mr-2" /> Mobile
              </TabsTrigger>
              <TabsTrigger value="desktop" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Monitor className="w-4 h-4 mr-2" /> Desktop
              </TabsTrigger>
              <TabsTrigger value="nfc" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
                <Nfc className="w-4 h-4 mr-2" /> NFC Landing
              </TabsTrigger>
            </TabsList>
            <TabsContent value="mobile" className="mt-6">
              <div className={`rounded-2xl p-8 flex justify-center ${previewDark ? "bg-[#111827]" : "bg-[#F9FAFB]"}`}>
                <LivePreviewCard draft={draft} dark={previewDark} />
              </div>
            </TabsContent>
            <TabsContent value="desktop" className="mt-6">
              <div className={`rounded-2xl p-8 flex justify-center ${previewDark ? "bg-[#111827]" : "bg-[#F9FAFB]"}`}>
                <div className="max-w-sm w-full">
                  <LivePreviewCard draft={draft} dark={previewDark} />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="nfc" className="mt-6">
              <div className={`rounded-2xl p-8 ${previewDark ? "bg-[#111827]" : "bg-[#F9FAFB]"}`}>
                <p className="text-sm text-[#6B7280] text-center mb-6">NFC tap opens this card. Same layout as mobile.</p>
                <div className="flex justify-center">
                  <LivePreviewCard draft={draft} dark={previewDark} />
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}><ChevronLeft className="w-4 h-4 mr-2" />Back</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(4)}>Next: Assign <ChevronRight className="w-4 h-4 ml-2" /></Button>
          </div>
        </div>
      )}

      {/* ─── Step 4: Assign ─── */}
      {step === 4 && (
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-[#101828]">Assign theme</h2>
            <p className="text-sm text-[#6B7280] mt-0.5">Assign to groups or individual users. You can change assignments later.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#1A56DB]" />
                  Assign to groups
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {GROUPS.map((g) => (
                  <div key={g} className="flex items-center gap-3 p-3 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/30 transition-colors">
                    <Checkbox id={`g-${g}`} checked={assignedGroups.includes(g)} onCheckedChange={() => toggleGroup(g)} />
                    <label htmlFor={`g-${g}`} className="text-sm font-medium text-[#111827] cursor-pointer flex-1">{g}</label>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-[#059669]" />
                  Assign to individual users
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Input placeholder="Search users..." className="rounded-lg mb-2" />
                {SAMPLE_USERS.map((u) => (
                  <div key={u} className="flex items-center gap-3 p-3 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/30 transition-colors">
                    <Checkbox id={`u-${u}`} checked={assignedUsers.includes(u)} onCheckedChange={() => toggleUser(u)} />
                    <label htmlFor={`u-${u}`} className="text-sm font-medium text-[#111827] cursor-pointer flex-1">{u}</label>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-[#F9FAFB]">
                <div>
                  <p className="text-sm font-medium text-[#111827]">Apply immediately</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">Assigned users and groups get this theme right away</p>
                </div>
                <Switch checked={applyImmediately} onCheckedChange={setApplyImmediately} />
              </div>
              {!applyImmediately && (
                <div className="space-y-2">
                  <Label>Schedule deployment</Label>
                  <div className="flex gap-2">
                    <Input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} className="max-w-[200px] rounded-lg" />
                    <Button variant="outline" size="sm" className="rounded-lg"><Calendar className="w-4 h-4 mr-1" />Pick date</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(3)}><ChevronLeft className="w-4 h-4 mr-2" />Back</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleFinish}>
              <Sparkles className="w-4 h-4 mr-2" />
              Create & assign theme
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

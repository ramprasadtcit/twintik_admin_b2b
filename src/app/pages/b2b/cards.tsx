import React, { useState, useRef } from "react";
import {
  Palette, User, Mail, Phone, Plus, Edit, Copy, Trash2, Check, Folder,
  ChevronRight, ChevronLeft, CheckCircle2, Sparkles, Upload, Image,
  Link2, Linkedin, Twitter, Globe, Instagram, Youtube, X, AlignLeft,
  Star, Monitor,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { Separator } from "../../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { toast } from "sonner";

// ─── Types ─────────────────────────────────────────────────────────────────────

type SocialField = { id: string; platform: string; icon: React.ElementType; placeholder: string };
type ButtonStyle = "solid" | "outline" | "soft";

type Theme = {
  id: string;
  name: string;
  // Colors
  primaryColor: string;
  accentColor: string;
  bgColor: string;
  textColor: string;
  // Images
  bannerImage: string | null;  // URL or null = use color
  bannerType: "color" | "image" | "gradient";
  logoImage: string | null;
  avatarShape: "circle" | "square" | "rounded";
  // Layout & Typography
  layout: "modern" | "classic" | "minimal" | "bold";
  font: string;
  buttonStyle: ButtonStyle;
  showCompanyName: boolean;
  showSocialIcons: boolean;
  // Social links visible on card
  socialLinks: Record<string, string>;
  // Meta
  default: boolean;
  usedBy: string[];
  membersCount: number;
};

type Group = { id: string; name: string; members: number; themeId: string | null; icon: string };

// ─── Seed data ─────────────────────────────────────────────────────────────────

const initialThemes: Theme[] = [
  {
    id: "th-1", name: "Corporate Blue",
    primaryColor: "#1A56DB", accentColor: "#3B82F6", bgColor: "#F9FAFB", textColor: "#101828",
    bannerImage: null, bannerType: "color", logoImage: null, avatarShape: "circle",
    layout: "modern", font: "Inter", buttonStyle: "solid",
    showCompanyName: true, showSocialIcons: true,
    socialLinks: { linkedin: "", twitter: "", website: "" },
    default: true, usedBy: ["Sales Team", "Marketing Team"], membersCount: 24,
  },
  {
    id: "th-2", name: "Royal Purple",
    primaryColor: "#7F56D9", accentColor: "#A78BFA", bgColor: "#FAF5FF", textColor: "#101828",
    bannerImage: null, bannerType: "gradient", logoImage: null, avatarShape: "circle",
    layout: "modern", font: "Satoshi", buttonStyle: "soft",
    showCompanyName: true, showSocialIcons: true,
    socialLinks: { linkedin: "", twitter: "" },
    default: false, usedBy: ["Executive"], membersCount: 6,
  },
  {
    id: "th-3", name: "Midnight Navy",
    primaryColor: "#0A1F44", accentColor: "#1A56DB", bgColor: "#0A1F44", textColor: "#FFFFFF",
    bannerImage: null, bannerType: "color", logoImage: null, avatarShape: "rounded",
    layout: "classic", font: "Inter", buttonStyle: "outline",
    showCompanyName: true, showSocialIcons: false,
    socialLinks: { linkedin: "" },
    default: false, usedBy: ["Leadership"], membersCount: 4,
  },
  {
    id: "th-4", name: "Clean Minimal",
    primaryColor: "#374151", accentColor: "#6B7280", bgColor: "#FFFFFF", textColor: "#101828",
    bannerImage: null, bannerType: "color", logoImage: null, avatarShape: "square",
    layout: "minimal", font: "System Default", buttonStyle: "outline",
    showCompanyName: false, showSocialIcons: true,
    socialLinks: { linkedin: "", twitter: "", website: "" },
    default: false, usedBy: [], membersCount: 0,
  },
];

const groups: Group[] = [
  { id: "g1", name: "Sales Team", members: 14, themeId: "th-1", icon: "💼" },
  { id: "g2", name: "Marketing Team", members: 10, themeId: "th-1", icon: "📣" },
  { id: "g3", name: "Executive", members: 6, themeId: "th-2", icon: "⭐" },
  { id: "g4", name: "Leadership", members: 4, themeId: "th-3", icon: "🎯" },
  { id: "g5", name: "Engineering", members: 18, themeId: null, icon: "🛠️" },
  { id: "g6", name: "Support Team", members: 8, themeId: null, icon: "🎧" },
];

const LAYOUTS = [
  { value: "modern",  label: "Modern",  desc: "Clean banner + centered profile" },
  { value: "classic", label: "Classic", desc: "Traditional side-by-side layout" },
  { value: "minimal", label: "Minimal", desc: "Text-only, no header image" },
  { value: "bold",    label: "Bold",    desc: "Full-bleed hero image/color" },
];
const FONTS = ["Inter", "Satoshi", "DM Sans", "Poppins", "System Default"];
const AVATAR_SHAPES = [
  { value: "circle",  label: "Circle" },
  { value: "rounded", label: "Rounded" },
  { value: "square",  label: "Square" },
];
const BUTTON_STYLES: { value: ButtonStyle; label: string }[] = [
  { value: "solid",   label: "Solid (filled)" },
  { value: "outline", label: "Outline" },
  { value: "soft",    label: "Soft (tinted)" },
];
const SOCIAL_FIELDS: SocialField[] = [
  { id: "linkedin",  platform: "LinkedIn",  icon: Linkedin,  placeholder: "linkedin.com/in/yourname" },
  { id: "twitter",   platform: "X / Twitter", icon: Twitter, placeholder: "x.com/yourhandle" },
  { id: "instagram", platform: "Instagram", icon: Instagram, placeholder: "instagram.com/yourname" },
  { id: "website",   platform: "Website",   icon: Globe,     placeholder: "yourwebsite.com" },
  { id: "youtube",   platform: "YouTube",   icon: Youtube,   placeholder: "youtube.com/@channel" },
];
const sampleMember = { name: "Jane Doe", title: "Sales Executive", company: "Acme Corp", email: "jane@acme.com", phone: "+1 555 000 0000" };

// ─── Mini thumbnail ────────────────────────────────────────────────────────────
function MiniCardPreview({ theme }: { theme: Theme }) {
  const isDark = theme.textColor === "#FFFFFF";
  const bannerBg = theme.bannerType === "gradient"
    ? `linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor})`
    : theme.bannerImage ? `url(${theme.bannerImage}) center/cover` : theme.primaryColor;

  return (
    <div className="rounded-xl overflow-hidden shadow w-full aspect-[3/2] flex flex-col" style={{ backgroundColor: theme.bgColor }}>
      <div className="h-2/5 w-full relative flex-shrink-0" style={{ background: bannerBg }}>
        {theme.logoImage && (
          <div className="absolute top-1.5 left-1.5 w-5 h-5 rounded bg-white/80 flex items-center justify-center">
            <Image className="w-3 h-3 text-gray-500" />
          </div>
        )}
        <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-8 h-8 bg-white border-2 border-white flex items-center justify-center shadow
          ${theme.avatarShape === "circle" ? "rounded-full" : theme.avatarShape === "rounded" ? "rounded-lg" : "rounded"}`}>
          <User className="w-4 h-4 text-gray-400" />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-end pb-1.5 pt-5" style={{ backgroundColor: theme.bgColor }}>
        <div className="h-1.5 w-12 rounded-full mb-1" style={{ backgroundColor: theme.primaryColor + "80" }} />
        <div className="h-1 w-8 rounded-full" style={{ backgroundColor: "#D1D5DB" }} />
      </div>
    </div>
  );
}

// ─── Full phone preview ────────────────────────────────────────────────────────
function PhonePreview({ theme }: { theme: Theme }) {
  const isDark = theme.textColor === "#FFFFFF";
  const bannerBg = theme.bannerType === "gradient"
    ? `linear-gradient(135deg, ${theme.primaryColor}, ${theme.accentColor})`
    : theme.bannerImage ? `url(${theme.bannerImage}) center/cover` : theme.primaryColor;

  const btnClass = `py-1.5 rounded-lg text-[10px] font-medium`;

  return (
    <div className="relative mx-auto" style={{ width: 220, height: 460 }}>
      <div className="absolute inset-0 rounded-[28px] border-[6px] border-[#1C1C1E] bg-white shadow-2xl overflow-hidden">
        <div className="h-full overflow-y-auto" style={{ backgroundColor: theme.bgColor }}>
          {/* Banner */}
          {theme.layout !== "minimal" ? (
            <div className="h-24 w-full relative flex-shrink-0" style={{ background: bannerBg }}>
              {theme.logoImage && (
                <div className="absolute top-2 left-2 w-7 h-7 rounded bg-white/90 flex items-center justify-center shadow">
                  <Image className="w-4 h-4 text-gray-400" />
                </div>
              )}
            </div>
          ) : (
            <div className="h-4" style={{ backgroundColor: theme.primaryColor }} />
          )}

          {/* Avatar */}
          <div className={`${theme.layout !== "minimal" ? "-mt-7" : "mt-3"} flex justify-center`}>
            <div className={`w-14 h-14 bg-white border-[2px] shadow-md flex items-center justify-center
              ${theme.avatarShape === "circle" ? "rounded-full border-white" : theme.avatarShape === "rounded" ? "rounded-xl border-white" : "rounded border-gray-200"}`}>
              <User className="w-7 h-7 text-gray-400" />
            </div>
          </div>

          {/* Name & title */}
          <div className="text-center px-3 mt-1.5">
            <p className="text-sm font-bold" style={{ color: theme.textColor === "#FFFFFF" ? "#111827" : theme.textColor }}>{sampleMember.name}</p>
            <p className="text-[10px]" style={{ color: "#6B7280" }}>{sampleMember.title}</p>
            {theme.showCompanyName && <p className="text-[10px] font-medium mt-0.5" style={{ color: theme.primaryColor }}>{sampleMember.company}</p>}
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-1.5 px-3 mt-2.5">
            {theme.buttonStyle === "solid" && (
              <>
                <button className={`${btnClass} text-white`} style={{ backgroundColor: theme.primaryColor }}>Save contact</button>
                <button className={`${btnClass} border`} style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Message</button>
              </>
            )}
            {theme.buttonStyle === "outline" && (
              <>
                <button className={`${btnClass} border-2`} style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Save contact</button>
                <button className={`${btnClass} border-2`} style={{ borderColor: theme.primaryColor, color: theme.primaryColor }}>Message</button>
              </>
            )}
            {theme.buttonStyle === "soft" && (
              <>
                <button className={`${btnClass}`} style={{ backgroundColor: theme.primaryColor + "20", color: theme.primaryColor }}>Save contact</button>
                <button className={`${btnClass}`} style={{ backgroundColor: theme.accentColor + "20", color: theme.accentColor }}>Message</button>
              </>
            )}
          </div>

          {/* Contact details */}
          <div className="px-3 mt-2 space-y-1 pb-2">
            {[{ icon: Mail, val: sampleMember.email }, { icon: Phone, val: sampleMember.phone }].map(({ icon: Icon, val }) => (
              <div key={val} className="flex items-center gap-1.5 bg-gray-50 rounded-lg px-2 py-1.5">
                <Icon className="w-3 h-3 text-gray-400 flex-shrink-0" />
                <span className="text-[9px] text-gray-600 truncate">{val}</span>
              </div>
            ))}
          </div>

          {/* Social icons */}
          {theme.showSocialIcons && Object.keys(theme.socialLinks).length > 0 && (
            <div className="flex items-center justify-center gap-2 px-3 py-2">
              {SOCIAL_FIELDS.filter(s => theme.socialLinks[s.id] !== undefined).slice(0, 4).map(s => {
                const Icon = s.icon;
                return (
                  <div key={s.id} className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: theme.primaryColor + "15" }}>
                    <Icon className="w-3 h-3" style={{ color: theme.primaryColor }} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Theme Editor ──────────────────────────────────────────────────────────────
function ThemeEditor({
  theme,
  isNew,
  onSave,
  onCancel,
}: {
  theme: Theme;
  isNew: boolean;
  onSave: (t: Theme) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Theme>({ ...theme });
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef   = useRef<HTMLInputElement>(null);

  const up = (partial: Partial<Theme>) => setDraft(p => ({ ...p, ...partial }));
  const upSocial = (id: string, val: string) => setDraft(p => ({ ...p, socialLinks: { ...p.socialLinks, [id]: val } }));
  const toggleSocial = (id: string) => {
    setDraft(p => {
      const s = { ...p.socialLinks };
      if (id in s) delete s[id]; else s[id] = "";
      return { ...p, socialLinks: s };
    });
  };

  const handleImageUpload = (field: "bannerImage" | "logoImage", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    up({ [field]: url, ...(field === "bannerImage" ? { bannerType: "image" } : {}) });
    toast.success(`${field === "bannerImage" ? "Banner" : "Logo"} uploaded`);
  };

  return (
    <Card className="shadow-sm border-[#1A56DB]/20">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#1A56DB]" />
          {isNew ? "Create new theme" : `Edit: ${theme.name}`}
        </CardTitle>
        {!isNew && theme.default && <Badge className="bg-[#FEF3C7] text-[#D97706] border-0">Default</Badge>}
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-8">
          {/* Controls */}
          <div className="col-span-2">
            <Tabs defaultValue="design">
              <TabsList className="mb-5 h-9">
                <TabsTrigger value="design">Design</TabsTrigger>
                <TabsTrigger value="images">Images & Logo</TabsTrigger>
                <TabsTrigger value="layout">Layout</TabsTrigger>
                <TabsTrigger value="social">Social links</TabsTrigger>
              </TabsList>

              {/* ── Design ── */}
              <TabsContent value="design" className="space-y-4 mt-0">
                <div className="space-y-2">
                  <Label>Theme name <span className="text-red-500">*</span></Label>
                  <Input placeholder="e.g. Sales Blue" value={draft.name} onChange={e => up({ name: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Primary color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={draft.primaryColor} onChange={e => up({ primaryColor: e.target.value })} className="w-10 h-9 rounded border border-[#E5E7EB] cursor-pointer p-0.5" />
                      <Input value={draft.primaryColor} onChange={e => up({ primaryColor: e.target.value })} className="font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Accent color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={draft.accentColor} onChange={e => up({ accentColor: e.target.value })} className="w-10 h-9 rounded border border-[#E5E7EB] cursor-pointer p-0.5" />
                      <Input value={draft.accentColor} onChange={e => up({ accentColor: e.target.value })} className="font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Background color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={draft.bgColor} onChange={e => up({ bgColor: e.target.value })} className="w-10 h-9 rounded border border-[#E5E7EB] cursor-pointer p-0.5" />
                      <Input value={draft.bgColor} onChange={e => up({ bgColor: e.target.value })} className="font-mono" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Text color</Label>
                    <div className="flex gap-2">
                      <input type="color" value={draft.textColor} onChange={e => up({ textColor: e.target.value })} className="w-10 h-9 rounded border border-[#E5E7EB] cursor-pointer p-0.5" />
                      <Input value={draft.textColor} onChange={e => up({ textColor: e.target.value })} className="font-mono" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Font family</Label>
                    <Select value={draft.font} onValueChange={v => up({ font: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{FONTS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Button style</Label>
                    <Select value={draft.buttonStyle} onValueChange={v => up({ buttonStyle: v as ButtonStyle })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{BUTTON_STYLES.map(b => <SelectItem key={b.value} value={b.value}>{b.label}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>

              {/* ── Images ── */}
              <TabsContent value="images" className="space-y-5 mt-0">
                {/* Banner */}
                <div>
                  <Label className="mb-2 block">Banner / header</Label>
                  <div className="flex gap-2 mb-3">
                    {(["color", "image", "gradient"] as const).map(t => (
                      <button key={t} type="button" onClick={() => up({ bannerType: t })}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all capitalize
                          ${draft.bannerType === t ? "border-[#1A56DB] bg-[#1A56DB]/10 text-[#1A56DB]" : "border-[#E5E7EB] text-[#6B7280] hover:border-[#1A56DB]/50"}`}>
                        {t === "gradient" ? "Gradient" : t === "image" ? "Image" : "Solid color"}
                      </button>
                    ))}
                  </div>
                  {draft.bannerType === "image" && (
                    <div>
                      {draft.bannerImage ? (
                        <div className="relative rounded-lg overflow-hidden h-20 w-full bg-gray-100 mb-2">
                          <img src={draft.bannerImage} alt="Banner" className="w-full h-full object-cover" />
                          <button onClick={() => up({ bannerImage: null, bannerType: "color" })}
                            className="absolute top-1 right-1 w-5 h-5 bg-white/80 rounded-full flex items-center justify-center">
                            <X className="w-3 h-3 text-gray-600" />
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => bannerInputRef.current?.click()}
                          className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-5 text-center cursor-pointer hover:border-[#1A56DB] transition-colors"
                        >
                          <Upload className="w-6 h-6 text-[#9CA3AF] mx-auto mb-1" />
                          <p className="text-sm text-[#6B7280]">Click to upload banner image</p>
                          <p className="text-xs text-[#9CA3AF] mt-0.5">PNG, JPG — Recommended 1200×400px</p>
                        </div>
                      )}
                      <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleImageUpload("bannerImage", e)} />
                    </div>
                  )}
                  {draft.bannerType === "gradient" && (
                    <p className="text-xs text-[#6B7280]">Uses primary → accent color gradient. Adjust colors in the Design tab.</p>
                  )}
                </div>

                <Separator />

                {/* Logo */}
                <div>
                  <Label className="mb-2 block">Company logo on card</Label>
                  {draft.logoImage ? (
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden border border-[#E5E7EB]">
                        <img src={draft.logoImage} alt="Logo" className="w-full h-full object-contain" />
                      </div>
                      <div>
                        <p className="text-sm text-[#111827] font-medium">Logo uploaded</p>
                        <div className="flex gap-2 mt-1">
                          <Button variant="outline" size="sm" className="h-7 text-xs" onClick={() => logoInputRef.current?.click()}>Change</Button>
                          <Button variant="ghost" size="sm" className="h-7 text-xs text-[#F04438]" onClick={() => up({ logoImage: null })}>Remove</Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div onClick={() => logoInputRef.current?.click()}
                      className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-4 text-center cursor-pointer hover:border-[#1A56DB] transition-colors max-w-xs">
                      <Image className="w-5 h-5 text-[#9CA3AF] mx-auto mb-1" />
                      <p className="text-sm text-[#6B7280]">Upload company logo</p>
                      <p className="text-xs text-[#9CA3AF] mt-0.5">PNG with transparent bg recommended</p>
                    </div>
                  )}
                  <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleImageUpload("logoImage", e)} />
                </div>

                <Separator />

                {/* Avatar shape */}
                <div>
                  <Label className="mb-2 block">Profile photo shape</Label>
                  <div className="flex gap-2">
                    {AVATAR_SHAPES.map(s => (
                      <button key={s.value} type="button" onClick={() => up({ avatarShape: s.value as Theme["avatarShape"] })}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-all
                          ${draft.avatarShape === s.value ? "border-[#1A56DB] bg-[#1A56DB]/10 text-[#1A56DB]" : "border-[#E5E7EB] text-[#6B7280] hover:border-[#1A56DB]/50"}`}>
                        <div className={`w-4 h-4 bg-[#1A56DB]/40 ${s.value === "circle" ? "rounded-full" : s.value === "rounded" ? "rounded" : ""}`} />
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* ── Layout ── */}
              <TabsContent value="layout" className="space-y-5 mt-0">
                <div>
                  <Label className="mb-3 block">Card layout</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {LAYOUTS.map(l => (
                      <button key={l.value} type="button" onClick={() => up({ layout: l.value as Theme["layout"] })}
                        className={`text-left p-3 rounded-lg border transition-all ${draft.layout === l.value ? "border-[#1A56DB] bg-[#1A56DB]/5" : "border-[#E5E7EB] hover:border-[#1A56DB]/40"}`}>
                        <p className="text-sm font-semibold text-[#111827]">{l.label}</p>
                        <p className="text-xs text-[#6B7280] mt-0.5">{l.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
                <Separator />
                <div className="space-y-3">
                  <Label>Visibility options</Label>
                  <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-[#111827]">Show company name</p>
                      <p className="text-xs text-[#6B7280]">Display the organisation name under the member's title</p>
                    </div>
                    <Switch checked={draft.showCompanyName} onCheckedChange={v => up({ showCompanyName: v })} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                    <div>
                      <p className="text-sm font-medium text-[#111827]">Show social icons</p>
                      <p className="text-xs text-[#6B7280]">Display social links as icons at the bottom of the card</p>
                    </div>
                    <Switch checked={draft.showSocialIcons} onCheckedChange={v => up({ showSocialIcons: v })} />
                  </div>
                </div>
              </TabsContent>

              {/* ── Social links ── */}
              <TabsContent value="social" className="space-y-4 mt-0">
                <p className="text-xs text-[#6B7280]">Choose which social fields are available on cards using this theme. Members fill in their own links when setting up their card.</p>
                <div className="space-y-3">
                  {SOCIAL_FIELDS.map(field => {
                    const Icon = field.icon;
                    const isEnabled = field.id in draft.socialLinks;
                    return (
                      <div key={field.id} className={`flex items-center gap-3 p-3 rounded-lg border transition-all ${isEnabled ? "border-[#1A56DB]/20 bg-[#F9FAFB]" : "border-[#E5E7EB]"}`}>
                        <Switch checked={isEnabled} onCheckedChange={() => toggleSocial(field.id)} />
                        <Icon className="w-4 h-4 text-[#6B7280] flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#111827]">{field.platform}</p>
                          {isEnabled && (
                            <Input className="mt-1 h-7 text-xs" placeholder={field.placeholder}
                              value={draft.socialLinks[field.id] ?? ""} onChange={e => upSocial(field.id, e.target.value)} />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>
            </Tabs>

            {/* Save row */}
            <div className="flex items-center justify-between pt-4 mt-2 border-t border-[#F3F4F6]">
              <p className="text-xs text-[#9CA3AF]">Changes apply to all members using this theme</p>
              <div className="flex gap-2">
                <Button variant="outline" onClick={onCancel}>Cancel</Button>
                <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => onSave(draft)}>
                  {isNew ? "Create theme" : "Save changes"}
                </Button>
              </div>
            </div>
          </div>

          {/* Phone preview */}
          <div className="flex flex-col items-center gap-2 sticky top-4">
            <p className="text-xs font-medium text-[#6B7280]">Live preview</p>
            <PhonePreview theme={draft} />
            <p className="text-[10px] text-[#9CA3AF] text-center">Updates as you edit</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────
export function B2BCards() {
  const [step, setStep] = useState(1);
  const [themes, setThemes] = useState<Theme[]>(initialThemes);
  const [editingTheme, setEditingTheme] = useState<Theme | null>(null);
  const [isNewTheme, setIsNewTheme] = useState(false);
  const [groupThemes, setGroupThemes] = useState<Record<string, string | null>>(
    Object.fromEntries(groups.map(g => [g.id, g.themeId]))
  );

  const defaultTheme = themes.find(t => t.default) ?? themes[0];
  const groupsAssigned = Object.values(groupThemes).filter(Boolean).length;

  const wizardSteps = [
    { number: 1, label: "Design themes", icon: Palette, description: "Create or edit card designs" },
    { number: 2, label: "Assign to groups", icon: Folder, description: "Pick a theme per group" },
    { number: 3, label: "Review & publish", icon: CheckCircle2, description: "Set default and confirm" },
  ];

  const blankTheme = (): Theme => ({
    id: "", name: "", primaryColor: "#1A56DB", accentColor: "#3B82F6",
    bgColor: "#F9FAFB", textColor: "#101828",
    bannerImage: null, bannerType: "color", logoImage: null, avatarShape: "circle",
    layout: "modern", font: "Inter", buttonStyle: "solid",
    showCompanyName: true, showSocialIcons: true,
    socialLinks: { linkedin: "", website: "" },
    default: false, usedBy: [], membersCount: 0,
  });

  const handleSaveTheme = (t: Theme) => {
    if (!t.name.trim()) { toast.error("Enter a theme name"); return; }
    if (isNewTheme) {
      const id = `th-${Date.now()}`;
      setThemes(prev => [...prev, { ...t, id }]);
      toast.success(`Theme "${t.name}" created`);
    } else {
      setThemes(prev => prev.map(th => th.id === t.id ? t : th));
      toast.success("Theme saved");
    }
    setEditingTheme(null);
  };

  const assignThemeToGroup = (groupId: string, themeId: string | null) => {
    setGroupThemes(prev => ({ ...prev, [groupId]: themeId }));
    const group = groups.find(g => g.id === groupId);
    const theme = themeId ? themes.find(t => t.id === themeId) : null;
    toast.success(theme ? `${group?.name} → ${theme.name}` : `Cleared for ${group?.name}`);
  };

  const setDefaultTheme = (themeId: string) => {
    setThemes(prev => prev.map(t => ({ ...t, default: t.id === themeId })));
    toast.success(`Default theme updated`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">Business card themes</h1>
        <p className="text-sm text-[#6B7280] mt-1 max-w-2xl">
          Create fully customised themes for your digital business cards — upload images, set colours, choose layouts, and assign each theme to a group.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center gap-2 flex-wrap">
        {wizardSteps.map((s, i) => {
          const isActive = step === s.number;
          const isPast = step > s.number;
          const Icon = s.icon;
          return (
            <div key={s.number} className="flex items-center gap-2">
              <button type="button" onClick={() => { setEditingTheme(null); setStep(s.number); }}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl border transition-all text-left
                  ${isActive ? "border-[#1A56DB] bg-[#EFF6FF] text-[#1A56DB]" : isPast ? "border-[#10B981] bg-[#ECFDF5] text-[#059669]" : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#1A56DB]/50"}`}>
                <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                  ${isActive ? "bg-[#1A56DB] text-white" : isPast ? "bg-[#10B981] text-white" : "bg-[#F3F4F6] text-[#9CA3AF]"}`}>
                  {isPast ? <Check className="w-3 h-3" /> : s.number}
                </span>
                <div>
                  <p className="text-sm font-semibold">{s.label}</p>
                  <p className="text-[11px] opacity-75">{s.description}</p>
                </div>
              </button>
              {i < wizardSteps.length - 1 && <ChevronRight className="w-4 h-4 text-[#D1D5DB] flex-shrink-0" />}
            </div>
          );
        })}
      </div>

      {/* ─── Step 1: Design themes ─── */}
      {step === 1 && (
        <div className="space-y-6">
          {/* Editor (inline) */}
          {editingTheme ? (
            <ThemeEditor
              theme={editingTheme}
              isNew={isNewTheme}
              onSave={handleSaveTheme}
              onCancel={() => setEditingTheme(null)}
            />
          ) : (
            <>
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#6B7280]">
                  {themes.length === 0 ? "Create your first theme to get started." : "Select a theme to edit or create a new one."}
                </p>
                <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => { setIsNewTheme(true); setEditingTheme(blankTheme()); }}>
                  <Plus className="w-4 h-4 mr-2" /> New theme
                </Button>
              </div>

              {/* Theme grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {themes.map(theme => (
                  <Card key={theme.id} className="shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="p-2 pb-0"><MiniCardPreview theme={theme} /></div>
                      <div className="p-3 space-y-2">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: theme.primaryColor }} />
                          <span className="text-sm font-semibold text-[#111827] truncate flex-1">{theme.name}</span>
                          {theme.default && <Badge className="bg-[#FEF3C7] text-[#D97706] border-0 text-[10px] flex-shrink-0"><Star className="w-2.5 h-2.5 mr-0.5" />Default</Badge>}
                        </div>
                        {theme.usedBy.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {theme.usedBy.map(g => <Badge key={g} variant="outline" className="text-[10px] h-4 px-1">{g}</Badge>)}
                          </div>
                        ) : (
                          <p className="text-[11px] text-[#D1D5DB] italic">Not assigned</p>
                        )}
                        <div className="text-[11px] text-[#9CA3AF]">{theme.layout} · {theme.font}</div>
                        <div className="flex gap-1 pt-0.5">
                          <Button variant="outline" size="sm" className="flex-1 h-7 text-xs"
                            onClick={() => { setIsNewTheme(false); setEditingTheme(theme); }}>
                            <Edit className="w-3 h-3 mr-1" /> Edit
                          </Button>
                          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={() => {
                            const copy = { ...theme, id: `th-${Date.now()}`, name: `${theme.name} (copy)`, default: false, usedBy: [], membersCount: 0 };
                            setThemes(prev => [...prev, copy]);
                            toast.success("Theme duplicated");
                          }}><Copy className="w-3 h-3" /></Button>
                          {!theme.default && (
                            <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[#F04438]"
                              onClick={() => { setThemes(prev => prev.filter(t => t.id !== theme.id)); toast("Theme deleted"); }}>
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {!editingTheme && (
            <div className="flex justify-end">
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(2)}>
                Next: Assign to groups <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </div>
      )}

      {/* ─── Step 2: Assign to groups ─── */}
      {step === 2 && (
        <div className="space-y-6">
          <p className="text-sm text-[#6B7280] max-w-xl">Assign one theme per group. Members inherit their group's theme by default. Individual cards can be overridden later.</p>
          <div className="space-y-3">
            {groups.map(group => {
              const assignedTheme = themes.find(t => t.id === groupThemes[group.id]);
              return (
                <Card key={group.id} className="shadow-sm">
                  <CardContent className="p-4 flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-3 w-52 flex-shrink-0">
                      <div className="w-10 h-10 rounded-xl bg-[#F3F4F6] flex items-center justify-center text-xl">{group.icon}</div>
                      <div>
                        <p className="text-sm font-semibold text-[#111827]">{group.name}</p>
                        <p className="text-xs text-[#9CA3AF]">{group.members} members</p>
                      </div>
                    </div>
                    <div className="flex-1 min-w-[180px]">
                      <Select value={groupThemes[group.id] ?? "none"} onValueChange={val => assignThemeToGroup(group.id, val === "none" ? null : val)}>
                        <SelectTrigger><SelectValue placeholder="Select theme…" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none"><span className="text-[#9CA3AF] italic">No theme (use default)</span></SelectItem>
                          {themes.map(t => (
                            <SelectItem key={t.id} value={t.id}>
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: t.primaryColor }} />
                                {t.name}{t.default && <span className="text-[10px] text-[#D97706] ml-1">(default)</span>}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center gap-3 w-52 flex-shrink-0">
                      {assignedTheme ? (
                        <>
                          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: assignedTheme.primaryColor }}>
                            <Palette className="w-4 h-4 text-white/80" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#111827] truncate">{assignedTheme.name}</p>
                            <p className="text-[11px] text-[#9CA3AF]">{assignedTheme.layout}</p>
                          </div>
                          <Check className="w-4 h-4 text-[#10B981]" />
                        </>
                      ) : <p className="text-xs text-[#D1D5DB] italic">Uses default theme</p>}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}><ChevronLeft className="w-4 h-4 mr-2" /> Back</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(3)}>Next: Review <ChevronRight className="w-4 h-4 ml-2" /></Button>
          </div>
        </div>
      )}

      {/* ─── Step 3: Review ─── */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card className="shadow-sm">
              <CardHeader><CardTitle className="text-base flex items-center gap-2"><Star className="w-4 h-4 text-[#D97706]" />Default theme</CardTitle></CardHeader>
              <CardContent>
                <p className="text-xs text-[#6B7280] mb-3">Used by groups without an assigned theme.</p>
                <Select value={defaultTheme.id} onValueChange={setDefaultTheme}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {themes.map(t => (
                      <SelectItem key={t.id} value={t.id}>
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.primaryColor }} />
                          {t.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>
            <Card className="shadow-sm">
              <CardHeader><CardTitle className="text-base flex items-center gap-2"><Monitor className="w-4 h-4 text-[#1A56DB]" />Summary</CardTitle></CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Themes created</span>
                  <strong>{themes.length}</strong>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Groups assigned</span>
                  <strong>{groupsAssigned} / {groups.length}</strong>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Default theme</span>
                  <Badge className="bg-[#FEF3C7] text-[#D97706] border-0">{defaultTheme.name}</Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7280]">Unassigned groups</span>
                  <span className="text-[#6B7280]">{groups.length - groupsAssigned} (use default)</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-sm bg-[#ECFDF5] border-[#10B981]/30">
            <CardContent className="p-5 flex items-center gap-4">
              <CheckCircle2 className="w-10 h-10 text-[#10B981] flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#065F46]">Your business card themes are live</p>
                <p className="text-xs text-[#047857] mt-0.5">Team members will see their group's theme on their digital card. You can update themes and assignments anytime.</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}><ChevronLeft className="w-4 h-4 mr-2" /> Back</Button>
            <Button variant="outline" onClick={() => { setEditingTheme(null); setStep(1); }}>Edit themes or assignments</Button>
          </div>
        </div>
      )}
    </div>
  );
}

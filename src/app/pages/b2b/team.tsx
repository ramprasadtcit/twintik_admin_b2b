import { useState, useMemo } from "react";
import {
  Plus, Search, Mail, MoreHorizontal, Link2, QrCode, Copy, RefreshCw,
  Clock, CheckCircle2, XCircle, Send, Users, UserCheck, UserX, Layers,
  ChevronDown, ChevronRight, Eye, Edit2, Trash2, Shield, RotateCcw,
  Download, ExternalLink, Info,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "../../components/ui/table";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle,
} from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Separator } from "../../components/ui/separator";
import { Switch } from "../../components/ui/switch";
import { toast } from "sonner";

// ─── Types ─────────────────────────────────────────────────────────────────────

type MemberStatus = "Active" | "Pending" | "Inactive";
type MemberRole = "Account Admin" | "Agent Manager" | "Group Manager" | "Member";

type Member = {
  id: string;
  name: string;
  email: string;
  role: MemberRole;
  group: string;
  status: MemberStatus;
  uniqueSlug: string;       // e.g. "sarah-johnson-acme"
  cardUrl: string;          // full public URL
  onboardedAt: string | null;
  invitedAt: string;
  lastActive: string | null;
  onboardingDone: boolean;
};

const ORG_DOMAIN = "twintik.com";
const ORG_HANDLE = "acme";   // org-level prefix

function makeSlug(name: string, org: string) {
  return `${name.toLowerCase().replace(/\s+/g, "-")}-${org}`;
}
function makeCardUrl(slug: string) {
  return `https://${ORG_DOMAIN}/c/${slug}`;
}

// ─── Seed data ─────────────────────────────────────────────────────────────────

const seedMembers: Member[] = [
  { id: "1", name: "Sarah Johnson", email: "sarah.j@acme.com", role: "Account Admin", group: "Sales", status: "Active", uniqueSlug: "sarah-johnson-acme", cardUrl: makeCardUrl("sarah-johnson-acme"), onboardedAt: "2025-02-10", invitedAt: "2025-02-08", lastActive: "2026-03-08", onboardingDone: true },
  { id: "2", name: "Mike Chen",     email: "mike.c@acme.com",  role: "Agent Manager",  group: "Support", status: "Active", uniqueSlug: "mike-chen-acme", cardUrl: makeCardUrl("mike-chen-acme"), onboardedAt: "2025-02-15", invitedAt: "2025-02-12", lastActive: "2026-03-07", onboardingDone: true },
  { id: "3", name: "Emma Wilson",   email: "emma.w@acme.com",  role: "Member",         group: "Sales", status: "Active", uniqueSlug: "emma-wilson-acme", cardUrl: makeCardUrl("emma-wilson-acme"), onboardedAt: "2025-03-01", invitedAt: "2025-02-25", lastActive: "2026-03-06", onboardingDone: true },
  { id: "4", name: "David Lee",     email: "david.l@acme.com", role: "Group Manager",  group: "Marketing", status: "Pending", uniqueSlug: "david-lee-acme", cardUrl: makeCardUrl("david-lee-acme"), onboardedAt: null, invitedAt: "2026-03-07", lastActive: null, onboardingDone: false },
  { id: "5", name: "Lisa Anderson", email: "lisa.a@acme.com",  role: "Member",         group: "Support", status: "Pending", uniqueSlug: "lisa-anderson-acme", cardUrl: makeCardUrl("lisa-anderson-acme"), onboardedAt: null, invitedAt: "2026-03-08", lastActive: null, onboardingDone: false },
];

const GROUPS = ["Sales", "Marketing", "Support", "Engineering", "Executive", "Leadership"];
const ROLES: MemberRole[] = ["Member", "Group Manager", "Agent Manager", "Account Admin"];

// ─── QR placeholder ────────────────────────────────────────────────────────────
function QrCodePlaceholder({ url, size = 80 }: { url: string; size?: number }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        style={{ width: size, height: size }}
        className="rounded-lg border border-[#E5E7EB] bg-white flex items-center justify-center relative overflow-hidden"
      >
        {/* Decorative QR pattern */}
        <div className="grid grid-cols-5 gap-0.5 p-2 opacity-80">
          {Array.from({ length: 25 }).map((_, i) => {
            const corner = [0,1,5,6,18,19,23,24].includes(i);
            const finders = [2,3,7,10,11,14,17,21,22].includes(i);
            return (
              <div key={i} className={`rounded-sm ${corner || finders ? "bg-[#101828]" : "bg-transparent"}`}
                style={{ width: (size - 20) / 5, height: (size - 20) / 5 }} />
            );
          })}
        </div>
        <QrCode className="absolute inset-0 m-auto w-6 h-6 text-[#1A56DB]/20" />
      </div>
    </div>
  );
}

// ─── Onboarding status indicator ───────────────────────────────────────────────
function OnboardingBadge({ done, status }: { done: boolean; status: MemberStatus }) {
  if (status === "Inactive") return <Badge className="bg-[#F3F4F6] text-[#6B7280] border-0 gap-1"><XCircle className="w-3 h-3" />Inactive</Badge>;
  if (done) return <Badge className="bg-[#ECFDF5] text-[#047857] border-0 gap-1"><CheckCircle2 className="w-3 h-3" />Complete</Badge>;
  return <Badge className="bg-[#FFFBEB] text-[#B45309] border-0 gap-1"><Clock className="w-3 h-3" />Pending</Badge>;
}

// ─── URL chip ──────────────────────────────────────────────────────────────────
function UrlChip({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-1.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg px-2.5 py-1.5 text-xs font-mono text-[#374151] w-fit">
      <Link2 className="w-3 h-3 text-[#9CA3AF] flex-shrink-0" />
      <span className="truncate max-w-[220px]">{url}</span>
      <button onClick={() => { navigator.clipboard?.writeText(url); toast.success("URL copied"); }}
        className="text-[#9CA3AF] hover:text-[#1A56DB] ml-0.5 flex-shrink-0">
        <Copy className="w-3 h-3" />
      </button>
    </div>
  );
}

// ─── Role badge ────────────────────────────────────────────────────────────────
function RoleBadge({ role }: { role: string }) {
  const map: Record<string, string> = {
    "Account Admin": "bg-[#7F56D9] text-white",
    "Agent Manager": "bg-[#1A56DB] text-white",
    "Group Manager": "bg-[#2E90FA] text-white",
    "Member":        "bg-[#667085] text-white",
  };
  return <Badge className={`${map[role] ?? "bg-[#667085] text-white"} text-xs`}>{role}</Badge>;
}

// ─── Invite dialog ─────────────────────────────────────────────────────────────
function InviteDialog({
  open, onClose, onInvite,
}: { open: boolean; onClose: () => void; onInvite: (m: Omit<Member, "id">) => void }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", role: "Member" as MemberRole, group: "" });
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkEmails, setBulkEmails] = useState("");
  const [sendWelcome, setSendWelcome] = useState(true);
  const [allowCustomSlug, setAllowCustomSlug] = useState(false);
  const [customSlug, setCustomSlug] = useState("");

  const slug = allowCustomSlug && customSlug.trim()
    ? customSlug.trim().toLowerCase().replace(/\s+/g, "-")
    : makeSlug(form.name || "member", ORG_HANDLE);
  const cardUrl = makeCardUrl(slug);

  const reset = () => { setStep(1); setForm({ name: "", email: "", role: "Member", group: "" }); setBulkMode(false); setBulkEmails(""); setCustomSlug(""); setAllowCustomSlug(false); };
  const close = () => { reset(); onClose(); };

  const handleInvite = () => {
    if (!form.email.trim()) { toast.error("Email is required"); return; }
    const member: Omit<Member, "id"> = {
      name: form.name.trim() || form.email.split("@")[0],
      email: form.email.trim(),
      role: form.role,
      group: form.group,
      status: "Pending",
      uniqueSlug: slug,
      cardUrl,
      onboardedAt: null,
      invitedAt: new Date().toISOString().split("T")[0],
      lastActive: null,
      onboardingDone: false,
    };
    onInvite(member);
    toast.success(`Invite sent to ${form.email}`);
    close();
  };

  return (
    <Dialog open={open} onOpenChange={v => !v && close()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Invite team member</DialogTitle>
          <DialogDescription>An onboarding email with their unique card link and setup guide will be sent.</DialogDescription>
        </DialogHeader>

        {/* Step tabs */}
        <div className="flex gap-1 mb-4">
          {["Member details", "Card URL", "Options"].map((label, i) => (
            <button key={label} onClick={() => setStep(i + 1)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all
                ${step === i + 1 ? "bg-[#1A56DB] text-white" : step > i + 1 ? "bg-[#ECFDF5] text-[#047857]" : "bg-[#F3F4F6] text-[#9CA3AF]"}`}>
              {step > i + 1 ? <Check className="w-3 h-3 inline mr-1" /> : null}{label}
            </button>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-[#6B7280]">Add a single member or switch to bulk invite</p>
              <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                Single
                <Switch checked={bulkMode} onCheckedChange={setBulkMode} />
                Bulk
              </div>
            </div>

            {!bulkMode ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Full name</Label>
                    <Input placeholder="Jane Doe" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email <span className="text-red-500">*</span></Label>
                    <Input type="email" placeholder="jane@acme.com" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Role</Label>
                    <Select value={form.role} onValueChange={v => setForm(p => ({ ...p, role: v as MemberRole }))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Group</Label>
                    <Select value={form.group} onValueChange={v => setForm(p => ({ ...p, group: v }))}>
                      <SelectTrigger><SelectValue placeholder="Select group" /></SelectTrigger>
                      <SelectContent>{GROUPS.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
              </>
            ) : (
              <div className="space-y-1.5">
                <Label>Email addresses (one per line)</Label>
                <textarea
                  className="w-full border border-[#D0D5DD] rounded-lg text-sm p-2.5 resize-none h-24 focus:outline-none focus:ring-2 focus:ring-[#1A56DB]/20"
                  placeholder={"jane@acme.com\nmark@acme.com\namy@acme.com"}
                  value={bulkEmails}
                  onChange={e => setBulkEmails(e.target.value)}
                />
                <p className="text-xs text-[#9CA3AF]">{bulkEmails.split("\n").filter(Boolean).length} emails entered · All invited as Member role</p>
              </div>
            )}
            <div className="flex justify-end"><Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(2)}>Next <ChevronRight className="w-3.5 h-3.5 ml-1" /></Button></div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div className="p-3 bg-[#F0F9FF] rounded-lg border border-[#BAE6FD]">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-[#0284C7] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-[#0C4A6E]">How unique URLs work</p>
                  <p className="text-xs text-[#075985] mt-0.5">Each member gets a unique, permanent public card URL. When they tap their NFC card or share their QR code, this URL opens their personalised digital card.</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Auto-generated card URL</Label>
              <UrlChip url={cardUrl} />
              <p className="text-[11px] text-[#9CA3AF]">Based on name: <code className="bg-[#F3F4F6] px-1 rounded">{slug}</code></p>
            </div>

            <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
              <div>
                <p className="text-sm font-medium text-[#111827]">Customise URL slug</p>
                <p className="text-xs text-[#6B7280]">Override the auto-generated slug with a custom one</p>
              </div>
              <Switch checked={allowCustomSlug} onCheckedChange={setAllowCustomSlug} />
            </div>

            {allowCustomSlug && (
              <div className="space-y-1.5">
                <Label>Custom slug</Label>
                <div className="flex items-center border border-[#D0D5DD] rounded-lg overflow-hidden">
                  <span className="px-3 py-2 text-sm text-[#6B7280] bg-[#F9FAFB] border-r border-[#D0D5DD] whitespace-nowrap">twintik.com/c/</span>
                  <Input
                    className="border-0 rounded-none focus-visible:ring-0"
                    placeholder="jane-doe-sales"
                    value={customSlug}
                    onChange={e => setCustomSlug(e.target.value.replace(/[^a-z0-9-]/gi, "-").toLowerCase())}
                  />
                </div>
                <p className="text-[11px] text-[#9CA3AF]">Only letters, numbers, hyphens. This will be permanent.</p>
              </div>
            )}

            {/* QR preview */}
            <div className="flex items-center gap-4 p-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB]">
              <QrCodePlaceholder url={cardUrl} size={72} />
              <div>
                <p className="text-sm font-semibold text-[#111827]">QR code preview</p>
                <p className="text-xs text-[#6B7280] mt-0.5">Auto-generated from the card URL. Downloadable after member completes onboarding.</p>
                <p className="text-[11px] text-[#9CA3AF] mt-1">NFC chip will also be programmed with this URL</p>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(1)}><ChevronDown className="w-3.5 h-3.5 mr-1 rotate-90" />Back</Button>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setStep(3)}>Next <ChevronRight className="w-3.5 h-3.5 ml-1" /></Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
              <div>
                <p className="text-sm font-medium text-[#111827]">Send welcome email</p>
                <p className="text-xs text-[#6B7280]">Include onboarding guide, card URL, and setup instructions</p>
              </div>
              <Switch checked={sendWelcome} onCheckedChange={setSendWelcome} />
            </div>

            <div className="p-3 border border-[#E5E7EB] rounded-lg space-y-2">
              <p className="text-xs font-semibold text-[#374151] uppercase tracking-wide">Onboarding checklist (sent to member)</p>
              {[
                "Set up profile — name, title, photo",
                "Add contact details (phone, email, LinkedIn)",
                "Review and publish their digital card",
                "Download QR code & wallet card",
                "Order NFC card (optional)",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-[#6B7280]">
                  <div className="w-4 h-4 rounded-full border border-[#D1D5DB] flex items-center justify-center flex-shrink-0 text-[9px] font-bold text-[#9CA3AF]">{i + 1}</div>
                  {item}
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="p-3 bg-[#F9FAFB] rounded-lg border border-[#E5E7EB] space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-[#6B7280]">Name</span><span className="font-medium">{form.name || "—"}</span></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Email</span><span className="font-medium">{form.email}</span></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Role</span><RoleBadge role={form.role} /></div>
              <div className="flex justify-between"><span className="text-[#6B7280]">Group</span><span className="font-medium">{form.group || "—"}</span></div>
              <Separator />
              <div className="flex justify-between text-xs"><span className="text-[#6B7280]">Card URL</span><code className="text-[#1A56DB] truncate max-w-[200px]">{cardUrl}</code></div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={() => setStep(2)}><ChevronDown className="w-3.5 h-3.5 mr-1 rotate-90" />Back</Button>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleInvite}>
                <Send className="w-3.5 h-3.5 mr-2" />Send invite
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

// ─── Member URL drawer ─────────────────────────────────────────────────────────
function MemberUrlDrawer({ member, onClose }: { member: Member; onClose: () => void }) {
  return (
    <Dialog open onOpenChange={v => !v && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Avatar className="w-7 h-7">
              <AvatarFallback className="bg-[#1A56DB] text-white text-xs">
                {member.name.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            {member.name}'s card
          </DialogTitle>
          <DialogDescription>Unique card URL, QR code, and onboarding status</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-1">
          {/* Status */}
          <div className="flex items-center gap-2">
            <OnboardingBadge done={member.onboardingDone} status={member.status} />
            {!member.onboardingDone && member.status === "Pending" && (
              <span className="text-xs text-[#9CA3AF]">Invited {member.invitedAt}</span>
            )}
          </div>

          {/* URL */}
          <div className="space-y-2">
            <Label>Public card URL</Label>
            <UrlChip url={member.cardUrl} />
            <div className="flex gap-2 mt-1">
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5" onClick={() => window.open(member.cardUrl, "_blank")}>
                <ExternalLink className="w-3 h-3" /> Open card
              </Button>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5" onClick={() => { navigator.clipboard?.writeText(member.cardUrl); toast.success("URL copied"); }}>
                <Copy className="w-3 h-3" /> Copy URL
              </Button>
            </div>
          </div>

          <Separator />

          {/* QR Code */}
          <div className="flex items-center gap-5">
            <QrCodePlaceholder url={member.cardUrl} size={96} />
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#111827]">QR Code</p>
              <p className="text-xs text-[#6B7280]">Share this or download to print on materials. Also programmed on NFC card.</p>
              <Button variant="outline" size="sm" className="h-7 text-xs gap-1.5" onClick={() => toast.success("QR downloaded")}>
                <Download className="w-3 h-3" /> Download PNG
              </Button>
            </div>
          </div>

          <Separator />

          {/* Onboarding progress */}
          <div>
            <p className="text-xs font-semibold text-[#374151] uppercase tracking-wide mb-2">Onboarding steps</p>
            <div className="space-y-1.5">
              {[
                { label: "Invite sent",              done: true },
                { label: "Profile set up",           done: member.onboardingDone },
                { label: "Card published",           done: member.onboardingDone },
                { label: "QR code downloaded",       done: member.onboardingDone },
                { label: "NFC card ordered",         done: false },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-2 text-xs">
                  {item.done
                    ? <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] flex-shrink-0" />
                    : <div className="w-3.5 h-3.5 rounded-full border-2 border-[#D1D5DB] flex-shrink-0" />}
                  <span className={item.done ? "text-[#111827]" : "text-[#9CA3AF]"}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {member.status === "Pending" && (
            <Button variant="outline" size="sm" className="w-full gap-2 text-xs" onClick={() => { toast.success("Invite resent"); onClose(); }}>
              <RotateCcw className="w-3 h-3" /> Resend invite email
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

function Check({ className }: { className?: string }) {
  return <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 6l3 3 7-7" /></svg>;
}

export function B2BTeam() {
  const [members, setMembers] = useState<Member[]>(seedMembers);
  const [search, setSearch] = useState("");
  const [showInvite, setShowInvite] = useState(false);
  const [urlMember, setUrlMember] = useState<Member | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return members.filter(m => {
      const matchSearch = !q || m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q) || m.group.toLowerCase().includes(q);
      const matchTab = activeTab === "all" || (activeTab === "active" && m.status === "Active") || (activeTab === "pending" && m.status === "Pending");
      return matchSearch && matchTab;
    });
  }, [members, search, activeTab]);

  const stats = {
    total: members.length,
    active: members.filter(m => m.status === "Active").length,
    pending: members.filter(m => m.status === "Pending").length,
    onboarded: members.filter(m => m.onboardingDone).length,
  };

  const handleInvite = (m: Omit<Member, "id">) => {
    setMembers(prev => [...prev, { ...m, id: String(Date.now()) }]);
  };

  const resendInvite = (id: string) => {
    toast.success("Invite resent");
  };

  const revoke = (id: string) => {
    setMembers(prev => prev.filter(m => m.id !== id));
    toast("Member removed");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">Team members</h1>
          <p className="text-sm text-[#667085] mt-1">Invite members, manage roles, and track onboarding & card URLs</p>
        </div>
        <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => setShowInvite(true)}>
          <Plus className="w-4 h-4 mr-2" /> Invite member
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total members",  value: stats.total,     icon: Users,      color: "#1A56DB" },
          { label: "Active",         value: stats.active,    icon: UserCheck,  color: "#10B981" },
          { label: "Pending invite", value: stats.pending,   icon: Clock,      color: "#F59E0B" },
          { label: "Onboarded",      value: `${stats.onboarded}/${stats.total}`, icon: CheckCircle2, color: "#7F56D9" },
        ].map(s => (
          <Card key={s.label} className="shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.color + "15" }}>
                <s.icon className="w-4.5 h-4.5" style={{ color: s.color }} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">{s.label}</p>
                <p className="text-xl font-bold text-[#101828]">{s.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Onboarding info banner */}
      <div className="flex items-start gap-3 p-4 bg-[#F0F9FF] border border-[#BAE6FD] rounded-xl">
        <Info className="w-4 h-4 text-[#0284C7] mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-semibold text-[#0C4A6E]">How member onboarding works</p>
          <p className="text-xs text-[#075985] mt-0.5">
            When you invite a member, they receive an email with a unique card URL (e.g.{" "}
            <code className="bg-white/60 px-1 rounded">{ORG_DOMAIN}/c/jane-doe-acme</code>).
            They click the link, complete their profile, and their digital card goes live instantly.
            The same URL is embedded in their QR code and NFC card — it never changes.
          </p>
        </div>
      </div>

      {/* Table */}
      <Card className="shadow-sm">
        <CardHeader className="border-b border-[#E5E7EB] pb-4">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <Input placeholder="Search by name, email or group…" className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-1">
              {(["all", "active", "pending"] as const).map(t => (
                <button key={t} onClick={() => setActiveTab(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all
                    ${activeTab === t ? "bg-[#1A56DB] text-white" : "bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F9FAFB] hover:bg-[#F9FAFB]">
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">Member</TableHead>
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">Role · Group</TableHead>
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">Card URL</TableHead>
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">Onboarding</TableHead>
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide">Invited</TableHead>
                <TableHead className="text-[11px] font-medium text-[#667085] uppercase tracking-wide w-28">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(member => (
                <TableRow key={member.id} className="hover:bg-[#F9FAFB]">
                  <TableCell>
                    <Link to={`/b2b/team/${member.id}`} className="flex items-center gap-2.5">
                      <Avatar className="w-8 h-8 flex-shrink-0">
                        <AvatarFallback className="bg-[#1A56DB] text-white text-xs">
                          {member.name.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-[#101828] hover:underline">{member.name}</p>
                        <p className="text-xs text-[#9CA3AF]">{member.email}</p>
                      </div>
                    </Link>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <RoleBadge role={member.role} />
                      {member.group && <p className="text-xs text-[#9CA3AF]">{member.group}</p>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => setUrlMember(member)}
                      className="flex items-center gap-1.5 text-xs text-[#1A56DB] hover:underline font-mono bg-[#EFF6FF] px-2 py-1 rounded-lg"
                    >
                      <Link2 className="w-3 h-3" />
                      /c/{member.uniqueSlug.slice(0, 16)}{member.uniqueSlug.length > 16 ? "…" : ""}
                    </button>
                  </TableCell>
                  <TableCell>
                    <OnboardingBadge done={member.onboardingDone} status={member.status} />
                  </TableCell>
                  <TableCell className="text-xs text-[#9CA3AF]">{member.invitedAt}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="View card URL" onClick={() => setUrlMember(member)}>
                        <QrCode className="w-3.5 h-3.5" />
                      </Button>
                      <Link to={`/b2b/team/${member.id}`}>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="View profile">
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                      </Link>
                      {member.status === "Pending" && (
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[#F59E0B]" title="Resend invite" onClick={() => resendInvite(member.id)}>
                          <RotateCcw className="w-3.5 h-3.5" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[#F04438]" title="Remove" onClick={() => revoke(member.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10 text-sm text-[#9CA3AF]">No members found</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialogs */}
      <InviteDialog open={showInvite} onClose={() => setShowInvite(false)} onInvite={handleInvite} />
      {urlMember && <MemberUrlDrawer member={urlMember} onClose={() => setUrlMember(null)} />}
    </div>
  );
}

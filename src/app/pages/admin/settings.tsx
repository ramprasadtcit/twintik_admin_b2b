import { useState } from "react";
import { Settings, Users, Server, Flag, Mail, Shield, Plus, Copy, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "sonner";

const tabs = ["Admin Users", "Platform Config", "Feature Flags", "Email Templates", "Data & Compliance"];
const admins = [
  { id: "a1", name: "Super Admin", email: "admin@twintik.com", mfa: true, lastActive: "Just now" },
  { id: "a2", name: "Admin B", email: "admin-b@twintik.com", mfa: true, lastActive: "2 hours ago" },
  { id: "a3", name: "Admin C", email: "admin-c@twintik.com", mfa: false, lastActive: "3 days ago" },
];
const flags = [
  { id: "f1", name: "People Connect", description: "User discovery and networking feature", enabled: true },
  { id: "f2", name: "WhatsApp Integration", description: "WhatsApp Business channel for agents", enabled: true },
  { id: "f3", name: "NFC Ordering", description: "Allow users to order NFC cards", enabled: true },
  { id: "f4", name: "Agent Templates", description: "Pre-built agent configuration templates", enabled: true },
  { id: "f5", name: "MCP Server Support", description: "Model Context Protocol server integration", enabled: true },
  { id: "f6", name: "Bidirectional CRM Sync", description: "Two-way sync between TwinTik and CRM", enabled: false },
  { id: "f7", name: "Custom API Integration", description: "Allow agents to call custom REST APIs", enabled: true },
  { id: "f8", name: "Visual Flow Builder", description: "Drag-and-drop agent conversation flow editor", enabled: false },
];
const templates = [
  { id: "t1", name: "Welcome Email", subject: "Welcome to TwinTik!" },
  { id: "t2", name: "Invite Email", subject: "You've been invited to join {{org_name}}" },
  { id: "t3", name: "NFC Shipped", subject: "Your NFC card is on the way!" },
  { id: "t4", name: "Payment Receipt", subject: "Payment confirmation for {{plan_name}}" },
  { id: "t5", name: "Password Reset", subject: "Reset your TwinTik password" },
];

export function AdminSettings() {
  const [activeTab, setActiveTab] = useState("Admin Users");
  const [flagState, setFlagState] = useState(flags.map(f => f.enabled));
  return (
    <div className="space-y-6">
      <div><h1 className="text-[28px] font-bold text-[#101828]">Settings</h1><p className="text-sm text-[#667085] mt-1">Platform configuration and administration</p></div>
      <div className="flex gap-6">
        <div className="w-52 space-y-1">{tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${activeTab === t ? "bg-[#7F56D9]/10 text-[#7F56D9] font-medium" : "text-[#667085] hover:bg-[#F9FAFB]"}`}>{t}</button>
        ))}</div>
        <div className="flex-1">
          {activeTab === "Admin Users" && (
            <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">Admin Users</CardTitle><Button size="sm" onClick={() => toast("Opening admin invitation form")}><Plus className="w-4 h-4 mr-1" />Add Admin</Button></div></CardHeader>
              <CardContent><div className="space-y-3">{admins.map(a => (
                <div key={a.id} className="flex items-center justify-between p-4 rounded-lg border border-[#F2F4F7]">
                  <div className="flex items-center gap-3"><Avatar className="w-10 h-10"><AvatarFallback className="bg-[#7F56D9]/10 text-[#7F56D9]">{a.name[0]}</AvatarFallback></Avatar><div><p className="text-sm font-medium">{a.name}</p><p className="text-xs text-[#667085]">{a.email}</p></div></div>
                  <div className="flex items-center gap-4"><Badge className={a.mfa ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : "bg-[#F04438]/10 text-[#F04438] text-xs"}>{a.mfa ? "MFA Enabled" : "MFA Disabled"}</Badge><span className="text-xs text-[#667085]">{a.lastActive}</span><Button variant="outline" size="sm" onClick={() => toast(`Editing admin: ${a.name}`)}>Edit</Button></div>
                </div>
              ))}</div></CardContent></Card>
          )}
          {activeTab === "Platform Config" && (
            <Card><CardHeader><CardTitle className="text-base">Platform Configuration</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div><Label>Default Plan for New Orgs</Label><Select defaultValue="starter"><SelectTrigger className="mt-1"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="starter">Starter</SelectItem><SelectItem value="growth">Growth</SelectItem></SelectContent></Select></div>
                  <div><Label>Default B2C Plan</Label><Select defaultValue="free"><SelectTrigger className="mt-1"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="free">Free</SelectItem><SelectItem value="premium">Premium</SelectItem></SelectContent></Select></div>
                </div>
                <div><Label>SMTP Configuration</Label><div className="grid grid-cols-2 gap-4 mt-2"><Input placeholder="SMTP Host" defaultValue="smtp.sendgrid.net" /><Input placeholder="Port" defaultValue="587" /><Input placeholder="Username" defaultValue="apikey" /><Input placeholder="Password" type="password" defaultValue="SG.xxxxx" /><Input placeholder="From Email" defaultValue="no-reply@twintik.com" className="col-span-2" /></div></div>
                <Button onClick={() => toast.success("Platform configuration saved")}>Save Configuration</Button>
              </CardContent></Card>
          )}
          {activeTab === "Feature Flags" && (
            <Card><CardHeader><CardTitle className="text-base">Feature Flags</CardTitle></CardHeader>
              <CardContent><div className="space-y-3">{flags.map((f, i) => (
                <div key={f.id} className="flex items-center justify-between p-4 rounded-lg border border-[#F2F4F7]">
                  <div><p className="text-sm font-medium">{f.name}</p><p className="text-xs text-[#667085] mt-0.5">{f.description}</p></div>
                  <Switch checked={flagState[i]} onCheckedChange={(v) => { const n = [...flagState]; n[i] = v; setFlagState(n); }} />
                </div>
              ))}</div></CardContent></Card>
          )}
          {activeTab === "Email Templates" && (
            <Card><CardHeader><CardTitle className="text-base">Email Templates</CardTitle></CardHeader>
              <CardContent><div className="space-y-3">{templates.map(t => (
                <div key={t.id} className="flex items-center justify-between p-4 rounded-lg border border-[#F2F4F7] hover:bg-[#F9FAFB] cursor-pointer">
                  <div className="flex items-center gap-3"><Mail className="w-5 h-5 text-[#667085]" /><div><p className="text-sm font-medium">{t.name}</p><p className="text-xs text-[#667085]">Subject: {t.subject}</p></div></div>
                  <Button variant="outline" size="sm" onClick={() => toast(`Editing template: ${t.name}`)}>Edit Template</Button>
                </div>
              ))}</div></CardContent></Card>
          )}
          {activeTab === "Data & Compliance" && (
            <Card><CardHeader><CardTitle className="text-base">Data & Compliance</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div><Label>Conversation Log Retention</Label><Select defaultValue="1yr"><SelectTrigger className="mt-1 w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="30d">30 Days</SelectItem><SelectItem value="90d">90 Days</SelectItem><SelectItem value="1yr">1 Year</SelectItem><SelectItem value="forever">Forever</SelectItem></SelectContent></Select></div>
                <div><Label>Activity Log Retention</Label><Select defaultValue="1yr"><SelectTrigger className="mt-1 w-48"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="90d">90 Days</SelectItem><SelectItem value="1yr">1 Year</SelectItem><SelectItem value="forever">Forever</SelectItem></SelectContent></Select></div>
                <div className="flex gap-3"><Button variant="outline" onClick={() => toast.success("Exporting all user data")}>Export All User Data</Button><Button variant="outline" onClick={() => toast.success("Downloading DPA document")}>Download DPA</Button><Button variant="outline" onClick={() => toast.success("Manual backup triggered")}>Trigger Manual Backup</Button></div>
                <p className="text-xs text-[#667085]">Last backup: Mar 9, 2026 at 03:00 AM UTC</p>
              </CardContent></Card>
          )}
        </div>
      </div>
    </div>
  );
}

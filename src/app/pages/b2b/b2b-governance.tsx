import { useState } from "react";
import { toast } from "sonner";
import { Shield, Users, ScrollText, Lock, Key, CheckCircle2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Switch } from "../../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

const tabs = ["RBAC", "Audit Logs", "Guardrails", "SSO"];
const roles = [
  { name: "Account Admin", permissions: { Members: [true,true,true,true], Groups: [true,true,true,true], Cards: [true,true,true,true], Agents: [true,true,true,true], KB: [true,true,true,true], Leads: [true,true,true,true], Analytics: [true,false,false,false], Billing: [true,true,true,false], Settings: [true,true,true,true] }},
  { name: "Group Manager", permissions: { Members: [true,true,true,false], Groups: [true,true,true,false], Cards: [true,true,true,false], Agents: [true,true,true,false], KB: [true,true,false,false], Leads: [true,true,true,false], Analytics: [true,false,false,false], Billing: [false,false,false,false], Settings: [false,false,false,false] }},
  { name: "Agent Manager", permissions: { Members: [true,false,false,false], Groups: [true,false,false,false], Cards: [true,true,true,false], Agents: [true,true,true,true], KB: [true,true,true,true], Leads: [true,true,false,false], Analytics: [true,false,false,false], Billing: [false,false,false,false], Settings: [false,false,false,false] }},
  { name: "Member", permissions: { Members: [false,false,false,false], Groups: [true,false,false,false], Cards: [true,false,true,false], Agents: [true,false,false,false], KB: [false,false,false,false], Leads: [true,true,false,false], Analytics: [true,false,false,false], Billing: [false,false,false,false], Settings: [false,false,false,false] }},
];
const auditLogs = [
  { id: "al1", time: "Mar 9, 2:30 PM", actor: "Sarah Chen", role: "Admin", action: "Create", resource: "Agent: Sales Bot v2" },
  { id: "al2", time: "Mar 9, 1:15 PM", actor: "Mike Johnson", role: "Member", action: "Update", resource: "Digital Card" },
  { id: "al3", time: "Mar 9, 11:00 AM", actor: "System", role: "System", action: "Login", resource: "priya@nexgen.com" },
];
const perms = ["View", "Create", "Edit", "Delete"];

export function B2BGovernance() {
  const [activeTab, setActiveTab] = useState("RBAC");
  const [expandedRole, setExpandedRole] = useState("Account Admin");
  return (
    <div className="space-y-6">
      <div><h1 className="text-[28px] font-bold text-[#101828]">Governance</h1><p className="text-sm text-[#667085] mt-1">Manage roles, permissions, and compliance</p></div>
      <div className="flex gap-1 border-b border-[#D0D5DD]">{tabs.map(t => (<button key={t} onClick={() => setActiveTab(t)} className={`px-4 py-2.5 text-sm font-medium relative ${activeTab === t ? "text-[#1A56DB]" : "text-[#667085]"}`}>{t}{activeTab === t && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />}</button>))}</div>
      {activeTab === "RBAC" && (<div className="space-y-4">{roles.map(r => (
        <Card key={r.name}><CardContent className="p-0">
          <div className="flex items-center justify-between p-4 cursor-pointer" onClick={() => setExpandedRole(expandedRole === r.name ? "" : r.name)}><div className="flex items-center gap-3"><Shield className="w-5 h-5 text-[#1A56DB]" /><span className="text-sm font-semibold">{r.name}</span></div><Badge variant="outline" className="text-xs">{Object.values(r.permissions).flat().filter(Boolean).length} permissions</Badge></div>
          {expandedRole === r.name && (<div className="border-t border-[#F2F4F7] p-4"><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] py-2 px-3">Resource</th>{perms.map(p => <th key={p} className="text-center text-xs font-medium text-[#667085] py-2 px-3">{p}</th>)}</tr></thead>
            <tbody>{Object.entries(r.permissions).map(([res, vals]) => (<tr key={res} className="border-b border-[#F2F4F7]"><td className="py-2 px-3 text-sm">{res}</td>{vals.map((v, i) => <td key={i} className="text-center py-2 px-3">{v ? <CheckCircle2 className="w-4 h-4 text-[#12B76A] mx-auto" /> : <X className="w-4 h-4 text-[#D0D5DD] mx-auto" />}</td>)}</tr>))}</tbody></table></div>)}
        </CardContent></Card>
      ))}</div>)}
      {activeTab === "Audit Logs" && (<Card><CardContent className="p-4"><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Time</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Actor</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Action</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Resource</th></tr></thead><tbody>{auditLogs.map(l => (<tr key={l.id} className="border-b border-[#F2F4F7]"><td className="py-3 px-4 text-xs text-[#667085]">{l.time}</td><td className="py-3 px-4 text-sm">{l.actor} <Badge variant="outline" className="text-[10px] ml-1">{l.role}</Badge></td><td className="py-3 px-4"><Badge className={l.action === "Create" ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : l.action === "Update" ? "bg-[#1A56DB]/10 text-[#1A56DB] text-xs" : "bg-[#D0D5DD]/20 text-[#667085] text-xs"}>{l.action}</Badge></td><td className="py-3 px-4 text-sm">{l.resource}</td></tr>))}</tbody></table></CardContent></Card>)}
      {activeTab === "Guardrails" && (<Card><CardContent className="p-6 space-y-6"><div><Label>Blocked Keywords</Label><Input placeholder="Type and press Enter..." className="mt-1" /><div className="flex gap-1 mt-2"><Badge variant="secondary" className="text-xs">competitor<X className="w-3 h-3 ml-1 cursor-pointer" /></Badge><Badge variant="secondary" className="text-xs">pricing hack<X className="w-3 h-3 ml-1 cursor-pointer" /></Badge></div></div><div><Label>Required Disclaimer</Label><Textarea placeholder="Enter disclaimer text..." className="mt-1" defaultValue="I'm an AI assistant. For professional advice, please consult a qualified expert." /></div><div className="space-y-3"><Label>Content Filters</Label><div className="flex items-center justify-between py-2"><span className="text-sm">Profanity Filter</span><Switch defaultChecked /></div><div className="flex items-center justify-between py-2"><span className="text-sm">PII Detection</span><Switch defaultChecked /></div><div className="flex items-center justify-between py-2"><span className="text-sm">Competitor Mention Blocking</span><Switch /></div></div><Button onClick={() => toast.success("Guardrails saved successfully")}>Save Guardrails</Button></CardContent></Card>)}
      {activeTab === "SSO" && (<Card><CardContent className="p-6 space-y-4"><div><Label>Protocol</Label><div className="flex gap-4 mt-1"><label className="flex items-center gap-2 text-sm"><input type="radio" name="sso" defaultChecked />SAML 2.0</label><label className="flex items-center gap-2 text-sm"><input type="radio" name="sso" />OIDC</label></div></div><div><Label>Metadata URL</Label><div className="flex gap-2 mt-1"><Input placeholder="https://your-idp.com/metadata" className="flex-1" /><Button variant="outline" onClick={() => toast("Fetching metadata from IdP...")}>Fetch</Button></div></div><div><Label>Certificate</Label><Textarea placeholder="Paste your certificate here..." className="mt-1 font-mono text-xs" /></div><div className="flex items-center justify-between p-4 rounded-lg bg-[#F9FAFB]"><div><p className="text-sm font-medium">Enable SSO</p><p className="text-xs text-[#667085]">All members will be required to sign in via SSO</p></div><Switch /></div><Button onClick={() => toast("Testing SSO connection...")}>Test SSO Connection</Button></CardContent></Card>)}
    </div>
  );
}

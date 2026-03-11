import { useState } from "react";
import { useParams, Link } from "react-router";
import { toast } from "sonner";
import { ArrowLeft, Edit, Users, Bot, Building, TrendingUp, Plus, BarChart3, Shield, Settings, Mail, Folder } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const tabs = ["Overview", "Members", "Groups", "Agents", "Analytics", "Settings"];

const members = [
  { id: "m1", name: "Raj Patel",    email: "raj@nexgen.com",   role: "Admin",         status: "Active" },
  { id: "m2", name: "Priya Singh",  email: "priya@nexgen.com", role: "Agent Manager", status: "Active" },
  { id: "m3", name: "Amit Kumar",   email: "amit@nexgen.com",  role: "Member",        status: "Active" },
  { id: "m4", name: "Neha Sharma",  email: "neha@nexgen.com",  role: "Member",        status: "Invited" },
];
const groups = [
  { id: "g1", name: "Sales India",   members: 10, theme: "Corporate Blue" },
  { id: "g2", name: "Support India", members: 8,  theme: "Clean Minimal" },
  { id: "g3", name: "Leadership",    members: 4,  theme: "Midnight Navy" },
];
const agents = [
  { id: "a1", name: "Customer Support Bot", status: "Active",   conversations: 234 },
  { id: "a2", name: "Lead Qualifier",        status: "Active",   conversations: 189 },
  { id: "a3", name: "HR Assistant",          status: "Inactive", conversations: 45 },
];
const analyticsData = [
  { week: "W1", leads: 8,  conversations: 45 },
  { week: "W2", leads: 12, conversations: 67 },
  { week: "W3", leads: 10, conversations: 52 },
  { week: "W4", leads: 18, conversations: 89 },
];

export function SubOrgDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/sub-orgs"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Back</Button></Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="w-14 h-14">
              <AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-lg font-bold">NG</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#101828]">NexGen India</h1>
                <Badge className="bg-[#12B76A]/10 text-[#12B76A] text-xs">Active</Badge>
                <Badge variant="outline" className="text-xs font-mono">NGI</Badge>
              </div>
              <p className="text-sm text-[#667085] mt-1">25 members · 3 groups · 5 agents · Since Jan 2026</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => toast("Opening editor")}><Edit className="w-4 h-4 mr-1" />Edit</Button>
            <Button variant="outline" size="sm" className="text-[#F04438] border-[#F04438]/30" onClick={() => toast.error("Sub-org disabled")}>Disable</Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#E5E7EB]">
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2.5 text-sm font-medium relative transition-colors ${activeTab === t ? "text-[#1A56DB]" : "text-[#667085] hover:text-[#344054]"}`}>
            {t}
            {activeTab === t && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === "Overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-4 gap-4">
            <StatCard label="Members"        value="25" icon={Users}     accentColor="blue" />
            <StatCard label="Groups"         value="3"  icon={Building}  accentColor="blue" />
            <StatCard label="Agents"         value="5"  icon={Bot}       accentColor="blue" />
            <StatCard label="Leads This Month" value="48" icon={TrendingUp} accentColor="blue" trend={{ value: 15, isPositive: true }} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Card><CardContent className="p-4"><p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">Seat allocation</p><p className="text-2xl font-bold text-[#101828]">25 <span className="text-sm text-[#9CA3AF]">/ 50</span></p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">KB storage used</p><p className="text-2xl font-bold text-[#101828]">2.1 <span className="text-sm text-[#9CA3AF]">GB / 5 GB</span></p></CardContent></Card>
            <Card><CardContent className="p-4"><p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">API calls (month)</p><p className="text-2xl font-bold text-[#101828]">3,412 <span className="text-sm text-[#9CA3AF]">/ 20k</span></p></CardContent></Card>
          </div>
        </div>
      )}

      {/* Members */}
      {activeTab === "Members" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Members</CardTitle>
              <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Invite dialog opening…")}>
                <Mail className="w-3.5 h-3.5 mr-1.5" />Invite
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead><tr className="border-b border-[#F2F4F7]">
                {["Name","Email","Role","Status"].map(h => (
                  <th key={h} className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {members.map(m => (
                  <tr key={m.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8"><AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">{m.name[0]}</AvatarFallback></Avatar>
                        <p className="text-sm font-medium">{m.name}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{m.email}</td>
                    <td className="py-3 px-4"><Badge variant="outline" className="text-xs">{m.role}</Badge></td>
                    <td className="py-3 px-4">
                      <Badge className={m.status === "Active" ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : "bg-[#F79009]/10 text-[#F79009] text-xs"}>
                        {m.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Groups */}
      {activeTab === "Groups" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Groups</CardTitle>
              <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Create group in sub-org…")}>
                <Plus className="w-3.5 h-3.5 mr-1.5" />Create Group
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {groups.map(g => (
                <div key={g.id} className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
                      <Folder className="w-4 h-4 text-[#6B7280]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">{g.name}</p>
                      <p className="text-xs text-[#9CA3AF]">{g.members} members · Theme: {g.theme}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs" onClick={() => toast(`Viewing ${g.name}`)}>View</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Agents */}
      {activeTab === "Agents" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Agents</CardTitle>
              <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Create agent for this sub-org…")}>
                <Plus className="w-3.5 h-3.5 mr-1.5" />Create Agent
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {agents.map(a => (
                <div key={a.id} className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-[#1A56DB]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">{a.name}</p>
                      <p className="text-xs text-[#9CA3AF]">{a.conversations} conversations</p>
                    </div>
                  </div>
                  <Badge className={a.status === "Active" ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : "bg-[#D0D5DD]/20 text-[#6B7280] text-xs"}>
                    {a.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analytics */}
      {activeTab === "Analytics" && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <StatCard label="Total Leads" value="48" icon={TrendingUp} accentColor="blue" trend={{ value: 15, isPositive: true }} />
            <StatCard label="Conversations" value="253" icon={BarChart3} accentColor="blue" />
            <StatCard label="Conversion Rate" value="12.4%" icon={TrendingUp} accentColor="blue" />
          </div>
          <Card>
            <CardHeader><CardTitle className="text-base">Engagement over time</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={analyticsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" />
                  <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="leads" stroke="#1A56DB" strokeWidth={2} name="Leads" />
                  <Line type="monotone" dataKey="conversations" stroke="#7F56D9" strokeWidth={2} name="Conversations" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Settings */}
      {activeTab === "Settings" && (
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Settings className="w-4 h-4 text-[#6B7280]" />Sub-organisation settings</CardTitle></CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label>Name</Label><Input defaultValue="NexGen India" /></div>
              <div className="space-y-1.5"><Label>Internal code</Label><Input defaultValue="NGI" /></div>
              <div className="space-y-1.5"><Label>Seat allocation</Label><Input type="number" defaultValue={50} /></div>
              <div className="space-y-1.5"><Label>Admin email</Label><Input defaultValue="raj@nexgen.com" /></div>
            </div>
            <div className="space-y-3 pt-2">
              {[
                { label: "Inherit parent branding", desc: "Use parent org logos and colours", checked: true },
                { label: "Allow custom agents",     desc: "Sub-org can create its own agents", checked: true },
                { label: "Isolated data",           desc: "Members can only see their sub-org's data", checked: false },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-[#111827]">{s.label}</p>
                    <p className="text-xs text-[#9CA3AF]">{s.desc}</p>
                  </div>
                  <Switch defaultChecked={s.checked} onCheckedChange={() => toast("Setting updated")} />
                </div>
              ))}
            </div>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Sub-org settings saved")}>Save changes</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

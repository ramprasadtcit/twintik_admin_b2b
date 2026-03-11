import { useState } from "react";
import { Link } from "react-router";
import { Target, Search, Download, Filter, TrendingUp, Users, CheckCircle2, ArrowRight, Eye } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { toast } from "sonner";

const sourceData = [
  { name: "NFC", value: 35, color: "#1A56DB" }, { name: "QR", value: 25, color: "#7F56D9" },
  { name: "AI Chat", value: 20, color: "#12B76A" }, { name: "WhatsApp", value: 12, color: "#2E90FA" }, { name: "Web", value: 8, color: "#D0D5DD" },
];
const leads = [
  { id: "ld-1", name: "John Park", company: "Acme Inc", source: "NFC", capturedBy: "Sarah Chen", group: "Sales APAC", status: "Qualified", score: 85, date: "Mar 9, 2026", synced: true },
  { id: "ld-2", name: "Lisa Wang", company: "TechVentures", source: "QR", capturedBy: "Mike Johnson", group: "Sales Americas", status: "New", score: 62, date: "Mar 8, 2026", synced: false },
  { id: "ld-3", name: "Ahmed Hassan", company: "GlobalTech", source: "AI Chat", capturedBy: "Priya Singh", group: "Sales APAC", status: "Contacted", score: 71, date: "Mar 8, 2026", synced: true },
  { id: "ld-4", name: "Emma Davis", company: "StartupCo", source: "WhatsApp", capturedBy: "Sarah Chen", group: "Sales APAC", status: "Converted", score: 92, date: "Mar 7, 2026", synced: true },
  { id: "ld-5", name: "Carlos Rivera", company: "MediaGroup", source: "NFC", capturedBy: "David Kim", group: "Enterprise", status: "New", score: 45, date: "Mar 7, 2026", synced: false },
  { id: "ld-6", name: "Yuki Tanaka", company: "Digital Labs", source: "AI Chat", capturedBy: "Lisa Wong", group: "Sales APAC", status: "Qualified", score: 78, date: "Mar 6, 2026", synced: true },
];
const sourceColors: Record<string, string> = { NFC: "bg-[#1A56DB]/10 text-[#1A56DB]", QR: "bg-[#7F56D9]/10 text-[#7F56D9]", "AI Chat": "bg-[#12B76A]/10 text-[#12B76A]", WhatsApp: "bg-[#2E90FA]/10 text-[#2E90FA]", Web: "bg-[#D0D5DD]/20 text-[#667085]" };
const statusColors: Record<string, string> = { New: "bg-[#1A56DB]/10 text-[#1A56DB]", Contacted: "bg-[#F79009]/10 text-[#F79009]", Qualified: "bg-[#7F56D9]/10 text-[#7F56D9]", Converted: "bg-[#12B76A]/10 text-[#12B76A]" };
const scoreColor = (s: number) => s >= 70 ? "text-[#12B76A]" : s >= 40 ? "text-[#F79009]" : "text-[#F04438]";

export function Leads() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Leads & CRM</h1><p className="text-sm text-[#667085] mt-1">Track and manage captured leads</p></div><div className="flex gap-2"><Link to="/b2b/integrations"><Button variant="outline" size="sm">Configure CRM</Button></Link><Button variant="outline" size="sm" onClick={() => toast.success("Export started")}><Download className="w-4 h-4 mr-2" />Export</Button></div></div>
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Leads" value={leads.length} icon={Target} accentColor="blue" />
        <StatCard label="New This Week" value="4" icon={TrendingUp} accentColor="blue" trend={{ value: 23, isPositive: true }} />
        <StatCard label="Qualified" value={leads.filter(l => l.status === "Qualified").length} icon={Users} accentColor="blue" />
        <StatCard label="Converted" value={leads.filter(l => l.status === "Converted").length} icon={CheckCircle2} accentColor="blue" />
      </div>
      <div className="grid grid-cols-4 gap-6">
        <Card className="col-span-3">
          <div className="p-3 flex items-center gap-3 border-b border-[#F2F4F7]"><p className="text-sm font-medium px-1">Conversion Funnel:</p>
            {[{ label: "New", count: 2, color: "#1A56DB" }, { label: "Contacted", count: 1, color: "#F79009" }, { label: "Qualified", count: 2, color: "#7F56D9" }, { label: "Converted", count: 1, color: "#12B76A" }].map((s, i) => (
              <span key={s.label} className="flex items-center gap-1 text-xs"><span className="w-2 h-2 rounded-full" style={{ background: s.color }} />{s.label}: {s.count}{i < 3 && <ArrowRight className="w-3 h-3 text-[#D0D5DD] ml-1" />}</span>
            ))}
          </div>
        </Card>
        <Card><CardContent className="p-3"><ResponsiveContainer width="100%" height={80}><PieChart><Pie data={sourceData} cx="50%" cy="50%" innerRadius={20} outerRadius={35} dataKey="value">{sourceData.map((e, i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">All Leads</CardTitle><div className="flex gap-2"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" /><Input placeholder="Search..." className="pl-9 w-48 h-9" /></div><Select><SelectTrigger className="w-28 h-9"><SelectValue placeholder="Source" /></SelectTrigger><SelectContent><SelectItem value="all">All Sources</SelectItem><SelectItem value="nfc">NFC</SelectItem><SelectItem value="qr">QR</SelectItem><SelectItem value="ai">AI Chat</SelectItem></SelectContent></Select><Select><SelectTrigger className="w-28 h-9"><SelectValue placeholder="Status" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="new">New</SelectItem><SelectItem value="qualified">Qualified</SelectItem></SelectContent></Select></div></div></CardHeader>
        <CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Lead</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Source</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Captured By</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Group</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Status</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Score</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">CRM</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Actions</th></tr></thead>
          <tbody>{leads.map(l => (<tr key={l.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
            <td className="py-3 px-4"><div className="flex items-center gap-3"><Avatar className="w-8 h-8"><AvatarFallback className="bg-[#F2F4F7] text-[#667085] text-xs">{l.name.split(" ").map(n=>n[0]).join("")}</AvatarFallback></Avatar><div><p className="text-sm font-medium">{l.name}</p><p className="text-xs text-[#667085]">{l.company}</p></div></div></td>
            <td className="py-3 px-4"><Badge className={`text-[10px] ${sourceColors[l.source]}`}>{l.source}</Badge></td>
            <td className="py-3 px-4 text-sm">{l.capturedBy}</td>
            <td className="py-3 px-4"><Badge variant="outline" className="text-[10px]">{l.group}</Badge></td>
            <td className="py-3 px-4"><Badge className={`text-[10px] ${statusColors[l.status]}`}>{l.status}</Badge></td>
            <td className="py-3 px-4"><span className={`text-sm font-semibold ${scoreColor(l.score)}`}>{l.score}</span></td>
            <td className="py-3 px-4">{l.synced ? <CheckCircle2 className="w-4 h-4 text-[#12B76A]" /> : <span className="text-[#667085]">\u2014</span>}</td>
            <td className="py-3 px-4"><Link to={`/b2b/leads/${l.id}`}><Button variant="ghost" size="sm" className="h-7 text-xs"><Eye className="w-3 h-3 mr-1" />View</Button></Link></td>
          </tr>))}</tbody></table></CardContent></Card>
    </div>
  );
}

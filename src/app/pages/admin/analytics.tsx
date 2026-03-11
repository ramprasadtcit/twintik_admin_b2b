import { BarChart3, Users, Bot, MessageSquare, Target, Globe2, Download } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { toast } from "sonner";

const growthData = [
  { month: "Oct", users: 1800, orgs: 35 }, { month: "Nov", users: 2200, orgs: 42 }, { month: "Dec", users: 2800, orgs: 51 },
  { month: "Jan", users: 3400, orgs: 58 }, { month: "Feb", users: 4100, orgs: 67 }, { month: "Mar", users: 4800, orgs: 78 },
];
const conversationData = [
  { week: "W1", conversations: 4200 }, { week: "W2", conversations: 4800 }, { week: "W3", conversations: 5100 },
  { week: "W4", conversations: 5600 }, { week: "W5", conversations: 6200 }, { week: "W6", conversations: 6800 },
];
const modelUsage = [
  { name: "GPT-4o", value: 45, color: "#1A56DB" }, { name: "Claude 3.5", value: 28, color: "#7F56D9" },
  { name: "Gemini 1.5", value: 15, color: "#12B76A" }, { name: "GPT-4o-mini", value: 8, color: "#F79009" }, { name: "Other", value: 4, color: "#D0D5DD" },
];
const topOrgs = [
  { rank: 1, name: "Acme Corp", conversations: 12400, leads: 890, shares: 3200 },
  { rank: 2, name: "TechStart", conversations: 8900, leads: 620, shares: 2100 },
  { rank: 3, name: "NexGen Solutions", conversations: 6700, leads: 480, shares: 1800 },
  { rank: 4, name: "DesignCo", conversations: 5200, leads: 340, shares: 1500 },
  { rank: 5, name: "MediaGroup", conversations: 4100, leads: 280, shares: 1200 },
];

export function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Platform Analytics</h1><p className="text-sm text-[#667085] mt-1">Platform-wide metrics and insights</p></div><div className="flex gap-3"><Select defaultValue="30d"><SelectTrigger className="w-32 h-9"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem><SelectItem value="90d">Last 90 days</SelectItem><SelectItem value="1yr">Last Year</SelectItem></SelectContent></Select><Button variant="outline" onClick={() => toast.success("Exporting analytics report")}><Download className="w-4 h-4 mr-2" />Export</Button></div></div>
      <div className="grid grid-cols-3 gap-4 lg:grid-cols-6">
        <StatCard label="Total Users" value="4,800" icon={Users} accentColor="purple" trend={{ value: 17, isPositive: true }} />
        <StatCard label="MAU" value="3,200" icon={Users} accentColor="purple" trend={{ value: 12, isPositive: true }} />
        <StatCard label="DAU" value="890" icon={Users} accentColor="purple" trend={{ value: 8, isPositive: true }} />
        <StatCard label="Active Agents" value="156" icon={Bot} accentColor="purple" trend={{ value: 22, isPositive: true }} />
        <StatCard label="Conversations" value="28.4K" icon={MessageSquare} accentColor="purple" trend={{ value: 15, isPositive: true }} />
        <StatCard label="Leads Captured" value="2,340" icon={Target} accentColor="purple" trend={{ value: 19, isPositive: true }} />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <Card><CardHeader><CardTitle className="text-base">User & Org Growth</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={240}><LineChart data={growthData}><CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis yAxisId="left" tick={{ fontSize: 12 }} /><YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} /><Tooltip /><Legend /><Line yAxisId="left" type="monotone" dataKey="users" stroke="#1A56DB" strokeWidth={2} name="B2C Users" /><Line yAxisId="right" type="monotone" dataKey="orgs" stroke="#7F56D9" strokeWidth={2} name="Organizations" /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">Conversation Volume</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={240}><BarChart data={conversationData}><CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" /><XAxis dataKey="week" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Bar dataKey="conversations" fill="#1A56DB" radius={[4,4,0,0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-2"><CardHeader><CardTitle className="text-base">Top Organizations</CardTitle></CardHeader><CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-2 px-3">#</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-2 px-3">Organization</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-2 px-3">Conversations</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-2 px-3">Leads</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-2 px-3">Shares</th></tr></thead><tbody>{topOrgs.map(o => (<tr key={o.rank} className="border-b border-[#F2F4F7]"><td className="py-2 px-3 text-sm font-medium">{o.rank <= 3 ? ["🥇","🥈","🥉"][o.rank-1] : o.rank}</td><td className="py-2 px-3 text-sm font-medium">{o.name}</td><td className="py-2 px-3 text-sm text-right">{o.conversations.toLocaleString()}</td><td className="py-2 px-3 text-sm text-right">{o.leads}</td><td className="py-2 px-3 text-sm text-right">{o.shares.toLocaleString()}</td></tr>))}</tbody></table></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">Model Usage</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={240}><PieChart><Pie data={modelUsage} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>{modelUsage.map((e,i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></CardContent></Card>
      </div>
    </div>
  );
}

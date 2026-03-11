import { BarChart3, Target, CreditCard, MessageSquare, Clock, Download, TrendingUp } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { toast } from "sonner";

const engagementData = [
  { week: "W1", leads: 12, shares: 45, conversations: 89 }, { week: "W2", leads: 18, shares: 52, conversations: 112 },
  { week: "W3", leads: 15, shares: 48, conversations: 95 }, { week: "W4", leads: 22, shares: 61, conversations: 134 },
];
const groupData = [
  { name: "Sales APAC", leads: 48 }, { name: "Enterprise", leads: 32 }, { name: "Sales Americas", leads: 28 }, { name: "Support", leads: 15 },
];
const leaderboard = [
  { rank: 1, name: "Sarah Chen", leads: 24, shares: 89, conversations: 156 },
  { rank: 2, name: "Mike Johnson", leads: 18, shares: 72, conversations: 134 },
  { rank: 3, name: "Priya Singh", leads: 15, shares: 65, conversations: 98 },
  { rank: 4, name: "David Kim", leads: 12, shares: 58, conversations: 87 },
  { rank: 5, name: "Lisa Wong", leads: 10, shares: 45, conversations: 76 },
];

export function B2BAnalytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Analytics</h1><p className="text-sm text-[#667085] mt-1">Organization-wide performance metrics</p></div>
        <div className="flex gap-3"><Select defaultValue="30d"><SelectTrigger className="w-32 h-9"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="7d">7 Days</SelectItem><SelectItem value="30d">30 Days</SelectItem><SelectItem value="90d">90 Days</SelectItem></SelectContent></Select><Select defaultValue="all"><SelectTrigger className="w-40 h-9"><SelectValue placeholder="Scope" /></SelectTrigger><SelectContent><SelectItem value="all">Entire Org</SelectItem><SelectItem value="apac">NexGen APAC</SelectItem><SelectItem value="india">NexGen India</SelectItem></SelectContent></Select><Button variant="outline" onClick={() => toast.success("Export started")}><Download className="w-4 h-4 mr-2" />Export</Button></div></div>
      <div className="grid grid-cols-5 gap-4">
        <StatCard label="Total Leads" value="123" icon={Target} accentColor="blue" trend={{ value: 18, isPositive: true }} />
        <StatCard label="Card Shares" value="892" icon={CreditCard} accentColor="blue" trend={{ value: 12, isPositive: true }} />
        <StatCard label="Conversations" value="2,341" icon={MessageSquare} accentColor="blue" trend={{ value: 22, isPositive: true }} />
        <StatCard label="Conversion Rate" value="14.2%" icon={TrendingUp} accentColor="blue" trend={{ value: 3.1, isPositive: true }} />
        <StatCard label="Avg Response" value="1.2s" icon={Clock} accentColor="blue" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <Card><CardHeader><CardTitle className="text-base">Engagement Over Time</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={240}><LineChart data={engagementData}><CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" /><XAxis dataKey="week" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Legend /><Line type="monotone" dataKey="leads" stroke="#1A56DB" strokeWidth={2} name="Leads" /><Line type="monotone" dataKey="shares" stroke="#7F56D9" strokeWidth={2} name="Shares" /><Line type="monotone" dataKey="conversations" stroke="#12B76A" strokeWidth={2} name="Conversations" /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">Leads by Group</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={240}><BarChart data={groupData} layout="vertical"><CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" /><XAxis type="number" tick={{ fontSize: 12 }} /><YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={100} /><Tooltip /><Bar dataKey="leads" fill="#1A56DB" radius={[0,4,4,0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card><CardHeader><CardTitle className="text-base">Employee Leaderboard</CardTitle></CardHeader><CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">#</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Member</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-3 px-4">Leads</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-3 px-4">Shares</th><th className="text-right text-xs font-medium text-[#667085] uppercase py-3 px-4">Conversations</th></tr></thead>
        <tbody>{leaderboard.map(m => (<tr key={m.rank} className="border-b border-[#F2F4F7]"><td className="py-3 px-4 text-sm font-medium">{m.rank <= 3 ? ["\u{1F947}","\u{1F948}","\u{1F949}"][m.rank-1] : m.rank}</td><td className="py-3 px-4 text-sm font-medium">{m.name}</td><td className="py-3 px-4 text-sm text-right">{m.leads}</td><td className="py-3 px-4 text-sm text-right">{m.shares}</td><td className="py-3 px-4 text-sm text-right">{m.conversations}</td></tr>))}</tbody></table></CardContent></Card>
    </div>
  );
}

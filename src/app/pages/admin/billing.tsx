import { DollarSign, TrendingUp, Users, CreditCard, Download } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";
import { toast } from "sonner";

const planData = [
  { name: "Enterprise", value: 42000, color: "#7F56D9" },
  { name: "Growth", value: 28000, color: "#1A56DB" },
  { name: "Starter", value: 12000, color: "#2E90FA" },
  { name: "B2C Premium", value: 8000, color: "#12B76A" },
];
const revenueData = [
  { month: "Oct", revenue: 72000 }, { month: "Nov", revenue: 78000 }, { month: "Dec", revenue: 82000 },
  { month: "Jan", revenue: 85000 }, { month: "Feb", revenue: 88000 }, { month: "Mar", revenue: 90000 },
];
const subscribers = [
  { id: "s1", type: "org", name: "Acme Corp", plan: "Enterprise", amount: "$2,499", status: "Active", renewal: "Apr 15, 2026" },
  { id: "s2", type: "org", name: "TechStart", plan: "Growth", amount: "$499", status: "Active", renewal: "Apr 1, 2026" },
  { id: "s3", type: "org", name: "DesignCo", plan: "Growth", amount: "$499", status: "Past Due", renewal: "Mar 1, 2026" },
  { id: "s4", type: "org", name: "NexGen Solutions", plan: "Starter", amount: "$99", status: "Trial", renewal: "Mar 25, 2026" },
  { id: "s5", type: "user", name: "John Smith", plan: "B2C Premium", amount: "$9.99", status: "Active", renewal: "Apr 10, 2026" },
  { id: "s6", type: "user", name: "Maria Garcia", plan: "B2C Premium", amount: "$9.99", status: "Cancelled", renewal: "\u2014" },
];
const statusColors: Record<string, string> = { Active: "bg-[#12B76A]/10 text-[#12B76A]", "Past Due": "bg-[#F04438]/10 text-[#F04438]", Trial: "bg-[#F79009]/10 text-[#F79009]", Cancelled: "bg-[#D0D5DD]/20 text-[#667085]" };

export function AdminBilling() {
  const pastDue = subscribers.filter(s => s.status === "Past Due");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Subscriptions & Revenue</h1><p className="text-sm text-[#667085] mt-1">Platform-wide billing management</p></div></div>
      {pastDue.length > 0 && <div className="bg-[#F04438]/5 border border-[#F04438]/20 rounded-lg p-4 flex items-center justify-between"><div className="flex items-center gap-3"><CreditCard className="w-5 h-5 text-[#F04438]" /><span className="text-sm font-medium text-[#F04438]">{pastDue.length} accounts past due</span></div><Button variant="outline" size="sm" className="text-[#F04438] border-[#F04438]/30" onClick={() => toast("Filtering overdue accounts")}>View Overdue</Button></div>}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="MRR" value="$90,000" icon={DollarSign} accentColor="purple" trend={{ value: 8.2, isPositive: true }} />
        <StatCard label="ARR" value="$1,080,000" icon={TrendingUp} accentColor="purple" trend={{ value: 8.2, isPositive: true }} />
        <StatCard label="Churn Rate" value="2.1%" icon={Users} accentColor="purple" trend={{ value: 0.3, isPositive: false }} />
        <StatCard label="ARPU" value="$47" icon={DollarSign} accentColor="purple" trend={{ value: 5, isPositive: true }} />
      </div>
      <div className="grid grid-cols-3 gap-6">
        <Card className="col-span-2"><CardHeader><CardTitle className="text-base">Revenue Trend</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={220}><LineChart data={revenueData}><CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" /><XAxis dataKey="month" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} /><Tooltip /><Line type="monotone" dataKey="revenue" stroke="#7F56D9" strokeWidth={2} dot={false} /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><CardHeader><CardTitle className="text-base">Revenue by Plan</CardTitle></CardHeader><CardContent><ResponsiveContainer width="100%" height={220}><PieChart><Pie data={planData} cx="50%" cy="50%" outerRadius={70} dataKey="value" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`}>{planData.map((e,i) => <Cell key={i} fill={e.color} />)}</Pie><Tooltip formatter={(v: number) => `$${v.toLocaleString()}`} /></PieChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">Subscribers</CardTitle><Button variant="outline" size="sm" onClick={() => toast.success("Exporting subscriber data")}><Download className="w-4 h-4 mr-2" />Export</Button></div></CardHeader>
        <CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Name</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Plan</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Amount</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Status</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Next Renewal</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Actions</th></tr></thead>
          <tbody>{subscribers.map(s => (
            <tr key={s.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
              <td className="py-3 px-4"><div className="flex items-center gap-2"><Badge variant="outline" className="text-[10px]">{s.type === "org" ? "ORG" : "B2C"}</Badge><span className="text-sm font-medium">{s.name}</span></div></td>
              <td className="py-3 px-4"><Badge variant="secondary" className="text-xs">{s.plan}</Badge></td>
              <td className="py-3 px-4 text-sm">{s.amount}/mo</td>
              <td className="py-3 px-4"><Badge className={`text-xs ${statusColors[s.status]}`}>{s.status}</Badge></td>
              <td className="py-3 px-4 text-sm text-[#667085]">{s.renewal}</td>
              <td className="py-3 px-4"><Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => toast(`Managing subscription: ${s.name}`)}>Manage</Button></td>
            </tr>
          ))}</tbody></table></CardContent></Card>
    </div>
  );
}

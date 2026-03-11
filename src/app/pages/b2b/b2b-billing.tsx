import { toast } from "sonner";
import { DollarSign, CreditCard, Download, CheckCircle2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Progress } from "../../components/ui/progress";

const usage = [
  { label: "Seats", used: 47, limit: 100, unit: "members" },
  { label: "Agents", used: 12, limit: 25, unit: "agents" },
  { label: "KB Storage", used: 2.4, limit: 10, unit: "GB" },
  { label: "API Calls", used: 8420, limit: 50000, unit: "calls/mo" },
  { label: "NFC Cards", used: 23, limit: 50, unit: "cards" },
];
const invoices = [
  { id: "inv-1", date: "Mar 1, 2026", number: "INV-2026-003", amount: "$2,499.00", status: "Paid" },
  { id: "inv-2", date: "Feb 1, 2026", number: "INV-2026-002", amount: "$2,499.00", status: "Paid" },
  { id: "inv-3", date: "Jan 1, 2026", number: "INV-2026-001", amount: "$2,499.00", status: "Paid" },
];
const plans = [
  { name: "Starter", price: "$99/mo", features: ["10 seats", "3 agents", "1 GB storage", "Email support"], current: false },
  { name: "Growth", price: "$499/mo", features: ["50 seats", "15 agents", "5 GB storage", "Priority support", "CRM integration"], current: false },
  { name: "Enterprise", price: "$2,499/mo", features: ["100 seats", "25 agents", "10 GB storage", "24/7 support", "All integrations", "SSO", "Custom branding"], current: true },
];

export function B2BBilling() {
  return (
    <div className="space-y-6">
      <div><h1 className="text-[28px] font-bold text-[#101828]">Billing & Subscriptions</h1><p className="text-sm text-[#667085] mt-1">Manage your plan and payment</p></div>
      <Card><CardContent className="p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-medium text-[#667085] uppercase tracking-wide">Current Plan</p><div className="flex items-center gap-2 mt-1"><h2 className="text-2xl font-bold text-[#101828]">Enterprise</h2><Badge className="bg-[#7F56D9]/10 text-[#7F56D9]">Active</Badge></div><p className="text-sm text-[#667085] mt-1">$2,499/month \u00B7 Renews Apr 1, 2026</p></div><Button variant="outline" onClick={() => toast("Plan change options loading...")}>Change Plan</Button></div>
        <div className="grid grid-cols-5 gap-4 mt-6">{usage.map(u => { const pct = (u.used / u.limit) * 100; return (
          <div key={u.label}><div className="flex justify-between mb-1"><span className="text-xs text-[#667085]">{u.label}</span><span className="text-xs font-medium">{u.used}/{u.limit}</span></div><Progress value={pct} className="h-2" /><p className="text-[10px] text-[#667085] mt-0.5">{u.unit}</p></div>
        )})}</div></CardContent></Card>
      <Card><CardHeader><CardTitle className="text-base">Plan Comparison</CardTitle></CardHeader><CardContent><div className="grid grid-cols-3 gap-4">{plans.map(p => (
        <div key={p.name} className={`rounded-lg border-2 p-5 ${p.current ? "border-[#1A56DB]" : "border-[#D0D5DD]"}`}>{p.current && <Badge className="bg-[#1A56DB] text-white text-xs mb-2">Current Plan</Badge>}<h3 className="text-lg font-bold">{p.name}</h3><p className="text-xl font-bold text-[#1A56DB] mt-1">{p.price}</p>
          <div className="mt-4 space-y-2">{p.features.map(f => (<div key={f} className="flex items-center gap-2 text-sm"><CheckCircle2 className="w-4 h-4 text-[#12B76A]" />{f}</div>))}</div>
          {!p.current && <Button variant="outline" className="w-full mt-4" onClick={() => toast(`Upgrading to ${p.name} plan...`)}>Upgrade</Button>}
        </div>
      ))}</div></CardContent></Card>
      <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">Invoice History</CardTitle><Button variant="outline" size="sm" onClick={() => toast.success("Downloading all invoices...")}><Download className="w-4 h-4 mr-2" />Download All</Button></div></CardHeader>
        <CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Date</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Invoice</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Amount</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Status</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">PDF</th></tr></thead>
          <tbody>{invoices.map(i => (<tr key={i.id} className="border-b border-[#F2F4F7]"><td className="py-3 px-4 text-sm">{i.date}</td><td className="py-3 px-4 text-sm font-mono">{i.number}</td><td className="py-3 px-4 text-sm font-medium">{i.amount}</td><td className="py-3 px-4"><Badge className="bg-[#12B76A]/10 text-[#12B76A] text-xs">{i.status}</Badge></td><td className="py-3 px-4"><Button variant="ghost" size="sm" className="h-7 text-xs" onClick={() => toast.success(`Downloading ${i.number}.pdf`)}><Download className="w-3 h-3" /></Button></td></tr>))}</tbody></table></CardContent></Card>
      <Card><CardHeader><CardTitle className="text-base">Payment Method</CardTitle></CardHeader><CardContent><div className="flex items-center justify-between"><div className="flex items-center gap-3"><CreditCard className="w-8 h-8 text-[#667085]" /><div><p className="text-sm font-medium">Visa ending in 4242</p><p className="text-xs text-[#667085]">Expires 12/2027</p></div></div><Button variant="outline" size="sm" onClick={() => toast("Opening payment method update form...")}>Update Card</Button></div></CardContent></Card>
    </div>
  );
}

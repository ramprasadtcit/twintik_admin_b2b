import { useState } from "react";
import { HeadphonesIcon, Search, Plus, MessageSquare, Clock, ThumbsUp, AlertCircle, Send, X } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { toast } from "sonner";

const tickets = [
  { id: "TK-001", subject: "Agent not responding to queries", requester: "Sarah Chen", org: "Acme Corp", priority: "High", status: "Open", assigned: "Admin A", created: "Mar 7, 2026" },
  { id: "TK-002", subject: "NFC card not working after delivery", requester: "John Park", org: "TechStart", priority: "Medium", status: "In Progress", assigned: "Admin B", created: "Mar 6, 2026" },
  { id: "TK-003", subject: "How to connect HubSpot CRM", requester: "Maria Garcia", org: "B2C", priority: "Low", status: "Open", assigned: "Unassigned", created: "Mar 8, 2026" },
  { id: "TK-004", subject: "Billing discrepancy on last invoice", requester: "David Kim", org: "NexGen Solutions", priority: "Urgent", status: "Open", assigned: "Admin A", created: "Mar 9, 2026" },
  { id: "TK-005", subject: "Request to increase agent limit", requester: "Lisa Wong", org: "DesignCo", priority: "Low", status: "Resolved", assigned: "Admin B", created: "Mar 5, 2026" },
];
const priorityColors: Record<string, string> = { Low: "bg-[#2E90FA]/10 text-[#2E90FA]", Medium: "bg-[#F79009]/10 text-[#F79009]", High: "bg-orange-100 text-orange-600", Urgent: "bg-[#F04438]/10 text-[#F04438]" };
const statusColors: Record<string, string> = { Open: "bg-[#1A56DB]/10 text-[#1A56DB]", "In Progress": "bg-[#F79009]/10 text-[#F79009]", Resolved: "bg-[#12B76A]/10 text-[#12B76A]", Closed: "bg-[#D0D5DD]/20 text-[#667085]" };

const threadMessages = [
  { id: "m1", sender: "Sarah Chen", role: "requester", text: "Our Sales Bot agent stopped responding to customer queries about 2 hours ago. It was working fine before.", time: "Mar 7, 10:30 AM" },
  { id: "m2", sender: "Admin A", role: "admin", text: "Hi Sarah, I'm looking into this now. Can you tell me if you made any recent changes to the agent's configuration?", time: "Mar 7, 10:45 AM" },
  { id: "m3", sender: "Sarah Chen", role: "requester", text: "We updated the knowledge base yesterday with new product docs. Could that have caused it?", time: "Mar 7, 11:00 AM" },
];

export function AdminSupport() {
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const selected = tickets.find(t => t.id === selectedTicket);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Support Tickets</h1><p className="text-sm text-[#667085] mt-1">Manage customer support requests</p></div><Button onClick={() => toast("Opening ticket creation form")}><Plus className="w-4 h-4 mr-2" />Create Ticket</Button></div>
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Open Tickets" value={tickets.filter(t => t.status === "Open").length} icon={AlertCircle} accentColor="purple" />
        <StatCard label="In Progress" value={tickets.filter(t => t.status === "In Progress").length} icon={MessageSquare} accentColor="purple" />
        <StatCard label="Avg Resolution" value="4.2h" icon={Clock} accentColor="purple" />
        <StatCard label="Satisfaction" value="4.6/5" icon={ThumbsUp} accentColor="purple" />
      </div>
      <div className="flex gap-6">
        <Card className="flex-1"><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">Tickets</CardTitle><div className="flex gap-2"><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" /><Input placeholder="Search..." className="pl-9 w-48 h-9" /></div><Select><SelectTrigger className="w-28 h-9"><SelectValue placeholder="Status" /></SelectTrigger><SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="open">Open</SelectItem></SelectContent></Select></div></div></CardHeader>
          <CardContent><div className="space-y-2">{tickets.map(t => (
            <div key={t.id} onClick={() => setSelectedTicket(t.id)} className={`p-4 rounded-lg border cursor-pointer transition-colors ${selectedTicket === t.id ? "border-[#1A56DB] bg-[#1A56DB]/5" : "border-[#F2F4F7] hover:bg-[#F9FAFB]"}`}>
              <div className="flex items-center justify-between mb-2"><span className="text-xs font-mono text-[#667085]">{t.id}</span><Badge className={`text-[10px] ${priorityColors[t.priority]}`}>{t.priority}</Badge></div>
              <p className="text-sm font-medium text-[#101828] mb-1">{t.subject}</p>
              <div className="flex items-center justify-between"><span className="text-xs text-[#667085]">{t.requester} \u00B7 {t.org}</span><Badge className={`text-[10px] ${statusColors[t.status]}`}>{t.status}</Badge></div>
            </div>
          ))}</div></CardContent></Card>

        {selected ? (
          <Card className="w-[480px] flex flex-col"><CardHeader className="border-b">
            <div className="flex items-center justify-between"><div><CardTitle className="text-base">{selected.subject}</CardTitle><p className="text-xs text-[#667085] mt-1">{selected.id} \u00B7 Opened {selected.created}</p></div><Button variant="ghost" size="sm" onClick={() => setSelectedTicket(null)}><X className="w-4 h-4" /></Button></div>
            <div className="flex gap-2 mt-3"><Select defaultValue={selected.priority}><SelectTrigger className="w-28 h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Low">Low</SelectItem><SelectItem value="Medium">Medium</SelectItem><SelectItem value="High">High</SelectItem><SelectItem value="Urgent">Urgent</SelectItem></SelectContent></Select><Select defaultValue={selected.status}><SelectTrigger className="w-28 h-8 text-xs"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="Open">Open</SelectItem><SelectItem value="In Progress">In Progress</SelectItem><SelectItem value="Resolved">Resolved</SelectItem><SelectItem value="Closed">Closed</SelectItem></SelectContent></Select></div>
          </CardHeader>
          <CardContent className="flex-1 overflow-auto p-4 space-y-4">
            {threadMessages.map(m => (
              <div key={m.id} className={`flex ${m.role === "admin" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-lg p-3 ${m.role === "admin" ? "bg-[#1A56DB] text-white" : "bg-[#F2F4F7]"}`}>
                  <p className={`text-xs font-medium mb-1 ${m.role === "admin" ? "text-white/80" : "text-[#667085]"}`}>{m.sender}</p>
                  <p className="text-sm">{m.text}</p>
                  <p className={`text-[10px] mt-1 ${m.role === "admin" ? "text-white/60" : "text-[#667085]"}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
          <div className="p-4 border-t"><div className="flex gap-2"><Textarea placeholder="Type your reply..." className="h-20 text-sm" /><Button className="self-end" onClick={() => toast.success("Reply sent")}><Send className="w-4 h-4" /></Button></div></div>
          </Card>
        ) : (
          <div className="w-[480px] flex items-center justify-center text-sm text-[#667085]">Select a ticket to view details</div>
        )}
      </div>
    </div>
  );
}

import { useState } from "react";
import { useParams, Link } from "react-router";
import { toast } from "sonner";
import { ArrowLeft, Mail, Phone, Building2, MapPin, MessageSquare, Target, Calendar, CheckCircle2, RefreshCw, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";

const timeline = [
  { id: "e1", type: "captured", icon: Target, text: "Lead captured via NFC card scan", time: "Mar 9, 2:30 PM", actor: "System" },
  { id: "e2", type: "chat", icon: MessageSquare, text: "AI conversation (4 messages) - discussed product pricing", time: "Mar 9, 2:32 PM", actor: "Sales Bot" },
  { id: "e3", type: "form", icon: CheckCircle2, text: "Contact details submitted by visitor", time: "Mar 9, 2:35 PM", actor: "John Park" },
  { id: "e4", type: "sync", icon: RefreshCw, text: "Lead synced to HubSpot CRM", time: "Mar 9, 2:36 PM", actor: "System" },
  { id: "e5", type: "status", icon: Target, text: "Status changed: New → Contacted", time: "Mar 9, 4:00 PM", actor: "Sarah Chen" },
];
const notes = [
  { id: "n1", text: "Interested in enterprise plan. Budget approved for Q2.", author: "Sarah Chen", date: "Mar 9, 4:15 PM" },
  { id: "n2", text: "Follow-up call scheduled for Thursday.", author: "Sarah Chen", date: "Mar 9, 4:30 PM" },
];

export function LeadDetail() {
  const { id } = useParams();
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4"><Link to="/b2b/leads"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Back to Leads</Button></Link></div>
      <div className="bg-white rounded-lg border border-[#D0D5DD] p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4"><Avatar className="w-16 h-16"><AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xl">JP</AvatarFallback></Avatar>
            <div><div className="flex items-center gap-2"><h1 className="text-xl font-bold text-[#101828]">John Park</h1><Badge className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">NFC</Badge><span className="text-2xl font-bold text-[#12B76A]">85</span></div>
              <p className="text-sm text-[#667085] mt-1">Acme Inc \u00B7 Captured by Sarah Chen via NFC on Mar 9, 2026 \u00B7 Group: Sales APAC</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-[#667085]"><span className="flex items-center gap-1"><Mail className="w-3 h-3" />john@acme.com</span><span className="flex items-center gap-1"><Phone className="w-3 h-3" />+1 555-0123</span><span className="flex items-center gap-1"><MapPin className="w-3 h-3" />San Francisco, CA</span></div>
            </div>
          </div>
          <div className="flex items-center gap-3"><Select defaultValue="qualified"><SelectTrigger className="w-32 h-9"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="new">New</SelectItem><SelectItem value="contacted">Contacted</SelectItem><SelectItem value="qualified">Qualified</SelectItem><SelectItem value="converted">Converted</SelectItem></SelectContent></Select></div>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-6">
        <div className="col-span-3 space-y-6">
          <Card><CardHeader><CardTitle className="text-base">Activity Timeline</CardTitle></CardHeader>
            <CardContent><div className="space-y-4">{timeline.map((e, i) => {
              const Icon = e.icon;
              return (<div key={e.id} className="flex gap-3"><div className="flex flex-col items-center"><div className="w-8 h-8 rounded-full bg-[#1A56DB]/10 flex items-center justify-center"><Icon className="w-4 h-4 text-[#1A56DB]" /></div>{i < timeline.length - 1 && <div className="w-px flex-1 bg-[#D0D5DD] my-1" />}</div><div className="flex-1 pb-4"><p className="text-sm">{e.text}</p><p className="text-xs text-[#667085] mt-1">{e.time} \u00B7 {e.actor}</p></div></div>);
            })}</div></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-base">AI Conversation</CardTitle></CardHeader>
            <CardContent><div className="space-y-3 bg-[#F9FAFB] rounded-lg p-4">
              <div className="flex gap-2"><Avatar className="w-6 h-6"><AvatarFallback className="text-[10px] bg-[#1A56DB]/10 text-[#1A56DB]">AI</AvatarFallback></Avatar><div className="bg-white rounded-lg p-3 text-sm max-w-[80%]">Hi! I'm Sarah's AI assistant. How can I help you today?</div></div>
              <div className="flex gap-2 justify-end"><div className="bg-[#1A56DB] text-white rounded-lg p-3 text-sm max-w-[80%]">I'm interested in your enterprise plan. Can you tell me about pricing?</div></div>
              <div className="flex gap-2"><Avatar className="w-6 h-6"><AvatarFallback className="text-[10px] bg-[#1A56DB]/10 text-[#1A56DB]">AI</AvatarFallback></Avatar><div className="bg-white rounded-lg p-3 text-sm max-w-[80%]">Of course! Our enterprise plan starts at $2,499/month and includes unlimited agents, priority support, and custom integrations. Would you like Sarah to follow up with more details?</div></div>
              <div className="flex gap-2 justify-end"><div className="bg-[#1A56DB] text-white rounded-lg p-3 text-sm max-w-[80%]">Yes please, that would be great.</div></div>
            </div></CardContent></Card>
        </div>
        <div className="col-span-2 space-y-6">
          <Card><CardHeader><CardTitle className="text-base">Contact Info</CardTitle></CardHeader><CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm"><Mail className="w-4 h-4 text-[#667085]" /><span>john@acme.com</span></div>
            <div className="flex items-center gap-2 text-sm"><Phone className="w-4 h-4 text-[#667085]" /><span>+1 555-0123</span></div>
            <div className="flex items-center gap-2 text-sm"><Building2 className="w-4 h-4 text-[#667085]" /><span>Acme Inc</span></div>
            <div className="flex items-center gap-2 text-sm"><MapPin className="w-4 h-4 text-[#667085]" /><span>San Francisco, CA</span></div>
          </CardContent></Card>
          <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">Notes</CardTitle></div></CardHeader><CardContent className="space-y-3">{notes.map(n => (<div key={n.id} className="p-3 bg-[#F9FAFB] rounded-lg"><p className="text-sm">{n.text}</p><p className="text-xs text-[#667085] mt-1">{n.author} \u00B7 {n.date}</p></div>))}<Textarea placeholder="Add a note..." className="mt-2" /><Button size="sm" className="mt-2" onClick={() => toast.success("Note saved")}>Save Note</Button></CardContent></Card>
          <Card><CardHeader><CardTitle className="text-base">CRM Sync</CardTitle></CardHeader><CardContent className="space-y-3">
            <div className="flex items-center gap-2"><Badge className="bg-[#12B76A]/10 text-[#12B76A] text-xs">Synced to HubSpot</Badge></div>
            <Button variant="outline" size="sm" className="w-full" onClick={() => toast("Opening lead in HubSpot...")}><ExternalLink className="w-3 h-3 mr-2" />View in HubSpot</Button>
            <p className="text-xs text-[#667085]">Last synced: Mar 9, 2:36 PM</p>
            <Button variant="outline" size="sm" className="w-full" onClick={() => toast.success("Lead synced to CRM")}><RefreshCw className="w-3 h-3 mr-2" />Sync Now</Button>
          </CardContent></Card>
        </div>
      </div>
    </div>
  );
}

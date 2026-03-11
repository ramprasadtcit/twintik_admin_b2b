import { useState } from "react";
import { Link } from "react-router";
import { Building, Plus, Search, Users, Bot, Edit, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { Progress } from "../../components/ui/progress";
import { StatCard } from "../../components/stat-card";

const subOrgs = [
  { id: "so-1", name: "NexGen India", code: "NGI", members: 25, groups: 3, agents: 5, status: "Active", created: "Jan 15, 2026" },
  { id: "so-2", name: "NexGen Europe", code: "NGE", members: 18, groups: 2, agents: 4, status: "Active", created: "Feb 1, 2026" },
  { id: "so-3", name: "NexGen APAC", code: "NGA", members: 12, groups: 2, agents: 3, status: "Active", created: "Feb 20, 2026" },
  { id: "so-4", name: "NexGen Americas", code: "NGAM", members: 0, groups: 0, agents: 0, status: "Disabled", created: "Mar 1, 2026" },
];

export function SubOrganizations() {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><div><h1 className="text-[28px] font-bold text-[#101828]">Sub-Organizations</h1><p className="text-sm text-[#667085] mt-1">Manage divisions, regions, and teams</p></div><Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" />Create Sub-Organization</Button></div>
      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Sub-Orgs" value={subOrgs.length} icon={Building} accentColor="blue" />
        <StatCard label="Total Members" value={subOrgs.reduce((a, o) => a + o.members, 0)} icon={Users} accentColor="blue" />
        <StatCard label="Total Agents" value={subOrgs.reduce((a, o) => a + o.agents, 0)} icon={Bot} accentColor="blue" />
      </div>
      <Card><CardHeader><div className="flex items-center justify-between"><CardTitle className="text-base">All Sub-Organizations</CardTitle><div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" /><Input placeholder="Search..." className="pl-9 w-56 h-9" /></div></div></CardHeader>
        <CardContent><table className="w-full"><thead><tr className="border-b border-[#F2F4F7]"><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Sub-Organization</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Code</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Members</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Groups</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Agents</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Status</th><th className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">Actions</th></tr></thead>
          <tbody>{subOrgs.map(o => (
            <tr key={o.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
              <td className="py-3 px-4"><div className="flex items-center gap-3"><Avatar className="w-8 h-8"><AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">{o.code[0]}</AvatarFallback></Avatar><div><p className="text-sm font-medium">{o.name}</p><p className="text-xs text-[#667085]">Since {o.created}</p></div></div></td>
              <td className="py-3 px-4"><Badge variant="outline" className="text-xs font-mono">{o.code}</Badge></td>
              <td className="py-3 px-4 text-sm">{o.members}</td><td className="py-3 px-4 text-sm">{o.groups}</td><td className="py-3 px-4 text-sm">{o.agents}</td>
              <td className="py-3 px-4"><Badge className={o.status === "Active" ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : "bg-[#D0D5DD]/20 text-[#667085] text-xs"}>{o.status}</Badge></td>
              <td className="py-3 px-4"><div className="flex gap-1"><Link to={`/b2b/sub-orgs/${o.id}`}><Button variant="ghost" size="sm" className="h-7 text-xs"><Eye className="w-3 h-3 mr-1" />View</Button></Link><Button variant="ghost" size="sm" className="h-7 text-xs"><Edit className="w-3 h-3 mr-1" />Edit</Button></div></td>
            </tr>
          ))}</tbody></table></CardContent></Card>
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Create Sub-Organization</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Name</Label><Input placeholder="e.g., NexGen India" /></div>
            <div><Label>Internal Code</Label><Input placeholder="e.g., NGI" /></div>
            <div><Label>Description</Label><Textarea placeholder="Brief description..." /></div>
            <div><Label>Seat Allocation</Label><div className="mt-2"><Progress value={55 / 200 * 100} className="h-2" /><p className="text-xs text-[#667085] mt-1">55 of 200 seats allocated to other sub-orgs</p></div><Input type="number" placeholder="Number of seats" className="mt-2" /></div>
            <div><Label>Admin Email</Label><Input placeholder="admin@suborg.com" /></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button><Button onClick={() => setShowCreate(false)}>Create Sub-Organization</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

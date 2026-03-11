import { useState } from "react";
import { Link } from "react-router";
import { ArrowLeft, Plus, Shield, Edit, Copy, Trash2, ToggleLeft } from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Label } from "../../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";

const policies = [
  { id: "p1", name: "Profanity Filter", description: "Block profane language in all agent responses", scope: "Global", status: "Active", rules: 3, type: "Content Filter" },
  { id: "p2", name: "PII Protection", description: "Prevent agents from exposing personally identifiable information", scope: "Global", status: "Active", rules: 5, type: "Content Filter" },
  { id: "p3", name: "Competitor Blocking", description: "Prevent agents from mentioning competitor products", scope: "Org-specific", status: "Active", rules: 12, type: "Blocked Keywords" },
  { id: "p4", name: "Medical Disclaimer", description: "Require disclaimer when discussing health-related topics", scope: "Global", status: "Active", rules: 1, type: "Required Disclaimers" },
  { id: "p5", name: "Response Length Limit", description: "Cap all agent responses at 2048 tokens", scope: "Global", status: "Draft", rules: 1, type: "Max Response Length" },
];

export function GuardrailPolicies() {
  const [showCreate, setShowCreate] = useState(false);
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/admin/governance"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Back</Button></Link>
        <div className="flex-1"><h1 className="text-[28px] font-bold text-[#101828]">Guardrail Policies</h1><p className="text-sm text-[#667085] mt-1">Define platform-wide rules that govern agent behavior</p></div>
        <Button onClick={() => setShowCreate(true)}><Plus className="w-4 h-4 mr-2" />Create Policy</Button>
      </div>
      <div className="space-y-3">
        {policies.map(policy => (
          <Card key={policy.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="w-10 h-10 rounded-lg bg-[#7F56D9]/10 flex items-center justify-center"><Shield className="w-5 h-5 text-[#7F56D9]" /></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2"><h3 className="text-sm font-semibold text-[#101828]">{policy.name}</h3>
                    <Badge className={policy.scope === "Global" ? "bg-[#7F56D9]/10 text-[#7F56D9] text-xs" : "bg-[#1A56DB]/10 text-[#1A56DB] text-xs"}>{policy.scope}</Badge>
                    <Badge className={policy.status === "Active" ? "bg-[#12B76A]/10 text-[#12B76A] text-xs" : "bg-[#D0D5DD]/20 text-[#667085] text-xs"}>{policy.status}</Badge>
                  </div>
                  <p className="text-sm text-[#667085] mt-1">{policy.description}</p>
                  <p className="text-xs text-[#667085] mt-1">Type: {policy.type} \u00B7 {policy.rules} rules</p>
                </div>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="sm" onClick={() => toast(`Editing policy: ${policy.name}`)}><Edit className="w-4 h-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => toast.success(`Policy "${policy.name}" duplicated`)}><Copy className="w-4 h-4" /></Button>
                <Button variant="ghost" size="sm" onClick={() => toast(`Toggling policy: ${policy.name}`)}><ToggleLeft className="w-4 h-4" /></Button>
                <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error(`Policy "${policy.name}" deleted`)}><Trash2 className="w-4 h-4" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-xl">
          <DialogHeader><DialogTitle>Create Guardrail Policy</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><Label>Policy Name</Label><Input placeholder="e.g., Profanity Filter" /></div>
            <div><Label>Description</Label><Textarea placeholder="Describe what this policy does..." /></div>
            <div><Label>Rule Type</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select rule type" /></SelectTrigger>
                <SelectContent><SelectItem value="keywords">Blocked Keywords</SelectItem><SelectItem value="disclaimers">Required Disclaimers</SelectItem><SelectItem value="filter">Content Filter</SelectItem><SelectItem value="length">Max Response Length</SelectItem><SelectItem value="topics">Topic Restrictions</SelectItem></SelectContent></Select>
            </div>
            <div><Label>Scope</Label><div className="flex gap-4 mt-1"><label className="flex items-center gap-2 text-sm"><input type="radio" name="scope" defaultChecked />Global (all orgs)</label><label className="flex items-center gap-2 text-sm"><input type="radio" name="scope" />Specific Orgs</label></div></div>
          </div>
          <DialogFooter><Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button><Button variant="outline" onClick={() => { setShowCreate(false); toast("Policy saved as draft"); }}>Save as Draft</Button><Button onClick={() => { setShowCreate(false); toast.success("Policy created and activated"); }}>Save & Activate</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { BookOpen, Plus, Search, FileText, Globe, HelpCircle, Bot, Info, X, Upload } from "lucide-react";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";

const kbs = [
  { id: "kb-1", name: "Product Documentation", description: "All product manuals, guides, and release notes", docs: 47, size: "1.2 GB", status: "Ready", agents: 3, updated: "2 hours ago" },
  { id: "kb-2", name: "HR Policies", description: "Employee handbook, leave policies, benefits info", docs: 23, size: "450 MB", status: "Ready", agents: 1, updated: "1 day ago" },
  { id: "kb-3", name: "Sales Playbook", description: "Sales scripts, objection handling, pricing guides", docs: 15, size: "320 MB", status: "Indexing", agents: 2, updated: "5 min ago" },
  { id: "kb-4", name: "Customer FAQs", description: "Frequently asked questions and answers", docs: 89, size: "180 MB", status: "Ready", agents: 4, updated: "3 days ago" },
  { id: "kb-5", name: "Technical API Docs", description: "API documentation and integration guides", docs: 12, size: "90 MB", status: "Error", agents: 1, updated: "1 week ago" },
];
const statusConfig: Record<string, { color: string; dot: string }> = {
  Ready:    { color: "bg-[#12B76A]/10 text-[#12B76A]",  dot: "bg-[#12B76A]" },
  Indexing: { color: "bg-[#F79009]/10 text-[#F79009]",  dot: "bg-[#F79009] animate-pulse" },
  Error:    { color: "bg-[#F04438]/10 text-[#F04438]",  dot: "bg-[#F04438]" },
};

export function KnowledgeBase() {
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ name: "", description: "" });

  const handleCreate = () => {
    if (!form.name.trim()) { toast.error("Name is required"); return; }
    toast.success(`Knowledge base "${form.name}" created`);
    setForm({ name: "", description: "" });
    setShowCreate(false);
  };

  const filtered = kbs.filter(kb =>
    !search || kb.name.toLowerCase().includes(search.toLowerCase()) || kb.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Knowledge Bases</h1>
          <p className="text-sm text-[#6B7280] mt-1">Create and manage knowledge bases. Attach them to agents in the AI Agents section.</p>
        </div>
        <Button className="bg-[#1A56DB] hover:bg-[#1546B8] shadow-sm rounded-lg" onClick={() => setShowCreate(true)}>
          <Plus className="w-4 h-4 mr-2" />Create Knowledge Base
        </Button>
      </div>

      <div className="flex items-start gap-3 p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl">
        <Info className="w-5 h-5 text-[#1A56DB] flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-[#1D4ED8]">How knowledge bases work</p>
          <p className="text-sm text-[#3B82F6] mt-0.5">
            Upload documents, crawl URLs, or add FAQs here. When creating or editing an agent, select which knowledge bases that agent can search.
          </p>
          <Link to="/b2b/agents/create">
            <Button variant="outline" size="sm" className="mt-2 text-xs border-[#BFDBFE] text-[#1A56DB] hover:bg-[#EFF6FF]">
              <Bot className="w-3.5 h-3.5 mr-1.5" />Create an agent
            </Button>
          </Link>
        </div>
      </div>

      <div className="relative w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
        <Input placeholder="Search knowledge bases…" className="pl-9 h-9" value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {filtered.map(kb => {
          const s = statusConfig[kb.status];
          return (
            <Link to={`/b2b/knowledge-base/${kb.id}`} key={kb.id}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-[#1A56DB]" />
                    </div>
                    <Badge className={`text-[10px] ${s.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${s.dot} inline-block mr-1`} />{kb.status}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-semibold text-[#101828] mb-1">{kb.name}</h3>
                  <p className="text-xs text-[#6B7280] mb-3 line-clamp-2">{kb.description}</p>
                  <div className="flex items-center justify-between text-xs text-[#6B7280]">
                    <span>{kb.docs} docs · {kb.size}</span>
                    <span>{kb.agents} agents</span>
                  </div>
                  <p className="text-[10px] text-[#9CA3AF] mt-2">Updated {kb.updated}</p>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Create dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create knowledge base</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1.5">
              <Label>Name <span className="text-red-500">*</span></Label>
              <Input placeholder="e.g. Product Documentation" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
            </div>
            <div className="space-y-1.5">
              <Label>Description</Label>
              <Textarea placeholder="What this knowledge base contains…" rows={2} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
            </div>
            <div>
              <Label className="mb-2 block">Initial upload (optional)</Label>
              <div className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-5 text-center hover:border-[#1A56DB] transition-colors cursor-pointer">
                <Upload className="w-5 h-5 text-[#9CA3AF] mx-auto mb-1" />
                <p className="text-sm text-[#6B7280]">Drag & drop files or click to browse</p>
                <p className="text-xs text-[#9CA3AF] mt-0.5">PDF, DOCX, TXT, CSV, JSON</p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreate(false)}>Cancel</Button>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={handleCreate}>Create knowledge base</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

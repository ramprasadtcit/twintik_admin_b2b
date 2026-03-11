import { useState } from "react";
import { useParams, Link } from "react-router";
import { toast } from "sonner";
import { ArrowLeft, BookOpen, Upload, RefreshCw, Trash2, FileText, Globe, HelpCircle, Plus, Clock, Bot, Shield, Users, Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { Label } from "../../components/ui/label";
import { Switch } from "../../components/ui/switch";

const tabs = ["Documents", "URLs", "FAQ", "Versions", "Access"];
const docs = [
  { id: "d1", name: "Product Manual v4.2.pdf",      type: "PDF",  size: "12.4 MB", status: "Indexed",    date: "Mar 7, 2026" },
  { id: "d2", name: "Release Notes Q1 2026.docx",   type: "DOCX", size: "2.1 MB",  status: "Indexed",    date: "Mar 5, 2026" },
  { id: "d3", name: "API Reference.pdf",             type: "PDF",  size: "8.7 MB",  status: "Processing", date: "Mar 9, 2026" },
  { id: "d4", name: "pricing-data.csv",              type: "CSV",  size: "340 KB",  status: "Indexed",    date: "Mar 1, 2026" },
  { id: "d5", name: "Troubleshooting Guide.pdf",     type: "PDF",  size: "5.2 MB",  status: "Error",      date: "Feb 28, 2026" },
];
const statusColors: Record<string, string> = {
  Indexed:    "bg-[#12B76A]/10 text-[#12B76A]",
  Processing: "bg-[#F79009]/10 text-[#F79009]",
  Error:      "bg-[#F04438]/10 text-[#F04438]",
};
const faqs = [
  { id: "f1", q: "What is your return policy?",   a: "We offer a 30-day return policy for all products." },
  { id: "f2", q: "How do I reset my password?",   a: "Go to Settings > Account > Reset Password." },
  { id: "f3", q: "What payment methods do you accept?", a: "We accept Visa, Mastercard, Amex, and PayPal." },
];
const versions = [
  { id: "v3", label: "v3 — Current", date: "Mar 7, 2026", docs: 47, note: "Added Q1 2026 release notes" },
  { id: "v2", label: "v2",           date: "Feb 15, 2026", docs: 42, note: "Refreshed pricing data" },
  { id: "v1", label: "v1 — Initial", date: "Jan 10, 2026", docs: 35, note: "Initial import" },
];
const agentsUsing = [
  { id: "a1", name: "Support Bot",      role: "Read" },
  { id: "a2", name: "Sales Assistant",  role: "Read" },
  { id: "a3", name: "Lead Qualifier",   role: "Read" },
];

export function KnowledgeBaseDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Documents");

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/knowledge-base"><Button variant="ghost" size="sm"><ArrowLeft className="w-4 h-4 mr-1" />Back</Button></Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-6 h-6 text-[#1A56DB]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-[#101828]">Product Documentation</h1>
              <Badge className="bg-[#12B76A]/10 text-[#12B76A] text-xs">Ready</Badge>
            </div>
            <p className="text-sm text-[#667085] mt-1">47 documents · 1.2 GB · Used by 3 agents · Last updated 2 hours ago</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => toast("Re-indexing all documents…")}><RefreshCw className="w-4 h-4 mr-1" />Re-index</Button>
          <Button variant="outline" size="sm" onClick={() => toast("Opening editor")}>Edit</Button>
          <Button variant="outline" size="sm" className="text-[#F04438] border-[#F04438]/30" onClick={() => toast.error("Knowledge base deleted")}><Trash2 className="w-4 h-4 mr-1" />Delete</Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-[#E5E7EB]">
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-4 py-2.5 text-sm font-medium relative transition-colors ${activeTab === t ? "text-[#1A56DB]" : "text-[#667085] hover:text-[#344054]"}`}>
            {t}
            {activeTab === t && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />}
          </button>
        ))}
      </div>

      {/* Documents */}
      {activeTab === "Documents" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Documents</CardTitle>
              <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Upload dialog opening…")}>
                <Upload className="w-4 h-4 mr-1" />Upload
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-6 text-center mb-4 hover:border-[#1A56DB] transition-colors cursor-pointer">
              <Upload className="w-7 h-7 text-[#9CA3AF] mx-auto mb-2" />
              <p className="text-sm text-[#667085]">Drag & drop files here, or click to browse</p>
              <p className="text-xs text-[#9CA3AF] mt-1">PDF, DOCX, TXT, CSV, JSON</p>
            </div>
            <table className="w-full">
              <thead><tr className="border-b border-[#F2F4F7]">
                {["Document","Type","Size","Status","Date","Actions"].map(h => (
                  <th key={h} className="text-left text-xs font-medium text-[#667085] uppercase py-3 px-4">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {docs.map(d => (
                  <tr key={d.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
                    <td className="py-3 px-4 flex items-center gap-2"><FileText className="w-4 h-4 text-[#667085] flex-shrink-0" /><span className="text-sm">{d.name}</span></td>
                    <td className="py-3 px-4"><Badge variant="outline" className="text-[10px]">{d.type}</Badge></td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{d.size}</td>
                    <td className="py-3 px-4"><Badge className={`text-[10px] ${statusColors[d.status]}`}>{d.status}</Badge></td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{d.date}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0" title="Re-index" onClick={() => toast(`Re-indexing ${d.name}…`)}><RefreshCw className="w-3 h-3" /></Button>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-[#F04438]" title="Remove" onClick={() => toast.error(`${d.name} removed`)}><Trash2 className="w-3 h-3" /></Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* URLs */}
      {activeTab === "URLs" && (
        <Card>
          <CardHeader><CardTitle className="text-base">URL Crawler</CardTitle></CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input placeholder="https://example.com/docs" className="flex-1" />
              <select className="border border-[#E5E7EB] rounded-lg px-3 text-sm bg-white">
                <option>Depth: 1</option><option>Depth: 2</option><option>Depth: 3</option>
              </select>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Crawling URL…")}>Crawl</Button>
            </div>
            <p className="text-sm text-[#9CA3AF] text-center py-6">No URLs crawled yet. Add a URL above to start.</p>
          </CardContent>
        </Card>
      )}

      {/* FAQ */}
      {activeTab === "FAQ" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">FAQ Pairs</CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => toast("CSV import dialog opening…")}>Import CSV</Button>
                <Button size="sm" className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Add Q&A form opening…")}><Plus className="w-4 h-4 mr-1" />Add Q&A</Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {faqs.map(f => (
              <div key={f.id} className="p-4 rounded-lg border border-[#E5E7EB] hover:border-[#1A56DB]/30 transition-colors">
                <p className="text-sm font-semibold text-[#101828] mb-1">Q: {f.q}</p>
                <p className="text-sm text-[#667085]">A: {f.a}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Versions */}
      {activeTab === "Versions" && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2"><Clock className="w-4 h-4 text-[#6B7280]" />Version history</CardTitle>
              <p className="text-xs text-[#9CA3AF]">A snapshot is created each time you re-index or make major changes</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {versions.map((v, i) => (
                <div key={v.id} className={`flex items-center justify-between p-4 rounded-xl border ${i === 0 ? "border-[#1A56DB]/20 bg-[#EFF6FF]" : "border-[#E5E7EB]"}`}>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-[#111827]">{v.label}</p>
                      {i === 0 && <Badge className="bg-[#1A56DB] text-white text-[10px]">Active</Badge>}
                    </div>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">{v.date} · {v.docs} documents · {v.note}</p>
                  </div>
                  {i !== 0 && (
                    <Button variant="outline" size="sm" className="text-xs" onClick={() => toast(`Restoring ${v.label}…`)}>Restore</Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Access */}
      {activeTab === "Access" && (
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Bot className="w-4 h-4 text-[#1A56DB]" />Agents using this knowledge base</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {agentsUsing.map(a => (
                  <div key={a.id} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center"><Bot className="w-4 h-4 text-[#1A56DB]" /></div>
                      <p className="text-sm font-medium text-[#111827]">{a.name}</p>
                    </div>
                    <Badge variant="outline" className="text-[10px]">{a.role}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base flex items-center gap-2"><Shield className="w-4 h-4 text-[#7F56D9]" />Visibility</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                <div>
                  <p className="text-sm font-medium text-[#111827]">Visible to all agents</p>
                  <p className="text-xs text-[#9CA3AF]">Any agent in this organisation can be configured to use this KB</p>
                </div>
                <Switch defaultChecked onCheckedChange={() => toast("Visibility updated")} />
              </div>
              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                <div>
                  <p className="text-sm font-medium text-[#111827]">Allow sub-organisations</p>
                  <p className="text-xs text-[#9CA3AF]">Sub-orgs can attach this KB to their own agents</p>
                </div>
                <Switch onCheckedChange={() => toast("Sub-org access updated")} />
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

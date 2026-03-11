import { useRef } from "react";
import { toast } from "sonner";
import { Palette, Upload, Image, ArrowRight, Info } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Separator } from "../../components/ui/separator";

export function BrandingTemplates() {
  const lightLogoRef = useRef<HTMLInputElement>(null);
  const darkLogoRef  = useRef<HTMLInputElement>(null);
  const faviconRef   = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">Branding</h1>
        <p className="text-sm text-[#667085] mt-1">Manage your organisation's visual identity — logos, colours, and the AI chat widget style.</p>
      </div>

      {/* Cross-link notice */}
      <div className="flex items-start gap-3 p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl">
        <Info className="w-4 h-4 text-[#1A56DB] mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm font-medium text-[#1D4ED8]">Looking to customise digital card themes?</p>
          <p className="text-xs text-[#3B82F6] mt-0.5">Card themes (colours, layouts, banners, logos per group) are managed in the Cards section.</p>
        </div>
        <Link to="/b2b/cards">
          <Button size="sm" variant="outline" className="text-xs border-[#BFDBFE] text-[#1A56DB] hover:bg-[#EFF6FF] whitespace-nowrap">
            Go to Cards <ArrowRight className="w-3 h-3 ml-1" />
          </Button>
        </Link>
      </div>

      {/* ── Brand Assets ── */}
      <Card className="shadow-sm">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Image className="w-4 h-4 text-[#1A56DB]" />Brand Assets</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-3 gap-6">
            {/* Light logo */}
            <div className="space-y-2">
              <Label>Light logo <span className="text-[#9CA3AF] text-xs">(for dark backgrounds)</span></Label>
              <div
                onClick={() => lightLogoRef.current?.click()}
                className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-5 text-center cursor-pointer hover:border-[#1A56DB] transition-colors bg-white"
              >
                <Upload className="w-5 h-5 text-[#9CA3AF] mx-auto mb-1" />
                <p className="text-xs text-[#667085]">Click to upload</p>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">PNG, SVG — transparent bg</p>
              </div>
              <input ref={lightLogoRef} type="file" accept="image/*" className="hidden" onChange={() => toast.success("Light logo uploaded")} />
            </div>

            {/* Dark logo */}
            <div className="space-y-2">
              <Label>Dark logo <span className="text-[#9CA3AF] text-xs">(for light backgrounds)</span></Label>
              <div
                onClick={() => darkLogoRef.current?.click()}
                className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-5 text-center cursor-pointer hover:border-[#1A56DB] transition-colors bg-[#0A1F44]"
              >
                <Upload className="w-5 h-5 text-white/40 mx-auto mb-1" />
                <p className="text-xs text-white/50">Click to upload</p>
                <p className="text-[11px] text-white/30 mt-0.5">PNG, SVG</p>
              </div>
              <input ref={darkLogoRef} type="file" accept="image/*" className="hidden" onChange={() => toast.success("Dark logo uploaded")} />
            </div>

            {/* Favicon */}
            <div className="space-y-2">
              <Label>Favicon <span className="text-[#9CA3AF] text-xs">(browser tab icon)</span></Label>
              <div
                onClick={() => faviconRef.current?.click()}
                className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-5 text-center cursor-pointer hover:border-[#1A56DB] transition-colors bg-white"
              >
                <Upload className="w-5 h-5 text-[#9CA3AF] mx-auto mb-1" />
                <p className="text-xs text-[#667085]">Click to upload</p>
                <p className="text-[11px] text-[#9CA3AF] mt-0.5">ICO, PNG — 32×32px</p>
              </div>
              <input ref={faviconRef} type="file" accept="image/*" className="hidden" onChange={() => toast.success("Favicon uploaded")} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Brand Colours ── */}
      <Card className="shadow-sm">
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Palette className="w-4 h-4 text-[#7F56D9]" />Brand colours</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              {[
                { label: "Primary colour",   defaultVal: "#1A56DB", id: "primary" },
                { label: "Secondary colour", defaultVal: "#0A1F44", id: "secondary" },
                { label: "Accent colour",    defaultVal: "#7F56D9", id: "accent" },
              ].map(c => (
                <div key={c.id} className="flex items-center gap-3">
                  <input type="color" defaultValue={c.defaultVal} className="w-10 h-10 rounded-lg border border-[#E5E7EB] cursor-pointer p-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <Label className="text-sm">{c.label}</Label>
                    <Input defaultValue={c.defaultVal} className="w-32 h-8 text-xs font-mono mt-1" />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs font-medium text-[#6B7280] mb-3">Preview</p>
              <div className="rounded-xl overflow-hidden border border-[#E5E7EB] shadow-sm">
                <div className="h-10 bg-[#1A56DB]" />
                <div className="p-4 bg-white space-y-2">
                  <div className="h-3 w-24 rounded bg-[#0A1F44]" />
                  <div className="h-2 w-40 rounded bg-[#D1D5DB]" />
                  <div className="flex gap-2 mt-3">
                    <div className="h-7 w-16 rounded-lg bg-[#1A56DB]" />
                    <div className="h-7 w-16 rounded-lg border border-[#1A56DB]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Brand colours saved")}>Save brand settings</Button>
          </div>
        </CardContent>
      </Card>

      {/* ── AI Chat Widget ── */}
      <Card className="shadow-sm">
        <CardHeader><CardTitle className="text-base">AI chat widget appearance</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label>Widget accent colour</Label>
                <div className="flex gap-2">
                  <input type="color" defaultValue="#1A56DB" className="w-10 h-9 rounded border border-[#E5E7EB] cursor-pointer p-0.5" />
                  <Input defaultValue="#1A56DB" className="w-32 font-mono" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Greeting message</Label>
                <Input defaultValue="Hi! How can I help you today?" />
              </div>
              <div className="space-y-1.5">
                <Label>Widget position</Label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="radio" name="pos" defaultChecked className="accent-[#1A56DB]" /> Bottom Right
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="radio" name="pos" className="accent-[#1A56DB]" /> Bottom Left
                  </label>
                </div>
              </div>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Widget settings saved")}>Save widget settings</Button>
            </div>

            <div>
              <p className="text-xs font-medium text-[#6B7280] mb-2">Preview</p>
              <div className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] h-52 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xs text-[#9CA3AF]">Page content</p>
                </div>
                <div className="absolute bottom-4 right-4 flex flex-col items-end gap-2">
                  <div className="bg-white border border-[#E5E7EB] rounded-xl shadow-md p-3 w-44">
                    <p className="text-[11px] font-semibold text-[#111827]">TwinTik AI</p>
                    <p className="text-[10px] text-[#6B7280] mt-0.5">Hi! How can I help you today?</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#1A56DB] flex items-center justify-center shadow-lg">
                    <span className="text-white text-base">💬</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

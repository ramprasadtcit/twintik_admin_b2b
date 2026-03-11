import { useState } from "react";
import { toast } from "sonner";
import {
  Settings, Users, TrendingUp, Download, RefreshCw,
  CheckCircle2, AlertCircle, Link as LinkIcon, Play
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Switch } from "../../components/ui/switch";

const crmPlatforms = [
  {
    id: "zoho",
    name: "Zoho CRM",
    icon: "🔷",
    connected: true,
    leadsSync: 847,
    lastSync: "2 minutes ago",
    autoSync: true,
  },
  {
    id: "hubspot",
    name: "HubSpot",
    icon: "🟠",
    connected: true,
    leadsSync: 523,
    lastSync: "5 minutes ago",
    autoSync: true,
  },
  {
    id: "salesforce",
    name: "Salesforce",
    icon: "☁️",
    connected: false,
    leadsSync: 0,
    lastSync: "Never",
    autoSync: false,
  },
  {
    id: "pipedrive",
    name: "Pipedrive",
    icon: "🟢",
    connected: false,
    leadsSync: 0,
    lastSync: "Never",
    autoSync: false,
  },
];

const recentLeads = [
  { id: "1", name: "Sarah Johnson", source: "QR Code", crm: "Zoho CRM", status: "Synced", date: "2h ago" },
  { id: "2", name: "Mike Chen", source: "NFC", crm: "HubSpot", status: "Synced", date: "3h ago" },
  { id: "3", name: "Emily Davis", source: "WhatsApp", crm: "Zoho CRM", status: "Pending", date: "5h ago" },
  { id: "4", name: "David Wilson", source: "AI Chat", crm: "HubSpot", status: "Synced", date: "1d ago" },
  { id: "5", name: "Lisa Anderson", source: "QR Code", crm: "Zoho CRM", status: "Failed", date: "1d ago" },
];

const syncRules = [
  { id: "1", name: "Auto-sync new leads", enabled: true },
  { id: "2", name: "Update existing contacts", enabled: true },
  { id: "3", name: "Sync contact notes", enabled: false },
  { id: "4", name: "Create tasks for follow-ups", enabled: true },
  { id: "5", name: "Assign leads to team members", enabled: true },
];

export function CRMIntegration() {
  const [activeTab, setActiveTab] = useState("overview");

  const totalLeadsSynced = crmPlatforms.reduce((sum, crm) => sum + crm.leadsSync, 0);
  const connectedPlatforms = crmPlatforms.filter(crm => crm.connected).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">CRM Integration</h1>
        <p className="text-sm text-[#667085] mt-1">
          Connect your CRM platforms to automatically sync leads captured from member digital cards
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#667085] uppercase tracking-wide">Connected CRMs</p>
              <LinkIcon className="w-4 h-4 text-[#1A56DB]" />
            </div>
            <p className="text-2xl font-bold text-[#101828]">{connectedPlatforms}</p>
            <p className="text-xs text-[#667085] mt-1">out of {crmPlatforms.length} available</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#667085] uppercase tracking-wide">Total Leads Synced</p>
              <Users className="w-4 h-4 text-[#12B76A]" />
            </div>
            <p className="text-2xl font-bold text-[#101828]">{totalLeadsSynced}</p>
            <p className="text-xs text-[#12B76A] mt-1">+147 this month</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#667085] uppercase tracking-wide">Sync Success Rate</p>
              <TrendingUp className="w-4 h-4 text-[#12B76A]" />
            </div>
            <p className="text-2xl font-bold text-[#101828]">98.4%</p>
            <p className="text-xs text-[#667085] mt-1">Last 30 days</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#667085] uppercase tracking-wide">Failed Syncs</p>
              <AlertCircle className="w-4 h-4 text-[#F04438]" />
            </div>
            <p className="text-2xl font-bold text-[#101828]">12</p>
            <p className="text-xs text-[#F04438] mt-1">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#D0D5DD]">
        <div className="flex gap-6">
          {["overview", "platforms", "sync-rules", "lead-pipeline"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                pb-3 px-1 text-sm transition-colors relative capitalize
                ${activeTab === tab 
                  ? 'text-[#1A56DB] font-semibold' 
                  : 'text-[#667085] hover:text-[#101828]'
                }
              `}
            >
              {tab.replace('-', ' ')}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-2 gap-6">
          {/* Connected Platforms */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Connected Platforms</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {crmPlatforms.filter(crm => crm.connected).map((crm) => (
                <div key={crm.id} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{crm.icon}</div>
                    <div>
                      <p className="font-medium text-[#101828]">{crm.name}</p>
                      <p className="text-xs text-[#667085]">Last sync: {crm.lastSync}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#101828]">{crm.leadsSync}</p>
                    <p className="text-xs text-[#667085]">leads synced</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Sync Activity */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Recent Sync Activity</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => toast("Syncing all leads now...")}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Sync Now
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-center justify-between p-2 hover:bg-[#F9FAFB] rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#101828]">{lead.name}</p>
                      <p className="text-xs text-[#667085]">{lead.source} → {lead.crm}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        className={
                          lead.status === "Synced" 
                            ? "bg-[#12B76A] hover:bg-[#12B76A]" 
                            : lead.status === "Failed" 
                            ? "bg-[#F04438] hover:bg-[#F04438]"
                            : "bg-[#F79009] hover:bg-[#F79009]"
                        }
                      >
                        {lead.status}
                      </Badge>
                      <span className="text-xs text-[#667085]">{lead.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "platforms" && (
        <div className="grid grid-cols-2 gap-6">
          {crmPlatforms.map((crm) => (
            <Card key={crm.id} className={`shadow-sm ${crm.connected ? 'border-[#12B76A]' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{crm.icon}</div>
                    <div>
                      <h3 className="font-semibold text-[#101828]">{crm.name}</h3>
                      <Badge 
                        className={crm.connected 
                          ? "bg-[#12B76A] hover:bg-[#12B76A]" 
                          : "bg-[#667085] hover:bg-[#667085]"
                        }
                      >
                        {crm.connected ? (
                          <><CheckCircle2 className="w-3 h-3 mr-1" />Connected</>
                        ) : (
                          "Not Connected"
                        )}
                      </Badge>
                    </div>
                  </div>
                </div>

                {crm.connected && (
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                      <span className="text-sm text-[#667085]">Leads Synced</span>
                      <span className="font-semibold text-[#101828]">{crm.leadsSync}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                      <span className="text-sm text-[#667085]">Last Sync</span>
                      <span className="font-semibold text-[#101828]">{crm.lastSync}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                      <span className="text-sm text-[#667085]">Auto Sync</span>
                      <Switch checked={crm.autoSync} />
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  {crm.connected ? (
                    <>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => toast(`Opening configuration for ${crm.name}`)}>
                        <Settings className="w-4 h-4 mr-2" />
                        Configure
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1" onClick={() => toast.success(`${crm.name} sync started`)}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Sync Now
                      </Button>
                      <Button variant="outline" size="sm" className="text-[#F04438]" onClick={() => toast.error(`${crm.name} disconnected`)}>
                        Disconnect
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" className="w-full bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success(`${crm.name} connected successfully`)}>
                      Connect {crm.name}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === "sync-rules" && (
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Sync Rules & Automation</CardTitle>
            <p className="text-sm text-[#667085]">
              Configure how leads are synced to your CRM platforms
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            {syncRules.map((rule) => (
              <div key={rule.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                <div>
                  <p className="font-medium text-[#101828]">{rule.name}</p>
                  <p className="text-sm text-[#667085] mt-1">
                    {rule.id === "1" && "Automatically sync newly captured leads to connected CRMs"}
                    {rule.id === "2" && "Update contact information if lead already exists"}
                    {rule.id === "3" && "Include conversation notes and AI insights"}
                    {rule.id === "4" && "Create follow-up tasks in CRM for sales team"}
                    {rule.id === "5" && "Auto-assign leads based on group membership"}
                  </p>
                </div>
                <Switch checked={rule.enabled} />
              </div>
            ))}

            <div className="pt-4 border-t border-[#D0D5DD]">
              <h4 className="font-semibold text-[#101828] mb-3">Field Mapping</h4>
              <div className="space-y-3">
                {[
                  { twinTik: "Name", crm: "Full Name" },
                  { twinTik: "Email", crm: "Email Address" },
                  { twinTik: "Phone", crm: "Mobile Phone" },
                  { twinTik: "Company", crm: "Company Name" },
                  { twinTik: "Source", crm: "Lead Source" },
                ].map((mapping, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="flex-1 p-2 bg-white border border-[#D0D5DD] rounded-md text-sm">
                      {mapping.twinTik}
                    </div>
                    <span className="text-[#667085]">→</span>
                    <div className="flex-1">
                      <Input defaultValue={mapping.crm} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" onClick={() => toast("Sync rules reset to default")}>Reset to Default</Button>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("Sync rules saved successfully")}>
                Save Rules
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "lead-pipeline" && (
        <div className="space-y-6">
          {/* Pipeline Stats */}
          <div className="grid grid-cols-5 gap-4">
            {[
              { label: "Captured", count: 247, color: "bg-[#667085]" },
              { label: "Qualified", count: 189, color: "bg-[#2E90FA]" },
              { label: "Contacted", count: 156, color: "bg-[#F79009]" },
              { label: "Converted", count: 89, color: "bg-[#12B76A]" },
              { label: "Lost", count: 23, color: "bg-[#F04438]" },
            ].map((stage) => (
              <Card key={stage.label} className="shadow-sm">
                <CardContent className="p-4">
                  <div className={`${stage.color} h-1 rounded-full mb-3`} />
                  <p className="text-2xl font-bold text-[#101828]">{stage.count}</p>
                  <p className="text-xs text-[#667085] uppercase tracking-wide mt-1">{stage.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Lead Table */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Lead Pipeline</CardTitle>
                <Button variant="outline" size="sm" onClick={() => toast.success("Lead pipeline data exported")}>
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#D0D5DD]">
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Lead</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Source</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Captured By</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">CRM</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
                      <td className="py-3 px-4 text-sm font-medium text-[#101828]">{lead.name}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-xs">{lead.source}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">Sarah Chen</td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{lead.crm}</td>
                      <td className="py-3 px-4">
                        <Badge 
                          className={
                            lead.status === "Synced" 
                              ? "bg-[#12B76A] hover:bg-[#12B76A]" 
                              : lead.status === "Failed" 
                              ? "bg-[#F04438] hover:bg-[#F04438]"
                              : "bg-[#F79009] hover:bg-[#F79009]"
                          }
                        >
                          {lead.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{lead.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

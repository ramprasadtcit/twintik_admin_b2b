import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  Building2, Users, Bot, CreditCard,
  ArrowLeft, Edit, TrendingUp, FileText,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { toast } from "sonner";

const tabs = [
  "Overview", "Members", "Agents", "Sub-Organizations", "Audit Log"
];

const mockOrgData = {
  id: "1",
  name: "Acme Corp",
  domain: "acme.com",
  status: "active",
  plan: "Enterprise",
  members: 48,
  agents: 12,
  created: "Mar 1, 2026",
  logo: null,
};

const usageMeters = [
  { label: "Seats", used: 48, total: 100, unit: "seats" },
  { label: "Agents", used: 12, total: 20, unit: "agents" },
  { label: "KB Storage", used: 67, total: 200, unit: "GB" },
  { label: "NFC Cards", used: 23, total: 50, unit: "cards" },
];

const kpis = [
  { label: "Active Members", value: "42", trend: "+8%", period: "this month" },
  { label: "Agent Conversations", value: "1,247", trend: "+23%", period: "this month" },
  { label: "Leads Captured", value: "389", trend: "+15%", period: "this month" },
  { label: "Card Shares", value: "3,421", trend: "+31%", period: "this month" },
];

const recentActivity = [
  { id: "1", timestamp: "2h ago", actor: "Sarah Chen", avatar: "SC", description: "created agent 'Sales Bot'", type: "agent" },
  { id: "2", timestamp: "5h ago", actor: "Mike Johnson", avatar: "MJ", description: "invited 3 new members", type: "member" },
  { id: "3", timestamp: "1d ago", actor: "System", avatar: "SY", description: "NFC request delivered", type: "nfc" },
  { id: "4", timestamp: "1d ago", actor: "Emily Davis", avatar: "ED", description: "updated card theme", type: "card" },
  { id: "5", timestamp: "2d ago", actor: "Admin", avatar: "AD", description: "upgraded to Enterprise plan", type: "billing" },
];

const members = [
  { id: "1", name: "Sarah Chen", email: "sarah@acme.com", role: "Account Admin", groups: ["Sales", "Leadership"], subOrg: "-", status: "active", lastActive: "2h ago" },
  { id: "2", name: "Mike Johnson", email: "mike@acme.com", role: "Group Manager", groups: ["Engineering"], subOrg: "-", status: "active", lastActive: "5h ago" },
  { id: "3", name: "Emily Davis", email: "emily@acme.com", role: "Member", groups: ["Sales"], subOrg: "APAC", status: "active", lastActive: "1d ago" },
  { id: "4", name: "David Wilson", email: "david@acme.com", role: "Agent Manager", groups: ["Support"], subOrg: "-", status: "invited", lastActive: "-" },
];

const agents = [
  { id: "1", name: "Sales Bot", type: "Public", model: "GPT-4", status: "active", conversations: 847 },
  { id: "2", name: "Support Assistant", type: "Private", model: "Claude", status: "active", conversations: 523 },
  { id: "3", name: "HR Helper", type: "Private", model: "GPT-4", status: "active", conversations: 312 },
];

function getProgressColor(percentage: number) {
  if (percentage > 85) return "bg-[#F04438]";
  if (percentage > 60) return "bg-[#F79009]";
  return "bg-[#12B76A]";
}

export function AdminOrgDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/admin/organizations" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to Organizations
      </Link>

      {/* Org Header */}
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            {/* Left: Org Info */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <span className="text-xl font-bold text-[#1A56DB]">AC</span>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#101828]">{mockOrgData.name}</h1>
                  <Badge variant="outline" className="text-xs">{mockOrgData.domain}</Badge>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">Active</Badge>
                </div>
                <div className="flex items-center gap-3 text-sm text-[#667085]">
                  <Badge className="bg-[#1A56DB] hover:bg-[#1A56DB]">{mockOrgData.plan}</Badge>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{mockOrgData.members} members</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><Bot className="w-3.5 h-3.5" />{mockOrgData.agents} agents</span>
                  <span>•</span>
                  <span>Since {mockOrgData.created}</span>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Edit organization details")}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Organization
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error("Organization suspension requires confirmation")}>
                Suspend
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="border-b border-[#D0D5DD]">
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                pb-3 px-1 text-sm transition-colors relative
                ${activeTab === tab 
                  ? 'text-[#1A56DB] font-semibold' 
                  : 'text-[#667085] hover:text-[#101828]'
                }
              `}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A56DB]" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "Overview" && (
        <div className="space-y-6">
          {/* Usage Meters */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Resource Usage</CardTitle>
                <Button variant="ghost" size="sm" className="text-[#1A56DB]" onClick={() => toast("Opening quota adjustment panel")}>
                  Adjust Quotas
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                {usageMeters.map((meter) => {
                  const percentage = (meter.used / meter.total) * 100;
                  return (
                    <div key={meter.label}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-[#101828]">{meter.label}</span>
                        <span className="text-sm text-[#667085]">
                          {meter.used} of {meter.total} {meter.unit}
                        </span>
                      </div>
                      <div className="h-2 bg-[#F2F4F7] rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${getProgressColor(percentage)} transition-all`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-4">
            {kpis.map((kpi) => (
              <Card key={kpi.label} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#667085]">{kpi.label}</span>
                    <TrendingUp className="w-3.5 h-3.5 text-[#12B76A]" />
                  </div>
                  <div className="text-2xl font-bold text-[#101828] mb-1">{kpi.value}</div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#12B76A]">{kpi.trend}</span>
                    <span className="text-[#667085]">{kpi.period}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Recent Organization Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-2 hover:bg-[#F9FAFB] rounded-lg transition-colors">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">
                        {activity.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#101828]">
                        <span className="font-medium">{activity.actor}</span> {activity.description}
                      </p>
                      <p className="text-xs text-[#667085] mt-0.5">{activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Members" && (
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Team Members ({members.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#D0D5DD]">
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Member</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Email</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Role</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Groups</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Sub-Org</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Status</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Last Active</th>
                  </tr>
                </thead>
                <tbody>
                  {members.map((member) => (
                    <tr key={member.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xs">
                              {member.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium text-[#101828]">{member.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.email}</td>
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-xs">{member.role}</Badge>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-1">
                          {member.groups.map((group) => (
                            <Badge key={group} variant="secondary" className="text-xs">{group}</Badge>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.subOrg}</td>
                      <td className="py-3 px-4">
                        <Badge className={member.status === "active" ? "bg-[#12B76A] hover:bg-[#12B76A]" : "bg-[#F79009] hover:bg-[#F79009]"}>
                          {member.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.lastActive}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "Agents" && (
        <div className="grid grid-cols-3 gap-4">
          {agents.map((agent) => (
            <Card key={agent.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center">
                      <Bot className="w-5 h-5 text-[#1A56DB]" />
                    </div>
                    <div>
                      <h3 className="font-medium text-[#101828]">{agent.name}</h3>
                      <Badge variant="outline" className="text-xs mt-1">{agent.type}</Badge>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Model</span>
                    <Badge variant="secondary" className="text-xs">{agent.model}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Conversations</span>
                    <span className="font-medium text-[#101828]">{agent.conversations}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Status</span>
                    <Badge className="bg-[#12B76A] hover:bg-[#12B76A] text-xs">{agent.status}</Badge>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button variant="ghost" size="sm" className="flex-1 text-[#1A56DB]" onClick={() => toast(`Viewing agent: ${agent.name}`)}>View</Button>
                  <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error(`Disabling agent: ${agent.name}`)}>Disable</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Other tabs would follow similar patterns */}
      {activeTab === "Sub-Organizations" && (
        <Card className="shadow-sm">
          <CardContent className="p-8 text-center">
            <Building2 className="w-12 h-12 text-[#667085] mx-auto mb-3" />
            <p className="text-sm text-[#667085]">No sub-organizations configured</p>
            <Button variant="outline" size="sm" className="mt-4" onClick={() => toast("Sub-organization creation form would open")}>
              + Create Sub-Organization
            </Button>
          </CardContent>
        </Card>
      )}

      {activeTab === "Audit Log" && (
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Audit Log</CardTitle>
              <Button variant="outline" size="sm" onClick={() => toast.success("Downloading audit log CSV")}>
                <FileText className="w-4 h-4 mr-2" />
                Download CSV
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#667085]" />
                    <div>
                      <p className="text-sm font-medium text-[#101828]">{activity.description}</p>
                      <p className="text-xs text-[#667085]">{activity.actor} • {activity.timestamp}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => toast(`Viewing details: ${activity.description}`)}>View Details</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
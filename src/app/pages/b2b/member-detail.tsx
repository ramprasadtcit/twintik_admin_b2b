import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft, Edit, Eye, UserX, CreditCard, Bot,
  Users, TrendingUp, Activity, Mail, Phone, Briefcase
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { toast } from "sonner";

const tabs = ["Overview", "Digital Cards", "Agents", "Groups"];

const mockMember = {
  id: "1",
  name: "Sarah Chen",
  title: "Sales Director",
  email: "sarah@nexgen.com",
  phone: "+1 234-567-8900",
  role: "Group Manager",
  department: "Sales",
  groups: [
    { id: "1", name: "Sales Team APAC", color: "#12B76A" },
    { id: "2", name: "Enterprise Accounts", color: "#2E90FA" }
  ],
  subOrg: null,
  status: "active",
  joined: "Jan 15, 2025"
};

const performanceMetrics = [
  { label: "Card Shares", value: "234", change: "+12%", vsAvg: "above" },
  { label: "Leads Captured", value: "89", change: "+23%", vsAvg: "above" },
  { label: "Agent Conversations", value: "456", change: "+8%", vsAvg: "above" },
  { label: "Response Rate", value: "94%", change: "+3%", vsAvg: "above" },
];

const memberCards = [
  { id: "1", name: "Sales Card", template: "Professional", shares: 234, nfc: true, status: "active" },
  { id: "2", name: "Executive Card", template: "Executive", shares: 89, nfc: false, status: "active" },
];

const assignedAgents = {
  group: [
    { id: "1", name: "Sales Bot", via: "Sales Team APAC", conversations: 145 },
    { id: "2", name: "Lead Qualifier", via: "Enterprise Accounts", conversations: 67 },
  ],
  direct: [
    { id: "3", name: "Personal Assistant", access: "Full Control", conversations: 244 },
  ]
};

const recentActivity = [
  { id: "1", timestamp: "2h ago", action: "Shared card via QR", details: "At networking event" },
  { id: "2", timestamp: "5h ago", action: "Captured lead", details: "John Smith from TechCorp" },
  { id: "3", timestamp: "1d ago", action: "Updated card theme", details: "Changed to dark mode" },
  { id: "4", timestamp: "2d ago", action: "Used AI agent", details: "Sales Bot conversation" },
];

export function MemberDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Overview");

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/b2b/team" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to Team Members
      </Link>

      {/* Member Header */}
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            {/* Left: Member Info */}
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-xl">
                  {mockMember.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#101828]">{mockMember.name}</h1>
                  <Badge className="bg-[#7F56D9] hover:bg-[#7F56D9]">{mockMember.role}</Badge>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">Active</Badge>
                </div>
                <p className="text-sm text-[#667085] mb-2">{mockMember.title}</p>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-[#667085]">
                    <Mail className="w-3.5 h-3.5" />
                    {mockMember.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#667085]">
                    <Phone className="w-3.5 h-3.5" />
                    {mockMember.phone}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#667085]">
                    <Briefcase className="w-3.5 h-3.5" />
                    {mockMember.department}
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3">
                  {mockMember.groups.map((group) => (
                    <Badge 
                      key={group.id} 
                      style={{ backgroundColor: group.color }}
                      className="text-white text-xs"
                    >
                      {group.name}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-[#667085] mt-2">Joined {mockMember.joined}</p>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Edit member details")}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Member
              </Button>
              <Button variant="ghost" size="sm" className="text-[#1A56DB]" onClick={() => toast("Viewing member's portal perspective")}>
                <Eye className="w-4 h-4 mr-2" />
                View as Member
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error("Member disable requires confirmation")}>
                <UserX className="w-4 h-4 mr-2" />
                Disable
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
          {/* Performance Metrics */}
          <div className="grid grid-cols-4 gap-4">
            {performanceMetrics.map((metric) => (
              <Card key={metric.label} className="shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#667085]">{metric.label}</span>
                    <TrendingUp className={`w-3.5 h-3.5 ${metric.vsAvg === 'above' ? 'text-[#12B76A]' : 'text-[#F04438]'}`} />
                  </div>
                  <div className="text-2xl font-bold text-[#101828] mb-1">{metric.value}</div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#12B76A]">{metric.change}</span>
                    <span className="text-[#667085]">vs team avg</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Activity */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 hover:bg-[#F9FAFB] rounded-lg transition-colors">
                    <Activity className="w-5 h-5 text-[#667085] mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#101828]">{activity.action}</p>
                      <p className="text-xs text-[#667085]">{activity.details} • {activity.timestamp}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid grid-cols-3 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("Digital Cards")}>
              <CreditCard className="w-6 h-6" />
              <span>View Cards</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("Leads")}>
              <Users className="w-6 h-6" />
              <span>View Leads</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2" onClick={() => setActiveTab("Groups")}>
              <Users className="w-6 h-6" />
              <span>Manage Groups</span>
            </Button>
          </div>
        </div>
      )}

      {activeTab === "Digital Cards" && (
        <div className="grid grid-cols-2 gap-6">
          {memberCards.map((card) => (
            <Card key={card.id} className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-[#101828]">{card.name}</h3>
                    <p className="text-sm text-[#667085]">Template: {card.template}</p>
                  </div>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">{card.status}</Badge>
                </div>

                <div className="w-full h-48 bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] rounded-lg mb-4 flex items-center justify-center">
                  <CreditCard className="w-16 h-16 text-white/50" />
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-[#667085]">Shares</p>
                    <p className="text-lg font-bold text-[#101828]">{card.shares}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#667085]">NFC</p>
                    {card.nfc ? (
                      <Badge className="bg-[#12B76A] hover:bg-[#12B76A] mt-1">Enabled</Badge>
                    ) : (
                      <Badge variant="secondary" className="mt-1">Not Enabled</Badge>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => toast(`Previewing card: ${card.name}`)}>Preview</Button>
                  <Button variant="outline" size="sm" className="flex-1" onClick={() => toast(`Editing card: ${card.name}`)}>Edit</Button>
                  <Button variant="ghost" size="sm" onClick={() => toast(`Viewing analytics: ${card.name}`)}>Analytics</Button>
                </div>
              </CardContent>
            </Card>
          ))}

          <Card className="shadow-sm border-2 border-dashed border-[#D0D5DD] hover:border-[#1A56DB] transition-colors cursor-pointer">
            <CardContent className="p-6 flex flex-col items-center justify-center h-full">
              <div className="w-12 h-12 rounded-full bg-[#1A56DB]/10 flex items-center justify-center mb-3">
                <CreditCard className="w-6 h-6 text-[#1A56DB]" />
              </div>
              <p className="text-sm font-medium text-[#101828] mb-1">Assign New Card</p>
              <p className="text-xs text-[#667085] text-center">Create a new card for this member</p>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Agents" && (
        <div className="space-y-6">
          {/* Group-Assigned Agents */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Group-Assigned Agents</CardTitle>
              <p className="text-sm text-[#667085]">Agents available through group membership</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {assignedAgents.group.map((agent) => (
                  <div key={agent.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-[#1A56DB]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#101828]">{agent.name}</p>
                        <p className="text-xs text-[#667085]">via {agent.via}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#101828]">{agent.conversations}</p>
                      <p className="text-xs text-[#667085]">conversations</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Directly Assigned Agents */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Directly Assigned Agents</CardTitle>
                  <p className="text-sm text-[#667085]">Agents explicitly assigned to this member</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => toast("Opening agent assignment dialog")}>
                  + Assign Agent
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {assignedAgents.direct.map((agent) => (
                  <div key={agent.id} className="flex items-center justify-between p-4 bg-[#F9FAFB] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#7F56D9]/10 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-[#7F56D9]" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#101828]">{agent.name}</p>
                        <Badge variant="outline" className="text-xs mt-1">{agent.access}</Badge>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm font-medium text-[#101828]">{agent.conversations}</p>
                        <p className="text-xs text-[#667085]">conversations</p>
                      </div>
                      <Button variant="ghost" size="sm" onClick={() => toast(`Removing agent: ${agent.name}`)}>Remove</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Groups" && (
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Group Memberships</CardTitle>
              <Button variant="outline" size="sm" onClick={() => toast("Opening group assignment dialog")}>
                + Add to Group
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockMember.groups.map((group) => (
                <div key={group.id} className="flex items-center justify-between p-4 rounded-lg border-l-4" style={{ borderColor: group.color }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${group.color}20` }}>
                      <Users className="w-5 h-5" style={{ color: group.color }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#101828]">{group.name}</p>
                      <p className="text-xs text-[#667085]">Joined Jan 15, 2025</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast(`Removing from group: ${group.name}`)}>
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

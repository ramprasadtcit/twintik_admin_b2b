import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft, Edit, Trash2, Users, Bot,
  TrendingUp, BarChart3, PieChart, UserPlus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { toast } from "sonner";

const tabs = ["Members", "Agents", "Analytics"];

const mockGroup = {
  id: "1",
  name: "Sales Team APAC",
  description: "Asia-Pacific sales and business development team",
  color: "#12B76A",
  memberCount: 15,
  agentCount: 4,
  created: "Jan 2025",
  subOrg: null
};

const members = [
  { id: "1", name: "Sarah Chen", role: "Group Manager", email: "sarah@nexgen.com", department: "Sales", cardShares: 234, leads: 89, joined: "Jan 15, 2025" },
  { id: "2", name: "Mike Johnson", role: "Member", email: "mike@nexgen.com", department: "Sales", cardShares: 156, leads: 67, joined: "Jan 20, 2025" },
  { id: "3", name: "Emily Davis", role: "Member", email: "emily@nexgen.com", department: "Sales", cardShares: 201, leads: 78, joined: "Feb 1, 2025" },
  { id: "4", name: "David Wilson", role: "Member", email: "david@nexgen.com", department: "Sales", cardShares: 143, leads: 52, joined: "Feb 5, 2025" },
];

const agents = [
  { id: "1", name: "Sales Bot", type: "Public", model: "GPT-4", status: "active", conversations: 847, satisfaction: 4.6 },
  { id: "2", name: "Lead Qualifier", type: "Private", model: "Claude", status: "active", conversations: 523, satisfaction: 4.4 },
  { id: "3", name: "Product Expert", type: "Public", model: "GPT-4", status: "active", conversations: 312, satisfaction: 4.7 },
  { id: "4", name: "APAC Assistant", type: "Private", model: "GPT-4", status: "active", conversations: 198, satisfaction: 4.5 },
];

const kpis = [
  { label: "Total Leads", value: "286", change: "+23%", period: "this month" },
  { label: "Card Shares", value: "734", change: "+18%", period: "this month" },
  { label: "Agent Conversations", value: "1,880", change: "+31%", period: "this month" },
  { label: "Avg Response Rate", value: "92%", change: "+5%", period: "this month" },
];

export function GroupDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Members");

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/b2b/groups" className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to Groups
      </Link>

      {/* Group Header */}
      <Card className="shadow-sm" style={{ borderLeft: `4px solid ${mockGroup.color}` }}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            {/* Left: Group Info */}
            <div className="flex items-start gap-4">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${mockGroup.color}20` }}
              >
                <Users className="w-5 h-5" style={{ color: mockGroup.color }} />
              </div>
              <div>
                <h1 
                  className="text-2xl font-bold mb-1"
                  style={{ color: mockGroup.color }}
                >
                  {mockGroup.name}
                </h1>
                <p className="text-sm text-[#6B7280] mb-3">{mockGroup.description}</p>
                <div className="flex items-center gap-4 text-sm text-[#667085]">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {mockGroup.memberCount} members
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Bot className="w-4 h-4" />
                    {mockGroup.agentCount} agents
                  </span>
                  <span>•</span>
                  <span>Created {mockGroup.created}</span>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Edit group details")}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Group
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error("Group deletion requires confirmation")}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Group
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
      {activeTab === "Members" && (
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Group Members ({members.length})</CardTitle>
              <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Opening member invitation dialog")}>
                <UserPlus className="w-4 h-4 mr-2" />
                Add Members
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#D0D5DD]">
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Member</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Role</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Email</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Department</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Card Shares</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Leads</th>
                    <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Joined</th>
                    <th className="text-right py-3 px-4 text-xs font-medium text-[#667085] uppercase">Actions</th>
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
                      <td className="py-3 px-4">
                        <Badge variant="outline" className="text-xs">{member.role}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.email}</td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.department}</td>
                      <td className="py-3 px-4 text-sm font-medium text-[#101828]">{member.cardShares}</td>
                      <td className="py-3 px-4 text-sm font-medium text-[#101828]">{member.leads}</td>
                      <td className="py-3 px-4 text-sm text-[#667085]">{member.joined}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link to={`/b2b/team/${member.id}`}>
                            <Button variant="ghost" size="sm" className="text-[#1A56DB]">
                              View Profile
                            </Button>
                          </Link>
                          <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast(`Removing ${member.name} from group`)}>
                            Remove
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "Agents" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-[#667085]">
              Agents assigned to this group are available to all group members
            </p>
            <Button className="bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast("Opening agent assignment dialog")}>
              + Assign Agent
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {agents.map((agent) => (
              <Card key={agent.id} className="shadow-sm hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-[#1A56DB]/10 flex items-center justify-center">
                        <Bot className="w-6 h-6 text-[#1A56DB]" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#101828]">{agent.name}</h3>
                        <div className="flex gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">{agent.type}</Badge>
                          <Badge variant="secondary" className="text-xs">{agent.model}</Badge>
                        </div>
                      </div>
                    </div>
                    <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">{agent.status}</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-[#667085]">Conversations</p>
                      <p className="text-lg font-bold text-[#101828]">{agent.conversations}</p>
                      <p className="text-xs text-[#667085]">by group members</p>
                    </div>
                    <div>
                      <p className="text-xs text-[#667085]">Satisfaction</p>
                      <p className="text-lg font-bold text-[#101828]">{agent.satisfaction}</p>
                      <p className="text-xs text-[#667085]">out of 5.0</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Link to={`/b2b/agents/${agent.id}`} className="flex-1">
                      <Button variant="outline" size="sm" className="w-full">
                        View Agent
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast(`Unassigning agent: ${agent.name}`)}>
                      Unassign
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {activeTab === "Analytics" && (
        <div className="space-y-6">
          {/* Date Range Picker */}
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm">7 days</Button>
            <Button variant="outline" size="sm" className="bg-[#1A56DB] text-white hover:bg-[#1546B8]">30 days</Button>
            <Button variant="outline" size="sm">90 days</Button>
          </div>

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
                    <span className="text-[#12B76A]">{kpi.change}</span>
                    <span className="text-[#667085]">{kpi.period}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Member Leaderboard */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Member Leaderboard
              </CardTitle>
              <p className="text-sm text-[#667085]">Ranked by leads captured this month</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {members.slice(0, 5).sort((a, b) => b.leads - a.leads).map((member, index) => (
                  <div key={member.id} className="flex items-center gap-4 p-3 bg-[#F9FAFB] rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-[#1A56DB]/10 flex items-center justify-center font-bold text-[#1A56DB]">
                      #{index + 1}
                    </div>
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-[#7F56D9]/10 text-[#7F56D9] text-xs">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-[#101828]">{member.name}</p>
                      <p className="text-xs text-[#667085]">{member.cardShares} shares</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#101828]">{member.leads}</p>
                      <p className="text-xs text-[#667085]">leads</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Group vs Org Average */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                Group vs Organization Average
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-xs text-[#667085] mb-1">Leads per Member</p>
                  <p className="text-2xl font-bold text-[#12B76A] mb-1">19.1</p>
                  <p className="text-xs text-[#12B76A]">+24% vs org avg</p>
                </div>
                <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-xs text-[#667085] mb-1">Response Rate</p>
                  <p className="text-2xl font-bold text-[#12B76A] mb-1">92%</p>
                  <p className="text-xs text-[#12B76A]">+8% vs org avg</p>
                </div>
                <div className="text-center p-4 bg-[#F9FAFB] rounded-lg">
                  <p className="text-xs text-[#667085] mb-1">Card Shares</p>
                  <p className="text-2xl font-bold text-[#12B76A] mb-1">48.9</p>
                  <p className="text-xs text-[#12B76A]">+18% vs org avg</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

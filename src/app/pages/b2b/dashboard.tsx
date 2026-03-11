import { Link } from "react-router";
import { Users, Folder, Bot, CreditCard, TrendingUp, Activity } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const activityData = [
  { day: "Mon", interactions: 145 },
  { day: "Tue", interactions: 178 },
  { day: "Wed", interactions: 203 },
  { day: "Thu", interactions: 189 },
  { day: "Fri", interactions: 224 },
  { day: "Sat", interactions: 156 },
  { day: "Sun", interactions: 132 },
];

const recentLeads = [
  { name: "Michael Brown", company: "TechCorp", source: "QR", time: "10 min ago" },
  { name: "Lisa Anderson", company: "DesignHub", source: "NFC", time: "1 hour ago" },
  { name: "James Wilson", company: "StartupXYZ", source: "WhatsApp", time: "2 hours ago" },
  { name: "Sarah Davis", company: "Innovation Inc", source: "AI", time: "4 hours ago" },
];

export function B2BDashboard() {
  const getSourceColor = (source: string) => {
    switch (source) {
      case "QR": return "bg-[#1A56DB] text-white";
      case "NFC": return "bg-[#7F56D9] text-white";
      case "WhatsApp": return "bg-[#12B76A] text-white";
      case "AI": return "bg-[#2E90FA] text-white";
      default: return "bg-[#667085] text-white";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">Dashboard</h1>
        <p className="text-sm text-[#667085] mt-1">Good morning! Here's your team's overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          label="Team Members"
          value="48"
          trend={{ value: 8, isPositive: true }}
          icon={Users}
          accentColor="blue"
        />
        <StatCard
          label="Active Groups"
          value="12"
          icon={Folder}
          accentColor="blue"
        />
        <StatCard
          label="Agents"
          value="8"
          trend={{ value: 33, isPositive: true }}
          icon={Bot}
          accentColor="blue"
        />
        <StatCard
          label="Leads (This Month)"
          value="1,247"
          trend={{ value: 18.5, isPositive: true }}
          icon={TrendingUp}
          accentColor="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Activity */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-[#1A56DB]" />
              Weekly Interactions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" />
                <XAxis dataKey="day" stroke="#667085" fontSize={12} />
                <YAxis stroke="#667085" fontSize={12} />
                <Tooltip />
                <Bar dataKey="interactions" fill="#1A56DB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/b2b/team" className="w-full p-3 text-left hover:bg-[#F9FAFB] rounded-lg transition-colors flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-[#1A56DB]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#101828]">Invite Team Member</p>
                <p className="text-xs text-[#667085]">Add new users</p>
              </div>
            </Link>
            <Link to="/b2b/agents/create" className="w-full p-3 text-left hover:bg-[#F9FAFB] rounded-lg transition-colors flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#1A56DB]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#101828]">Create Agent</p>
                <p className="text-xs text-[#667085]">Set up AI assistant</p>
              </div>
            </Link>
            <Link to="/b2b/groups" className="w-full p-3 text-left hover:bg-[#F9FAFB] rounded-lg transition-colors flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <Folder className="w-5 h-5 text-[#1A56DB]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#101828]">Create Group</p>
                <p className="text-xs text-[#667085]">Organize your team</p>
              </div>
            </Link>
            <Link to="/b2b/cards" className="w-full p-3 text-left hover:bg-[#F9FAFB] rounded-lg transition-colors flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-[#1A56DB]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#101828]">Design Card</p>
                <p className="text-xs text-[#667085]">Customize cards</p>
              </div>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Leads */}
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Leads</CardTitle>
            <Link to="/b2b/leads" className="text-sm text-[#1A56DB] hover:underline">View all</Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentLeads.map((lead, i) => (
              <div key={i} className="flex items-center gap-4 p-3 hover:bg-[#F9FAFB] rounded-lg transition-colors">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-[#1A56DB] text-white text-sm">
                    {lead.name.split(" ").map(n => n[0]).join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#101828]">{lead.name}</p>
                  <p className="text-xs text-[#667085]">{lead.company}</p>
                </div>
                <Badge className={`${getSourceColor(lead.source)} text-xs`}>
                  {lead.source}
                </Badge>
                <span className="text-xs text-[#667085] whitespace-nowrap">{lead.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Performing Agents */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Top Performing Agents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "Support Bot", conversations: 342, rating: 4.8 },
              { name: "Lead Qualifier", conversations: 287, rating: 4.6 },
              { name: "Sales Assistant", conversations: 215, rating: 4.7 },
            ].map((agent, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-[#1A56DB]" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#101828]">{agent.name}</p>
                  <p className="text-xs text-[#667085]">{agent.conversations} conversations</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-medium text-[#101828]">{agent.rating}</span>
                    <span className="text-yellow-500">★</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

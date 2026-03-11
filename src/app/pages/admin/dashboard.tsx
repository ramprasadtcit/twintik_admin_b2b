import { useState } from "react";
import { Link } from "react-router";
import { Building2, Users, Bot, CreditCard, DollarSign, AlertCircle } from "lucide-react";
import { StatCard } from "../../components/stat-card";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { toast } from "sonner";

const chartData = [
  { id: 'jan', month: "Jan", orgs: 12, users: 450 },
  { id: 'feb', month: "Feb", orgs: 18, users: 680 },
  { id: 'mar', month: "Mar", orgs: 25, users: 920 },
  { id: 'apr', month: "Apr", orgs: 34, users: 1240 },
  { id: 'may', month: "May", orgs: 45, users: 1680 },
  { id: 'jun', month: "Jun", orgs: 58, users: 2150 },
];

const recentActivity = [
  { id: 'act-1', type: "org", label: "Acme Corp", action: "Organization created", tenant: "Enterprise", time: "5 min ago" },
  { id: 'act-2', type: "user", label: "John Smith", action: "B2C user signed up", tenant: "B2C", time: "12 min ago" },
  { id: 'act-3', type: "agent", label: "Support Bot", action: "Agent deployed", tenant: "TechStart", time: "23 min ago" },
  { id: 'act-4', type: "nfc", label: "NFC Card #1234", action: "Shipped", tenant: "Acme Corp", time: "1 hour ago" },
  { id: 'act-5', type: "subscription", label: "Growth Plan", action: "Subscription upgraded", tenant: "DesignCo", time: "2 hours ago" },
];

const alerts = [
  { id: 'alert-1', severity: "high", message: "3 NFC deliveries failed", action: "Review" },
  { id: 'alert-2', severity: "medium", message: "2 payment failures pending", action: "Contact" },
  { id: 'alert-3', severity: "low", message: "5 support tickets unassigned", action: "Assign" },
];

export function AdminDashboard() {
  const [chartPeriod, setChartPeriod] = useState<"30d" | "90d" | "1yr">("30d");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-[#101828]">TwinTik Platform Admin</h1>
        <p className="text-sm text-[#667085] mt-1">Welcome back, Super Admin • Last login: Today at 9:24 AM</p>
      </div>

      {/* Platform Health Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          label="Total Organizations"
          value="58"
          trend={{ value: 12.5, isPositive: true }}
          icon={Building2}
          accentColor="purple"
        />
        <StatCard
          label="Total B2C Users"
          value="2,150"
          trend={{ value: 8.3, isPositive: true }}
          icon={Users}
          accentColor="purple"
        />
        <StatCard
          label="Active Agents"
          value="247"
          trend={{ value: 15.2, isPositive: true }}
          icon={Bot}
          accentColor="purple"
        />
        <StatCard
          label="NFC Requests"
          value="34"
          icon={CreditCard}
          accentColor="purple"
        />
        <StatCard
          label="Monthly Revenue"
          value="$142K"
          trend={{ value: 23.1, isPositive: true }}
          icon={DollarSign}
          accentColor="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Growth Chart */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Platform Growth</CardTitle>
            <div className="flex gap-4 mt-2">
              {(["30d", "90d", "1yr"] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => { setChartPeriod(period); toast(`Showing ${period} data`); }}
                  className={`px-3 py-1 text-xs rounded-md transition-colors ${chartPeriod === period ? "bg-[#1A56DB] text-white" : "hover:bg-[#F2F4F7] text-[#667085]"}`}
                >
                  {period}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F2F4F7" />
                <XAxis dataKey="month" stroke="#667085" fontSize={12} />
                <YAxis stroke="#667085" fontSize={12} />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="orgs" 
                  stroke="#7F56D9" 
                  strokeWidth={2}
                  name="Organizations"
                  dot={{ fill: "#7F56D9" }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="#1A56DB" 
                  strokeWidth={2}
                  name="B2C Users"
                  dot={{ fill: "#1A56DB" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Alerts Panel */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-[#F79009]" />
              Alerts
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="p-3 bg-[#F9FAFB] rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-sm text-[#101828] flex-1">{alert.message}</p>
                    <Badge 
                      variant={alert.severity === "high" ? "destructive" : "secondary"}
                      className="text-xs"
                    >
                      {alert.severity}
                    </Badge>
                  </div>
                  <button onClick={() => toast(`${alert.action}: ${alert.message}`)} className="text-xs text-[#1A56DB] hover:underline">
                    {alert.action} →
                  </button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* NFC Pipeline Summary */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>NFC Request Pipeline</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 gap-4">
            {[
              { label: "Pending", count: 8, color: "bg-[#667085]" },
              { label: "Configured", count: 12, color: "bg-[#2E90FA]" },
              { label: "Shipped", count: 10, color: "bg-[#F79009]" },
              { label: "Delivered", count: 21, color: "bg-[#12B76A]" },
              { label: "Failed", count: 3, color: "bg-[#F04438]" },
            ].map((stage) => (
              <div key={stage.label} className="text-center">
                <div className={`${stage.color} h-2 rounded-full mb-2`} />
                <p className="text-2xl font-bold text-[#101828]">{stage.count}</p>
                <p className="text-xs text-[#667085] uppercase tracking-wide">{stage.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Platform Activity */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Recent Platform Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-3 hover:bg-[#F9FAFB] rounded-lg transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#1A56DB]/10 flex items-center justify-center flex-shrink-0">
                  {activity.type === "org" && <Building2 className="w-4 h-4 text-[#1A56DB]" />}
                  {activity.type === "user" && <Users className="w-4 h-4 text-[#1A56DB]" />}
                  {activity.type === "agent" && <Bot className="w-4 h-4 text-[#1A56DB]" />}
                  {activity.type === "nfc" && <CreditCard className="w-4 h-4 text-[#1A56DB]" />}
                  {activity.type === "subscription" && <DollarSign className="w-4 h-4 text-[#1A56DB]" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-[#101828]">
                    <span className="font-medium">{activity.label}</span> • {activity.action}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="outline" className="text-xs">{activity.tenant}</Badge>
                    <span className="text-xs text-[#667085]">{activity.time}</span>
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
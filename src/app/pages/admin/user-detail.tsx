import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft, Edit, Bot,
  Activity, Eye, Shield, Mail, Phone, MapPin
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Progress } from "../../components/ui/progress";
import { toast } from "sonner";

const tabs = ["Profile", "Digital Card", "AI Twin", "Leads", "Activity Log"];

const mockUser = {
  id: "1",
  name: "Ramprasad Kumar",
  email: "ramprasad.kumar@gmail.com",
  phone: "+91 98765 43210",
  plan: "Premium",
  status: "active",
  signupDate: "Mar 5, 2026",
  lastActive: "2h ago",
  location: "Bangalore, India",
};

const usageMetrics = [
  { label: "AI Chats", used: 847, limit: 1000 },
  { label: "Contacts", used: 234, limit: 500 },
  { label: "Documents", used: 12, limit: 50 },
];

const leads = [
  { id: "1", name: "Sarah Johnson", company: "TechCorp", source: "QR Code", date: "Mar 8, 2026", status: "New" },
  { id: "2", name: "Mike Chen", company: "DesignStudio", source: "NFC", date: "Mar 7, 2026", status: "Contacted" },
  { id: "3", name: "Emily Davis", company: "StartupXYZ", source: "WhatsApp", date: "Mar 6, 2026", status: "Qualified" },
];

const activityLog = [
  { id: "1", timestamp: "2h ago", action: "Logged in", details: "Web app login from Chrome" },
  { id: "2", timestamp: "5h ago", action: "Edited card", details: "Updated profile photo and bio" },
  { id: "3", timestamp: "1d ago", action: "Captured lead", details: "New lead: Sarah Johnson via QR scan" },
  { id: "4", timestamp: "2d ago", action: "Trained AI", details: "Uploaded 3 new documents to knowledge base" },
];

export function AdminUserDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("Profile");

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/admin/users" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to B2C Users
      </Link>

      {/* User Header */}
      <Card className="shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            {/* Left: User Info */}
            <div className="flex items-start gap-4">
              <Avatar className="w-16 h-16">
                <AvatarFallback className="bg-[#7F56D9]/10 text-[#7F56D9] text-xl">
                  {mockUser.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl font-bold text-[#101828]">{mockUser.name}</h1>
                  <Badge className="bg-[#F79009] hover:bg-[#F79009]">{mockUser.plan}</Badge>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A]">Active</Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm text-[#667085]">
                    <Mail className="w-3.5 h-3.5" />
                    {mockUser.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#667085]">
                    <Phone className="w-3.5 h-3.5" />
                    {mockUser.phone}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#667085] mt-2">
                  <span>Signed up {mockUser.signupDate}</span>
                  <span>•</span>
                  <span>Last active {mockUser.lastActive}</span>
                </div>
              </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Edit user details")}>
                <Edit className="w-4 h-4 mr-2" />
                Edit User
              </Button>
              <Button variant="ghost" size="sm" className="text-[#7F56D9]" onClick={() => toast("Password reset email sent")}>
                <Shield className="w-4 h-4 mr-2" />
                Reset Password
              </Button>
              <Button variant="ghost" size="sm" className="text-[#F04438]" onClick={() => toast.error("Account disable requires confirmation")}>
                Disable Account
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
      {activeTab === "Profile" && (
        <div className="grid grid-cols-2 gap-6">
          {/* Contact Info */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide">Full Name</label>
                <p className="text-sm font-medium text-[#101828] mt-1">{mockUser.name}</p>
              </div>
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide">Email</label>
                <p className="text-sm font-medium text-[#101828] mt-1">{mockUser.email}</p>
              </div>
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide">Phone</label>
                <p className="text-sm font-medium text-[#101828] mt-1">{mockUser.phone}</p>
              </div>
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide">Location</label>
                <p className="text-sm font-medium text-[#101828] mt-1 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#667085]" />
                  {mockUser.location}
                </p>
              </div>
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide">Linked Accounts</label>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="text-xs">Google - Connected</Badge>
                  <Badge variant="secondary" className="text-xs">Apple - Not Connected</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Subscription */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Subscription & Usage</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                <span className="text-sm font-medium text-[#101828]">Current Plan</span>
                <Badge className="bg-[#F79009] hover:bg-[#F79009]">{mockUser.plan}</Badge>
              </div>
              
              {usageMetrics.map((metric) => {
                const percentage = (metric.used / metric.limit) * 100;
                return (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-[#101828]">{metric.label}</span>
                      <span className="text-sm text-[#667085]">
                        {metric.used} / {metric.limit}
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                );
              })}

              <Button variant="ghost" size="sm" className="w-full text-[#7F56D9]" onClick={() => toast("Opening manual override panel")}>
                Manual Override
              </Button>
            </CardContent>
          </Card>

          {/* Account Dates */}
          <Card className="shadow-sm col-span-2">
            <CardHeader>
              <CardTitle>Account Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Created</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockUser.signupDate}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Last Login</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockUser.lastActive}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Last Profile Edit</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">5h ago</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Digital Card" && (
        <div className="grid grid-cols-2 gap-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Live Card Preview</CardTitle>
            </CardHeader>
            <CardContent className="flex justify-center p-8">
              <div className="w-[375px] h-[680px] border-8 border-[#101828] rounded-[40px] bg-white shadow-2xl flex items-center justify-center">
                <p className="text-[#667085]">Card Preview</p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle>Card Metadata</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Card URL</label>
                  <p className="text-sm font-medium text-[#1A56DB] mt-1 break-all">
                    https://twin.tik/ramprasad
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-[#667085] uppercase tracking-wide">Total Shares</label>
                    <p className="text-2xl font-bold text-[#101828] mt-1">1,247</p>
                  </div>
                  <div>
                    <label className="text-xs text-[#667085] uppercase tracking-wide">Total Views</label>
                    <p className="text-2xl font-bold text-[#101828] mt-1">5,832</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">NFC Status</label>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A] mt-1">Provisioned</Badge>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Last Edited</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">5 hours ago</p>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => toast("Opening card visitor preview")}>
                <Eye className="w-4 h-4 mr-2" />
                Preview as Visitor
              </Button>
              <Button variant="outline" className="flex-1 text-[#F04438] border-[#F04438]" onClick={() => toast.error("Card disable requires confirmation")}>
                Disable Card
              </Button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "AI Twin" && (
        <div className="space-y-6">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>AI Twin Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-6">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Agent Name</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">Ramprasad's AI</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Status</label>
                  <Badge className="bg-[#12B76A] hover:bg-[#12B76A] mt-1">Online</Badge>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Model</label>
                  <Badge variant="outline" className="mt-1">GPT-4</Badge>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Conversations</label>
                  <p className="text-2xl font-bold text-[#101828] mt-1">847</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Training Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-4 gap-4 mb-4">
                <div className="p-3 bg-[#F9FAFB] rounded-lg">
                  <p className="text-2xl font-bold text-[#101828]">12</p>
                  <p className="text-xs text-[#667085]">Documents</p>
                </div>
                <div className="p-3 bg-[#F9FAFB] rounded-lg">
                  <p className="text-2xl font-bold text-[#101828]">45</p>
                  <p className="text-xs text-[#667085]">Q&A Pairs</p>
                </div>
                <div className="p-3 bg-[#F9FAFB] rounded-lg">
                  <p className="text-2xl font-bold text-[#101828]">8</p>
                  <p className="text-xs text-[#667085]">URL Sources</p>
                </div>
                <div className="p-3 bg-[#F9FAFB] rounded-lg">
                  <p className="text-2xl font-bold text-[#101828]">24.5K</p>
                  <p className="text-xs text-[#667085]">Indexed Tokens</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" onClick={() => toast("Opening AI conversation log")}>
                  <Bot className="w-4 h-4 mr-2" />
                  View Conversations
                </Button>
                <Button variant="outline" className="flex-1 text-[#F04438] border-[#F04438]" onClick={() => toast.error("AI Twin disable requires confirmation")}>
                  Disable AI Twin
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "Leads" && (
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle>Captured Leads ({leads.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#D0D5DD]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Name</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Company</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Source</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase">Status</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-[#667085] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB]">
                    <td className="py-3 px-4 text-sm font-medium text-[#101828]">{lead.name}</td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{lead.company}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className="text-xs">{lead.source}</Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{lead.date}</td>
                    <td className="py-3 px-4">
                      <Badge variant="secondary" className="text-xs">{lead.status}</Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => toast(`Viewing lead: ${lead.name}`)}>View Details</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {activeTab === "Activity Log" && (
        <Card className="shadow-sm">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Activity Log</CardTitle>
              <Button variant="outline" size="sm" onClick={() => toast.success("Exporting activity log CSV")}>Export CSV</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {activityLog.map((log) => (
                <div key={log.id} className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-lg">
                  <div className="flex items-center gap-3">
                    <Activity className="w-4 h-4 text-[#667085]" />
                    <div>
                      <p className="text-sm font-medium text-[#101828]">{log.action}</p>
                      <p className="text-xs text-[#667085]">{log.details} • {log.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  Edit,
  Copy,
  UserPlus,
  Palette,
  Users,
  Layout,
  Calendar,
  User,
  Activity,
  Search,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import type { ThemeListingItem } from "./theme-management";
import { toast } from "sonner";

// ─── Seed data for detail view ─────────────────────────────────────────────────

const seedDetail: ThemeListingItem & { createdAt: string; updatedAt: string; assignedUserIds: string[] } = {
  id: "th-1",
  name: "Corporate Blue",
  templateType: "Corporate",
  assignedGroupsCount: 2,
  lastUpdated: "Mar 8, 2026",
  status: "Active",
  createdBy: "Sarah Chen",
  primaryColor: "#1A56DB",
  createdAt: "Feb 15, 2026",
  updatedAt: "Mar 8, 2026",
  assignedUserIds: ["u1", "u2", "u3", "u4", "u5"],
};

const assignedUsersList = [
  { id: "u1", name: "Sarah Chen", email: "sarah@acme.com", group: "Sales Team" },
  { id: "u2", name: "Mike Johnson", email: "mike@acme.com", group: "Sales Team" },
  { id: "u3", name: "Emma Wilson", email: "emma@acme.com", group: "Marketing Team" },
  { id: "u4", name: "David Lee", email: "david@acme.com", group: "Marketing Team" },
  { id: "u5", name: "Lisa Anderson", email: "lisa@acme.com", group: "Sales Team" },
];

const activityLog = [
  { id: "a1", time: "Mar 8, 2026 2:30 PM", actor: "Sarah Chen", action: "Theme updated", detail: "Primary color changed" },
  { id: "a2", time: "Mar 7, 2026 10:15 AM", actor: "System", action: "Theme assigned", detail: "Assigned to Marketing Team" },
  { id: "a3", time: "Mar 5, 2026 4:00 PM", actor: "Mike Johnson", action: "Theme duplicated", detail: "Created 'Corporate Blue (Copy)'" },
  { id: "a4", time: "Mar 1, 2026 9:00 AM", actor: "Sarah Chen", action: "Theme created", detail: "Initial version" },
];

// ─── Preview thumbnail ─────────────────────────────────────────────────────────

function ThemePreviewThumb({ theme }: { theme: ThemeListingItem }) {
  const bg = theme.previewGradient ?? theme.primaryColor;
  return (
    <div className="rounded-xl overflow-hidden border border-[#E5E7EB] shadow-md aspect-[3/2] max-w-[280px] w-full" style={{ background: bg }}>
      <div className="h-2/5 w-full" />
      <div className="flex-1 flex items-center justify-center bg-white/10 backdrop-blur-sm">
        <div className="w-14 h-14 rounded-full bg-white/90 border-2 border-white shadow flex items-center justify-center">
          <User className="w-7 h-7 text-[#6B7280]" />
        </div>
      </div>
      <div className="h-1/5 bg-white/5" />
    </div>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export function ThemeDetail() {
  const { id } = useParams();
  const [theme] = useState(seedDetail);
  const [searchUsers, setSearchUsers] = useState("");

  const filteredUsers = assignedUsersList.filter(
    (u) =>
      !searchUsers ||
      u.name.toLowerCase().includes(searchUsers.toLowerCase()) ||
      u.email.toLowerCase().includes(searchUsers.toLowerCase())
  );

  if (!theme) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/b2b/cards">
          <Button variant="ghost" size="sm" className="text-[#6B7280]">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to themes
          </Button>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          <ThemePreviewThumb theme={theme} />
          <div>
            <h1 className="text-[28px] font-bold text-[#101828] tracking-tight">{theme.name}</h1>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <Badge
                className={
                  theme.status === "Active"
                    ? "bg-[#ECFDF5] text-[#059669] border-0 font-medium"
                    : "bg-[#F3F4F6] text-[#6B7280] border-0 font-medium"
                }
              >
                {theme.status}
              </Badge>
              <span className="flex items-center gap-1.5 text-sm text-[#6B7280]">
                <Layout className="w-4 h-4" />
                {theme.templateType}
              </span>
              <span className="flex items-center gap-1.5 text-sm text-[#6B7280]">
                <Users className="w-4 h-4" />
                {theme.assignedGroupsCount} group{theme.assignedGroupsCount !== 1 ? "s" : ""} · {theme.assignedUserIds?.length ?? 0} users
              </span>
            </div>
            <p className="text-xs text-[#9CA3AF] mt-2">Created by {theme.createdBy} · Last updated {theme.lastUpdated}</p>
          </div>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <Link to={`/b2b/cards/${id}/edit`}>
            <Button variant="outline" size="sm" className="rounded-lg">
              <Edit className="w-4 h-4 mr-2" />
              Edit
            </Button>
          </Link>
          <Button variant="outline" size="sm" className="rounded-lg" onClick={() => toast.success("Theme duplicated")}>
            <Copy className="w-4 h-4 mr-2" />
            Duplicate
          </Button>
          <Button size="sm" className="rounded-lg bg-[#1A56DB] hover:bg-[#1546B8]">
            <UserPlus className="w-4 h-4 mr-2" />
            Assign
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="rounded-xl p-1 bg-[#F3F4F6] w-full max-w-md">
          <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm flex-1">
            Overview
          </TabsTrigger>
          <TabsTrigger value="users" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm flex-1">
            Assigned users
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm flex-1">
            Activity log
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6 space-y-6">
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Theme settings summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">Template</p>
                <p className="text-sm font-medium text-[#111827]">{theme.templateType}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">Primary colour</p>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full border border-[#E5E7EB] shadow-inner" style={{ backgroundColor: theme.primaryColor }} />
                  <span className="text-sm font-mono text-[#374151]">{theme.primaryColor}</span>
                </div>
              </div>
              <div>
                <p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">Created</p>
                <p className="text-sm text-[#111827]">{(theme as typeof seedDetail).createdAt}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#9CA3AF] uppercase tracking-wide mb-1">Last updated</p>
                <p className="text-sm text-[#111827]">{(theme as typeof seedDetail).updatedAt}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Preview snapshot</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center p-6 bg-[#F9FAFB] rounded-xl">
                <ThemePreviewThumb theme={theme} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle className="text-base">Assigned users</CardTitle>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                  <Input placeholder="Search users..." className="pl-9 rounded-lg" value={searchUsers} onChange={(e) => setSearchUsers(e.target.value)} />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredUsers.map((u) => (
                  <div key={u.id} className="flex items-center gap-4 p-4 rounded-xl border border-[#E5E7EB] hover:border-[#1A56DB]/20 transition-colors">
                    <Avatar className="w-10 h-10">
                      <AvatarFallback className="bg-[#1A56DB]/10 text-[#1A56DB] text-sm font-medium">
                        {u.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#111827]">{u.name}</p>
                      <p className="text-xs text-[#6B7280] truncate">{u.email}</p>
                    </div>
                    <Badge variant="outline" className="text-xs flex-shrink-0">
                      {u.group}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity" className="mt-6">
          <Card className="rounded-xl border-[#E5E7EB] shadow-sm">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#6B7280]" />
                Activity log
              </CardTitle>
              <p className="text-xs text-[#6B7280] mt-1">Recent changes and assignments for this theme</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-0">
                {activityLog.map((entry, i) => (
                  <div key={entry.id} className="flex gap-4 py-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-[#EFF6FF] flex items-center justify-center flex-shrink-0">
                        <Activity className="w-4 h-4 text-[#1A56DB]" />
                      </div>
                      {i < activityLog.length - 1 && <div className="w-px flex-1 bg-[#E5E7EB] my-1 min-h-[24px]" />}
                    </div>
                    <div className="flex-1 min-w-0 pb-4">
                      <p className="text-sm font-medium text-[#111827]">{entry.action}</p>
                      <p className="text-xs text-[#6B7280] mt-0.5">{entry.detail}</p>
                      <p className="text-[11px] text-[#9CA3AF] mt-1">
                        {entry.time} · {entry.actor}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

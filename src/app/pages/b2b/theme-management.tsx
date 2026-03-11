import { useState, useMemo } from "react";
import { Link } from "react-router";
import {
  Search, Plus, MoreVertical, Edit, Copy, UserPlus, Trash2, Palette,
  Calendar, Users, Layout, User,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../components/ui/dropdown-menu";

// ─── Types ─────────────────────────────────────────────────────────────────────

export type ThemeTemplateType = "Minimal" | "Corporate" | "Creative" | "Executive" | "Event";
export type ThemeStatus = "Active" | "Draft";

export type ThemeListingItem = {
  id: string;
  name: string;
  templateType: ThemeTemplateType;
  assignedGroupsCount: number;
  lastUpdated: string;
  status: ThemeStatus;
  createdBy: string;
  primaryColor: string;
  previewGradient?: string;
};

// ─── Seed data ─────────────────────────────────────────────────────────────────

const seedThemes: ThemeListingItem[] = [
  { id: "th-1", name: "Corporate Blue", templateType: "Corporate", assignedGroupsCount: 2, lastUpdated: "Mar 8, 2026", status: "Active", createdBy: "Sarah Chen", primaryColor: "#1A56DB" },
  { id: "th-2", name: "Royal Executive", templateType: "Executive", assignedGroupsCount: 1, lastUpdated: "Mar 7, 2026", status: "Active", createdBy: "Mike Johnson", primaryColor: "#7F56D9" },
  { id: "th-3", name: "Midnight Navy", templateType: "Corporate", assignedGroupsCount: 1, lastUpdated: "Mar 5, 2026", status: "Active", createdBy: "Sarah Chen", primaryColor: "#0A1F44" },
  { id: "th-4", name: "Event Bright", templateType: "Event", assignedGroupsCount: 0, lastUpdated: "Mar 6, 2026", status: "Draft", createdBy: "Emma Wilson", primaryColor: "#E11D48", previewGradient: "linear-gradient(135deg,#E11D48,#F97316)" },
  { id: "th-5", name: "Clean Minimal", templateType: "Minimal", assignedGroupsCount: 0, lastUpdated: "Mar 4, 2026", status: "Draft", createdBy: "David Lee", primaryColor: "#374151" },
  { id: "th-6", name: "Creative Wave", templateType: "Creative", assignedGroupsCount: 1, lastUpdated: "Mar 3, 2026", status: "Active", createdBy: "Lisa Anderson", primaryColor: "#059669", previewGradient: "linear-gradient(135deg,#059669,#06B6D4)" },
];

// ─── Theme card thumbnail ──────────────────────────────────────────────────────

function ThemeThumbnail({ theme }: { theme: ThemeListingItem }) {
  const bg = theme.previewGradient ?? theme.primaryColor;
  return (
    <div
      className="w-full aspect-[3/2] rounded-t-xl overflow-hidden flex flex-col transition-transform duration-200 group-hover:scale-[1.02]"
      style={{ background: bg }}
    >
      <div className="h-2/5 w-full" />
      <div className="flex-1 flex items-center justify-center bg-white/10 backdrop-blur-sm">
        <div className="w-12 h-12 rounded-full bg-white/90 border-2 border-white shadow flex items-center justify-center">
          <User className="w-6 h-6 text-[#6B7280]" />
        </div>
      </div>
      <div className="h-1/4 bg-white/5" />
    </div>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export function ThemeManagement() {
  const [themes, setThemes] = useState<ThemeListingItem[]>(seedThemes);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [filterGroups, setFilterGroups] = useState<string>("all");
  const [filterCreatedBy, setFilterCreatedBy] = useState<string>("all");

  const filtered = useMemo(() => {
    return themes.filter((t) => {
      const matchSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.templateType.toLowerCase().includes(search.toLowerCase());
      const matchStatus = filterStatus === "all" || t.status === filterStatus;
      const matchGroups =
        filterGroups === "all" ||
        (filterGroups === "assigned" && t.assignedGroupsCount > 0) ||
        (filterGroups === "unassigned" && t.assignedGroupsCount === 0);
      const matchCreator = filterCreatedBy === "all" || t.createdBy === filterCreatedBy;
      return matchSearch && matchStatus && matchGroups && matchCreator;
    });
  }, [themes, search, filterStatus, filterGroups, filterCreatedBy]);

  const createdByOptions = useMemo(() => {
    const names = Array.from(new Set(themes.map((t) => t.createdBy)));
    return names.sort();
  }, [themes]);

  const handleDuplicate = (theme: ThemeListingItem) => {
    const copy: ThemeListingItem = {
      ...theme,
      id: `th-${Date.now()}`,
      name: `${theme.name} (Copy)`,
      status: "Draft",
      assignedGroupsCount: 0,
      lastUpdated: new Date().toISOString().split("T")[0],
    };
    setThemes((prev) => [...prev, copy]);
  };

  const handleDelete = (id: string) => {
    setThemes((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#101828] tracking-tight">Theme Management</h1>
          <p className="text-sm text-[#6B7280] mt-1">
            Create, customize, and assign branding themes to groups and users.
          </p>
        </div>
        <Link to="/b2b/cards/create">
          <Button className="w-full sm:w-auto bg-[#1A56DB] hover:bg-[#1546B8] shadow-sm rounded-lg">
            <Plus className="w-4 h-4 mr-2" />
            Create Theme
          </Button>
        </Link>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <Input
            placeholder="Search themes..."
            className="pl-9 h-10 bg-white border-[#E5E7EB] rounded-lg focus-visible:ring-2 focus-visible:ring-[#1A56DB]/20"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[140px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Draft">Draft</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterGroups} onValueChange={setFilterGroups}>
            <SelectTrigger className="w-[160px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Assigned" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All groups</SelectItem>
              <SelectItem value="assigned">Has assignment</SelectItem>
              <SelectItem value="unassigned">Unassigned</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterCreatedBy} onValueChange={setFilterCreatedBy}>
            <SelectTrigger className="w-[160px] h-10 rounded-lg border-[#E5E7EB] bg-white">
              <SelectValue placeholder="Created by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All creators</SelectItem>
              {createdByOptions.map((name) => (
                <SelectItem key={name} value={name}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Theme cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filtered.map((theme) => (
          <Card
            key={theme.id}
            className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm hover:shadow-md hover:border-[#D0D5DD] transition-all duration-200"
          >
            <Link to={`/b2b/cards/${theme.id}`} className="block">
              <ThemeThumbnail theme={theme} />
            </Link>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <Link to={`/b2b/cards/${theme.id}`}>
                    <h3 className="text-sm font-semibold text-[#101828] truncate hover:text-[#1A56DB] transition-colors">
                      {theme.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Layout className="w-3.5 h-3.5 text-[#9CA3AF] flex-shrink-0" />
                    <span className="text-xs text-[#6B7280]">{theme.templateType}</span>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#374151] flex-shrink-0"
                      onClick={(e) => e.preventDefault()}
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48 rounded-lg shadow-lg border-[#E5E7EB]">
                    <DropdownMenuItem asChild>
                      <Link to={`/b2b/cards/${theme.id}`}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleDuplicate(theme)}>
                      <Copy className="w-4 h-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to={`/b2b/cards/${theme.id}?assign=1`}>
                        <UserPlus className="w-4 h-4 mr-2" />
                        Assign
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      variant="destructive"
                      onClick={() => handleDelete(theme.id)}
                      className="text-[#DC2626] focus:text-[#DC2626]"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F3F4F6]">
                <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {theme.assignedGroupsCount} group{theme.assignedGroupsCount !== 1 ? "s" : ""}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {theme.lastUpdated}
                  </span>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    theme.status === "Active"
                      ? "bg-[#ECFDF5] text-[#059669] border-0 text-[10px] font-medium"
                      : "bg-[#F3F4F6] text-[#6B7280] border-0 text-[10px] font-medium"
                  }
                >
                  {theme.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] py-16 text-center">
          <Palette className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
          <p className="text-sm font-medium text-[#6B7280]">No themes match your filters</p>
          <p className="text-xs text-[#9CA3AF] mt-1">Try adjusting search or filter criteria</p>
        </div>
      )}
    </div>
  );
}

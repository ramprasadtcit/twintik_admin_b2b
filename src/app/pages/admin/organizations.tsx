import { Link } from "react-router";
import { Plus, Search, Building2, Users, Bot } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";

const organizations = [
  {
    id: "1",
    name: "Acme Corp",
    domain: "acme.com",
    plan: "Enterprise",
    members: 48,
    agents: 12,
    status: "Active",
    created: "Mar 1, 2026",
  },
  {
    id: "2",
    name: "TechStart Inc",
    domain: "techstart.io",
    plan: "Growth",
    members: 15,
    agents: 5,
    status: "Active",
    created: "Feb 15, 2026",
  },
  {
    id: "3",
    name: "DesignCo",
    domain: "designco.com",
    plan: "Growth",
    members: 23,
    agents: 8,
    status: "Active",
    created: "Feb 8, 2026",
  },
  {
    id: "4",
    name: "StartupXYZ",
    domain: "startupxyz.com",
    plan: "Starter",
    members: 5,
    agents: 2,
    status: "Trial",
    created: "Mar 5, 2026",
  },
];

export function AdminOrganizations() {
  const getPlanColor = (plan: string) => {
    switch (plan) {
      case "Enterprise": return "bg-[#7F56D9] text-white";
      case "Growth": return "bg-[#1A56DB] text-white";
      case "Starter": return "bg-[#2E90FA] text-white";
      default: return "bg-[#667085] text-white";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-[#12B76A] text-white";
      case "Trial": return "bg-[#F79009] text-white";
      case "Suspended": return "bg-[#F04438] text-white";
      default: return "bg-[#667085] text-white";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">Organizations</h1>
          <p className="text-sm text-[#667085] mt-1">Manage all B2B organizations on the platform</p>
        </div>
        <Link to="/admin/organizations/onboard">
          <Button className="bg-[#7F56D9] hover:bg-[#6941C6]">
            <Plus className="w-4 h-4 mr-2" />
            Onboard Organization
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="shadow-sm border-l-4 border-l-[#7F56D9]">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
                  Total Orgs
                </p>
                <p className="text-2xl font-bold text-[#101828]">58</p>
              </div>
              <Building2 className="w-8 h-8 text-[#7F56D9]" />
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
              Enterprise
            </p>
            <p className="text-2xl font-bold text-[#101828]">12</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
              Growth
            </p>
            <p className="text-2xl font-bold text-[#101828]">28</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
              Starter
            </p>
            <p className="text-2xl font-bold text-[#101828]">18</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="shadow-sm">
        <CardHeader className="border-b border-[#D0D5DD]">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
              <Input 
                placeholder="Search organizations..." 
                className="pl-9 bg-white border-[#D0D5DD]"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-[#F9FAFB] hover:bg-[#F9FAFB]">
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Organization
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Domain
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Plan
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Members
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Agents
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Status
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Created
                </TableHead>
                <TableHead className="text-xs font-medium text-[#667085] uppercase tracking-wide">
                  Actions
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {organizations.map((org) => (
                <TableRow key={org.id} className="hover:bg-[#F9FAFB]">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-[#1A56DB] text-white text-xs">
                          {org.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm text-[#101828]">{org.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-[#667085]">{org.domain}</TableCell>
                  <TableCell>
                    <Badge className={`${getPlanColor(org.plan)} text-xs`}>
                      {org.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-[#667085]">
                      <Users className="w-4 h-4" />
                      {org.members}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm text-[#667085]">
                      <Bot className="w-4 h-4" />
                      {org.agents}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(org.status)} text-xs`}>
                      {org.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-[#667085]">{org.created}</TableCell>
                  <TableCell>
                    <Link to={`/admin/organizations/${org.id}`}>
                      <Button variant="ghost" size="sm" className="text-[#1A56DB] hover:text-[#1A56DB]">
                        Manage
                      </Button>
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

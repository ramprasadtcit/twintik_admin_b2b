import { Users, Search, Filter, UserPlus } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";

const b2cUsers = [
  { id: "1", name: "John Smith", email: "john.smith@gmail.com", status: "active", signupDate: "Mar 5, 2026", agents: 3 },
  { id: "2", name: "Sarah Johnson", email: "sarah.j@yahoo.com", status: "active", signupDate: "Mar 4, 2026", agents: 2 },
  { id: "3", name: "Michael Chen", email: "m.chen@outlook.com", status: "active", signupDate: "Mar 3, 2026", agents: 5 },
  { id: "4", name: "Emily Davis", email: "emily.davis@gmail.com", status: "inactive", signupDate: "Mar 2, 2026", agents: 1 },
  { id: "5", name: "David Wilson", email: "d.wilson@proton.me", status: "active", signupDate: "Mar 1, 2026", agents: 4 },
  { id: "6", name: "Lisa Anderson", email: "lisa.a@gmail.com", status: "active", signupDate: "Feb 28, 2026", agents: 2 },
  { id: "7", name: "James Brown", email: "james.brown@icloud.com", status: "suspended", signupDate: "Feb 27, 2026", agents: 0 },
  { id: "8", name: "Maria Garcia", email: "maria.g@gmail.com", status: "active", signupDate: "Feb 26, 2026", agents: 3 },
];

export function AdminUsers() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">B2C Users</h1>
          <p className="text-sm text-[#667085] mt-1">Manage individual users across the platform</p>
        </div>
        <Button className="bg-[#7F56D9] hover:bg-[#6941C6]">
          <UserPlus className="w-4 h-4 mr-2" />
          Add User
        </Button>
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
              <Input 
                placeholder="Search users by name or email..." 
                className="pl-9"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>All B2C Users ({b2cUsers.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#D0D5DD]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">User</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Email</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Signup Date</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Agents</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {b2cUsers.map((user) => (
                  <tr key={user.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#7F56D9]/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-[#7F56D9]">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-[#101828]">{user.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{user.email}</td>
                    <td className="py-3 px-4">
                      <Badge 
                        variant={user.status === "active" ? "default" : user.status === "inactive" ? "secondary" : "destructive"}
                        className={user.status === "active" ? "bg-[#12B76A] hover:bg-[#12B76A]" : ""}
                      >
                        {user.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{user.signupDate}</td>
                    <td className="py-3 px-4 text-sm text-[#101828]">{user.agents}</td>
                    <td className="py-3 px-4 text-right">
                      <Link to={`/admin/users/${user.id}`}>
                        <Button variant="ghost" size="sm" className="text-[#7F56D9] hover:text-[#6941C6]">
                          View Details
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
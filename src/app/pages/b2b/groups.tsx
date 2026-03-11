import { useState } from "react";
import { Plus, Users, Bot, Folder } from "lucide-react";
import { Link } from "react-router";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";

const groups = [
  { 
    id: "1", 
    name: "Sales Team", 
    color: "#1A56DB",
    members: 12, 
    agents: 3, 
    description: "Customer-facing sales representatives",
  },
  { 
    id: "2", 
    name: "Support Team", 
    color: "#12B76A",
    members: 18, 
    agents: 5, 
    description: "Customer support and success",
  },
  { 
    id: "3", 
    name: "Marketing Team", 
    color: "#F79009",
    members: 8, 
    agents: 2, 
    description: "Marketing and brand management",
  },
  { 
    id: "4", 
    name: "Product Team", 
    color: "#7F56D9",
    members: 10, 
    agents: 1, 
    description: "Product development and design",
  },
];

export function B2BGroups() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: "",
    description: "",
    color: "#1A56DB",
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">Groups</h1>
          <p className="text-sm text-[#667085] mt-1">Organize your team into groups and assign agents</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Group
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Group</DialogTitle>
              <DialogDescription>
                Organize your team by creating a new group
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="groupName">Group Name</Label>
                <Input
                  id="groupName"
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
                  placeholder="Engineering Team"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
                  placeholder="Brief description of the group"
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="color">Group Color</Label>
                <div className="flex items-center gap-4">
                  <input
                    type="color"
                    id="color"
                    value={newGroup.color}
                    onChange={(e) => setNewGroup({ ...newGroup, color: e.target.value })}
                    className="h-10 w-20 rounded border border-[#D0D5DD] cursor-pointer"
                  />
                  <Input
                    value={newGroup.color}
                    onChange={(e) => setNewGroup({ ...newGroup, color: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                setIsDialogOpen(false);
                setNewGroup({ name: "", description: "", color: "#1A56DB" });
              }}>
                Create Group
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#1A56DB]/10">
                <Folder className="w-6 h-6 text-[#1A56DB]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
                  Total Groups
                </p>
                <p className="text-2xl font-bold text-[#101828]">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#12B76A]/10">
                <Users className="w-6 h-6 text-[#12B76A]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
                  Members in Groups
                </p>
                <p className="text-2xl font-bold text-[#101828]">48</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#7F56D9]/10">
                <Bot className="w-6 h-6 text-[#7F56D9]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-1">
                  Agents Assigned
                </p>
                <p className="text-2xl font-bold text-[#101828]">11</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Groups Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Card key={group.id} className="shadow-sm hover:shadow-md transition-shadow cursor-pointer" style={{ borderLeft: `4px solid ${group.color}` }}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <Link to={`/b2b/groups/${group.id}`} className="flex items-center gap-3 flex-1">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${group.color}20` }}>
                    <Folder className="w-5 h-5" style={{ color: group.color }} />
                  </div>
                  <div>
                    <CardTitle className="text-lg hover:underline">{group.name}</CardTitle>
                  </div>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-[#667085]">{group.description}</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#667085]" />
                  <span className="text-sm text-[#667085]">{group.members} members</span>
                </div>
                <div className="flex items-center gap-2">
                  <Bot className="w-4 h-4 text-[#667085]" />
                  <span className="text-sm text-[#667085]">{group.agents} agents</span>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Link to={`/b2b/groups/${group.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    View Details
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
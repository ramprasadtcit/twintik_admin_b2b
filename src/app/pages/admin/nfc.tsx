import { CreditCard, Search, Package } from "lucide-react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { toast } from "sonner";

const nfcRequests = [
  { id: "NFC-001", org: "Acme Corp", requestedBy: "John Doe", quantity: 50, status: "delivered", date: "Mar 8, 2026", trackingId: "USPS-1234567890" },
  { id: "NFC-002", org: "TechStart", requestedBy: "Sarah Lee", quantity: 100, status: "shipped", date: "Mar 7, 2026", trackingId: "USPS-0987654321" },
  { id: "NFC-003", org: "DesignCo", requestedBy: "Mike Chen", quantity: 25, status: "configured", date: "Mar 6, 2026", trackingId: "-" },
  { id: "NFC-004", org: "Global Inc", requestedBy: "Emily Davis", quantity: 200, status: "pending", date: "Mar 5, 2026", trackingId: "-" },
  { id: "NFC-005", org: "StartupXYZ", requestedBy: "David Wilson", quantity: 75, status: "failed", date: "Mar 4, 2026", trackingId: "-" },
  { id: "NFC-006", org: "MediaCorp", requestedBy: "Lisa Anderson", quantity: 150, status: "shipped", date: "Mar 3, 2026", trackingId: "USPS-1122334455" },
  { id: "NFC-007", org: "HealthTech", requestedBy: "James Brown", quantity: 30, status: "delivered", date: "Mar 2, 2026", trackingId: "USPS-5544332211" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "delivered": return "bg-[#12B76A] hover:bg-[#12B76A]";
    case "shipped": return "bg-[#F79009] hover:bg-[#F79009]";
    case "configured": return "bg-[#2E90FA] hover:bg-[#2E90FA]";
    case "pending": return "bg-[#667085] hover:bg-[#667085]";
    case "failed": return "bg-[#F04438] hover:bg-[#F04438]";
    default: return "";
  }
};

export function AdminNFC() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[28px] font-bold text-[#101828]">NFC Card Requests</h1>
          <p className="text-sm text-[#667085] mt-1">Track and manage NFC card production and delivery</p>
        </div>
        <Button className="bg-[#7F56D9] hover:bg-[#6941C6]" onClick={() => toast.success("Exporting NFC report")}>
          <Package className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Pending", count: 1, color: "bg-[#667085]" },
          { label: "Configured", count: 1, color: "bg-[#2E90FA]" },
          { label: "Shipped", count: 2, color: "bg-[#F79009]" },
          { label: "Delivered", count: 2, color: "bg-[#12B76A]" },
          { label: "Failed", count: 1, color: "bg-[#F04438]" },
        ].map((stat) => (
          <Card key={stat.label} className="shadow-sm">
            <CardContent className="p-4 text-center">
              <div className={`${stat.color} h-1 rounded-full mb-3`} />
              <p className="text-2xl font-bold text-[#101828]">{stat.count}</p>
              <p className="text-xs text-[#667085] uppercase tracking-wide mt-1">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="p-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#667085]" />
              <Input 
                placeholder="Search by request ID, organization, or tracking..." 
                className="pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Requests Table */}
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>All NFC Requests ({nfcRequests.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#D0D5DD]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Request ID</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Organization</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Requested By</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Quantity</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Status</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Date</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Tracking</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-[#667085] uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {nfcRequests.map((request) => (
                  <tr key={request.id} className="border-b border-[#F2F4F7] hover:bg-[#F9FAFB] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#7F56D9]" />
                        <span className="text-sm font-medium text-[#101828]">{request.id}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#101828]">{request.org}</td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{request.requestedBy}</td>
                    <td className="py-3 px-4 text-sm text-[#101828]">{request.quantity}</td>
                    <td className="py-3 px-4">
                      <Badge className={getStatusColor(request.status)}>
                        {request.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-sm text-[#667085]">{request.date}</td>
                    <td className="py-3 px-4 text-sm text-[#667085] font-mono">{request.trackingId}</td>
                    <td className="py-3 px-4 text-right">
                      <Link to={`/admin/nfc/${request.id}`}>
                        <Button variant="ghost" size="sm" className="text-[#7F56D9] hover:text-[#6941C6]">
                          Manage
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
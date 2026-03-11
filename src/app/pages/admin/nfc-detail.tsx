import { useState } from "react";
import { useParams, Link } from "react-router";
import { 
  ArrowLeft, CreditCard, Package, MapPin, Clock, CheckCircle2, 
  XCircle, Truck, Mail, Edit
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/textarea";
import { toast } from "sonner";

const mockRequest = {
  id: "NFC-2025-00847",
  requester: { name: "Sarah Chen", email: "sarah@nexgen.com", phone: "+1 234-567-8900" },
  organization: "NexGen Solutions",
  priority: "Medium",
  assignedAdmin: "Super Admin",
  requestedDate: "Mar 5, 2026",
  lastUpdated: "Mar 8, 2026",
  status: "Configured",
  cardUrl: "https://twin.tik/sarah-chen",
  address: {
    street: "123 Business Park Drive",
    city: "San Francisco",
    state: "CA",
    zip: "94105",
    country: "USA"
  },
  tracking: "USPS-1234567890",
  chipType: "NTAG215",
  quantity: 50
};

const timeline = [
  { id: "1", timestamp: "Mar 8, 2026 2:30 PM", actor: "System", event: "Status changed to Configured", type: "status", color: "blue" },
  { id: "2", timestamp: "Mar 8, 2026 2:25 PM", actor: "Admin", event: "Chip programmed with NTAG215, URL verified", type: "note", color: "yellow" },
  { id: "3", timestamp: "Mar 5, 2026 10:15 AM", actor: "Sarah Chen", event: "Request created", type: "created", color: "gray" },
];

const steps = [
  { label: "Pending", completed: true, current: false },
  { label: "Configured", completed: true, current: true },
  { label: "Shipped", completed: false, current: false },
  { label: "Delivered", completed: false, current: false },
];

export function AdminNFCDetail() {
  const { id } = useParams();
  const [trackingNumber, setTrackingNumber] = useState(mockRequest.tracking);

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link to="/admin/nfc" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828]">
        <ArrowLeft className="w-4 h-4" />
        Back to NFC Requests
      </Link>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#101828] mb-1">{mockRequest.id}</h1>
          <p className="text-sm text-[#667085]">
            Request created {mockRequest.requestedDate} • In Configured stage for 3 days
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left Column (2/3) */}
        <div className="col-span-2 space-y-6">
          {/* Status Progress */}
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-8">
                {steps.map((step, index) => (
                  <div key={step.label} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center mb-2
                        ${step.completed 
                          ? 'bg-[#12B76A] text-white' 
                          : step.current 
                          ? 'bg-[#1A56DB] text-white' 
                          : 'bg-[#F2F4F7] text-[#667085]'
                        }
                      `}>
                        {step.completed && !step.current ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <span className="text-sm font-medium">{index + 1}</span>
                        )}
                      </div>
                      <span className={`text-xs ${step.current ? 'font-semibold text-[#101828]' : 'text-[#667085]'}`}>
                        {step.label}
                      </span>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`h-0.5 flex-1 -mt-8 ${step.completed ? 'bg-[#12B76A]' : 'bg-[#F2F4F7]'}`} />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Request Info */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Request Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Request ID</label>
                  <p className="text-sm font-mono font-medium text-[#101828] mt-1">{mockRequest.id}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Priority</label>
                  <Badge className="bg-[#F79009] hover:bg-[#F79009] mt-1">{mockRequest.priority}</Badge>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Requester</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockRequest.requester.name}</p>
                  <p className="text-xs text-[#667085]">{mockRequest.requester.email}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Organization</label>
                  <Link to="/admin/organizations/1" className="text-sm font-medium text-[#1A56DB] hover:underline mt-1 block">
                    {mockRequest.organization}
                  </Link>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Quantity</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockRequest.quantity} cards</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Assigned Admin</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockRequest.assignedAdmin}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Requested Date</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockRequest.requestedDate}</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Last Updated</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">{mockRequest.lastUpdated}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Card Preview */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Linked Digital Card</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 p-4 bg-[#F9FAFB] rounded-lg mb-4">
                <div className="w-[300px] h-[180px] border-4 border-[#101828] rounded-[20px] bg-white flex items-center justify-center">
                  <CreditCard className="w-12 h-12 text-[#667085]" />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Card URL</label>
                  <p className="text-sm font-medium text-[#1A56DB] mt-1 break-all">{mockRequest.cardUrl}</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => toast("Opening full card preview")}>
                    View Full Card
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Info */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Shipping Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide mb-2 block">Shipping Address</label>
                <div className="p-3 bg-[#F9FAFB] rounded-lg text-sm text-[#101828]">
                  <p>{mockRequest.address.street}</p>
                  <p>{mockRequest.address.city}, {mockRequest.address.state} {mockRequest.address.zip}</p>
                  <p>{mockRequest.address.country}</p>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide mb-2 block">Tracking Number</label>
                <div className="flex gap-2">
                  <Input 
                    value={trackingNumber} 
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    className="font-mono"
                  />
                  <Button variant="outline" onClick={() => toast("Opening tracking page")}>
                    <Truck className="w-4 h-4 mr-2" />
                    Track
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-xs text-[#667085] uppercase tracking-wide mb-2 block">Shipping Notes</label>
                <Textarea 
                  placeholder="Add notes about shipping..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Configuration */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>NFC Configuration</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Chip Type</label>
                  <Badge variant="outline" className="mt-1">{mockRequest.chipType}</Badge>
                  <p className="text-xs text-[#667085] mt-1">Storage: 540 bytes</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Encoded URL</label>
                  <p className="text-sm font-medium text-[#1A56DB] mt-1 break-all">{mockRequest.cardUrl}</p>
                  <Button variant="ghost" size="sm" className="mt-1 text-[#1A56DB] p-0 h-auto" onClick={() => toast.success("URL is valid and reachable")}>
                    Test URL →
                  </Button>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Configuration Date</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">Mar 8, 2026</p>
                </div>
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide">Configured By</label>
                  <p className="text-sm font-medium text-[#101828] mt-1">Super Admin</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Bar */}
          <Card className="shadow-sm bg-[#F9FAFB]">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Button className="flex-1 bg-[#1A56DB] hover:bg-[#1546B8]" onClick={() => toast.success("NFC request marked as shipped")}>
                  <Truck className="w-4 h-4 mr-2" />
                  Mark as Shipped
                </Button>
                <Button variant="outline" className="flex-1 text-[#F04438] border-[#F04438]" onClick={() => toast.error("NFC request flagged as failed")}>
                  <XCircle className="w-4 h-4 mr-2" />
                  Flag as Failed
                </Button>
                <Button variant="ghost" onClick={() => toast.success("Status update email sent to requester")}>
                  <Mail className="w-4 h-4 mr-2" />
                  Send Update
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column (1/3) - Timeline */}
        <div className="col-span-1">
          <Card className="shadow-sm sticky top-6">
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-[#667085] uppercase tracking-wide mb-2 block">Add Note</label>
                  <div className="flex gap-2">
                    <Textarea placeholder="Add a note..." rows={2} className="flex-1" />
                  </div>
                  <Button size="sm" className="mt-2 w-full" onClick={() => toast.success("Note added to timeline")}>Add Note</Button>
                </div>

                <div className="border-t border-[#D0D5DD] pt-4">
                  <div className="space-y-4">
                    {timeline.map((event, index) => (
                      <div key={event.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className={`
                            w-2 h-2 rounded-full
                            ${event.color === 'blue' && 'bg-[#2E90FA]'}
                            ${event.color === 'yellow' && 'bg-[#F79009]'}
                            ${event.color === 'gray' && 'bg-[#667085]'}
                            ${event.color === 'green' && 'bg-[#12B76A]'}
                            ${event.color === 'red' && 'bg-[#F04438]'}
                          `} />
                          {index < timeline.length - 1 && (
                            <div className="w-px h-full bg-[#D0D5DD] flex-1 mt-1" />
                          )}
                        </div>
                        <div className="flex-1 pb-4">
                          <p className="text-sm font-medium text-[#101828] mb-1">{event.event}</p>
                          <p className="text-xs text-[#667085]">{event.actor}</p>
                          <p className="text-xs text-[#667085] mt-1">{event.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

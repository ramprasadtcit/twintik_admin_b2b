import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Check, Building2, Crown, Palette, UserPlus } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Card, CardContent } from "../../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { toast } from "sonner";

const steps = [
  { number: 1, label: "Organization Details", icon: Building2 },
  { number: 2, label: "Plan & Quotas", icon: Crown },
  { number: 3, label: "Admin Setup", icon: UserPlus },
  { number: 4, label: "Branding", icon: Palette },
  { number: 5, label: "Review", icon: Check },
];

export function OnboardOrganization() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    orgName: "",
    domain: "",
    industry: "",
    description: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    // Step 2
    plan: "Growth",
    seatLimit: "50",
    agentLimit: "10",
    storageLimit: "100",
    nfcCards: "50",
    // Step 3
    adminName: "",
    adminEmail: "",
    sendInvite: true,
    // Step 4
    brandColor: "#1A56DB",
  });

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit
      toast.success("Organization activated successfully!");
      setTimeout(() => navigate("/admin/organizations"), 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => navigate("/admin/organizations")}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Organizations
        </Button>
        <h1 className="text-[28px] font-bold text-[#101828]">Onboard New Organization</h1>
        <p className="text-sm text-[#667085] mt-1">Follow the steps to onboard a new B2B customer</p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between px-8">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors
                  ${currentStep > step.number
                    ? 'bg-[#12B76A] border-[#12B76A] text-white'
                    : currentStep === step.number
                    ? 'bg-[#1A56DB] border-[#1A56DB] text-white'
                    : 'bg-white border-[#D0D5DD] text-[#667085]'
                  }
                `}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="font-medium">{step.number}</span>
                )}
              </div>
              <span className={`text-xs mt-2 font-medium ${
                currentStep === step.number ? 'text-[#101828]' : 'text-[#667085]'
              }`}>
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-24 h-0.5 mx-2 mb-6 ${
                currentStep > step.number ? 'bg-[#12B76A]' : 'bg-[#D0D5DD]'
              }`} />
            )}
          </div>
        ))}
      </div>

      {/* Form Content */}
      <Card className="shadow-sm">
        <CardContent className="p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#101828] mb-4">Organization Details</h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="orgName">Organization Name *</Label>
                  <Input
                    id="orgName"
                    value={formData.orgName}
                    onChange={(e) => updateFormData("orgName", e.target.value)}
                    placeholder="Acme Corporation"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domain">Domain *</Label>
                  <Input
                    id="domain"
                    value={formData.domain}
                    onChange={(e) => updateFormData("domain", e.target.value)}
                    placeholder="acme.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Select value={formData.industry} onValueChange={(val) => updateFormData("industry", val)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="retail">Retail</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => updateFormData("description", e.target.value)}
                  placeholder="Brief description of the organization"
                  rows={3}
                />
              </div>
              <div className="border-t border-[#D0D5DD] pt-6 mt-6">
                <h3 className="text-sm font-semibold text-[#101828] mb-4">Primary Contact</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="contactName">Contact Name *</Label>
                    <Input
                      id="contactName"
                      value={formData.contactName}
                      onChange={(e) => updateFormData("contactName", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={formData.contactEmail}
                      onChange={(e) => updateFormData("contactEmail", e.target.value)}
                      placeholder="john@acme.com"
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="contactPhone">Contact Phone</Label>
                    <Input
                      id="contactPhone"
                      type="tel"
                      value={formData.contactPhone}
                      onChange={(e) => updateFormData("contactPhone", e.target.value)}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#101828] mb-4">Plan & Quotas</h2>
              <div className="space-y-2">
                <Label htmlFor="plan">Select Plan *</Label>
                <Select value={formData.plan} onValueChange={(val) => updateFormData("plan", val)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Starter">Starter</SelectItem>
                    <SelectItem value="Growth">Growth</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                    <SelectItem value="Custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="seatLimit">Seat Limit</Label>
                  <Input
                    id="seatLimit"
                    type="number"
                    value={formData.seatLimit}
                    onChange={(e) => updateFormData("seatLimit", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="agentLimit">Agent Limit</Label>
                  <Input
                    id="agentLimit"
                    type="number"
                    value={formData.agentLimit}
                    onChange={(e) => updateFormData("agentLimit", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storageLimit">Storage Limit (GB)</Label>
                  <Input
                    id="storageLimit"
                    type="number"
                    value={formData.storageLimit}
                    onChange={(e) => updateFormData("storageLimit", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nfcCards">NFC Card Allocation</Label>
                  <Input
                    id="nfcCards"
                    type="number"
                    value={formData.nfcCards}
                    onChange={(e) => updateFormData("nfcCards", e.target.value)}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#101828] mb-4">Account Admin Setup</h2>
              <p className="text-sm text-[#667085]">Create the organization's first Account Admin user</p>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="adminName">Admin Name *</Label>
                  <Input
                    id="adminName"
                    value={formData.adminName}
                    onChange={(e) => updateFormData("adminName", e.target.value)}
                    placeholder="Jane Smith"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="adminEmail">Admin Email *</Label>
                  <Input
                    id="adminEmail"
                    type="email"
                    value={formData.adminEmail}
                    onChange={(e) => updateFormData("adminEmail", e.target.value)}
                    placeholder="jane@acme.com"
                  />
                </div>
              </div>
              <div className="flex items-center gap-2 p-4 bg-[#F9FAFB] rounded-lg">
                <input
                  type="checkbox"
                  id="sendInvite"
                  checked={formData.sendInvite}
                  onChange={(e) => updateFormData("sendInvite", e.target.checked)}
                  className="rounded border-[#D0D5DD]"
                />
                <Label htmlFor="sendInvite" className="cursor-pointer">
                  Send invite link via email (recommended)
                </Label>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#101828] mb-4">Branding Defaults</h2>
              <p className="text-sm text-[#667085]">These will become the organization's default card template base</p>
              <div className="space-y-2">
                <Label htmlFor="brandColor">Primary Brand Color</Label>
                <div className="flex items-center gap-4">
                  <input
                    type="color"
                    id="brandColor"
                    value={formData.brandColor}
                    onChange={(e) => updateFormData("brandColor", e.target.value)}
                    className="h-10 w-20 rounded border border-[#D0D5DD] cursor-pointer"
                  />
                  <Input
                    value={formData.brandColor}
                    onChange={(e) => updateFormData("brandColor", e.target.value)}
                    className="flex-1"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Logo Upload</Label>
                <div className="border-2 border-dashed border-[#D0D5DD] rounded-lg p-8 text-center hover:border-[#1A56DB] transition-colors cursor-pointer">
                  <p className="text-sm text-[#667085]">Click to upload or drag and drop</p>
                  <p className="text-xs text-[#667085] mt-1">SVG, PNG, JPG (max. 2MB)</p>
                </div>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-[#101828] mb-4">Review & Activate</h2>
              <div className="space-y-4">
                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#101828] mb-3">Organization Details</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-[#667085]">Name:</span> <span className="text-[#101828] font-medium">{formData.orgName}</span></div>
                    <div><span className="text-[#667085]">Domain:</span> <span className="text-[#101828] font-medium">{formData.domain}</span></div>
                    <div><span className="text-[#667085]">Industry:</span> <span className="text-[#101828] font-medium">{formData.industry}</span></div>
                    <div><span className="text-[#667085]">Contact:</span> <span className="text-[#101828] font-medium">{formData.contactEmail}</span></div>
                  </div>
                </div>
                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#101828] mb-3">Plan & Quotas</h3>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div><span className="text-[#667085]">Plan:</span> <span className="text-[#101828] font-medium">{formData.plan}</span></div>
                    <div><span className="text-[#667085]">Seats:</span> <span className="text-[#101828] font-medium">{formData.seatLimit}</span></div>
                    <div><span className="text-[#667085]">Agents:</span> <span className="text-[#101828] font-medium">{formData.agentLimit}</span></div>
                    <div><span className="text-[#667085]">Storage:</span> <span className="text-[#101828] font-medium">{formData.storageLimit} GB</span></div>
                  </div>
                </div>
                <div className="p-4 bg-[#F9FAFB] rounded-lg">
                  <h3 className="text-sm font-semibold text-[#101828] mb-3">Account Admin</h3>
                  <div className="text-sm">
                    <span className="text-[#667085]">Admin:</span> <span className="text-[#101828] font-medium">{formData.adminName} ({formData.adminEmail})</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 1}
        >
          Back
        </Button>
        <div className="text-sm text-[#667085]">
          Step {currentStep} of {steps.length}
        </div>
        <Button
          onClick={handleNext}
          className="bg-[#1A56DB] hover:bg-[#1545B8]"
        >
          {currentStep === 5 ? "Activate Organization" : "Next"}
        </Button>
      </div>
    </div>
  );
}

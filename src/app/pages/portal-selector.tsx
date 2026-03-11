import { Link } from "react-router";
import { Building2, Users, Shield } from "lucide-react";
import { Card, CardContent } from "../components/ui/card";

export function PortalSelector() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl">
        {/* Logo and Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl mb-4">
            <span className="text-3xl font-bold bg-gradient-to-br from-[#1A56DB] to-[#7F56D9] bg-clip-text text-transparent">
              T
            </span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Welcome to TwinTik</h1>
          <p className="text-white/80 text-lg">Your AI-Powered Digital Identity Platform</p>
        </div>

        {/* Portal Options */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Admin Portal */}
          <Link to="/admin/login">
            <Card className="group cursor-pointer border-2 border-transparent hover:border-white/50 hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-lg hover:bg-white/15">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#7F56D9] rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Admin Portal</h2>
                <p className="text-white/70 mb-4">
                  Platform management, organization onboarding, and governance
                </p>
                <div className="text-sm text-white/60">For Super Admins</div>
              </CardContent>
            </Card>
          </Link>

          {/* B2B Portal */}
          <Link to="/b2b/login">
            <Card className="group cursor-pointer border-2 border-transparent hover:border-white/50 hover:shadow-2xl transition-all duration-300 bg-white/10 backdrop-blur-lg hover:bg-white/15">
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1A56DB] rounded-xl mb-4 group-hover:scale-110 transition-transform">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">B2B Portal</h2>
                <p className="text-white/70 mb-4">
                  Team management, agents, groups, and digital cards
                </p>
                <div className="text-sm text-white/60">For Organizations</div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* B2C App Notice */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-lg rounded-lg px-4 py-2 text-white/80">
            <Users className="w-4 h-4" />
            <span className="text-sm">B2C Mobile & Web apps available separately</span>
          </div>
        </div>
      </div>
    </div>
  );
}

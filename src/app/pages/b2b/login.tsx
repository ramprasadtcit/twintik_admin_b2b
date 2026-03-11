import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Building2, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";

export function B2BLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/b2b");
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-[#667085] hover:text-[#101828] mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to portal selection
        </Link>

        {/* Login Card */}
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#1A56DB] rounded-xl mb-4 mx-auto">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-2xl">Sign in to TwinTik</CardTitle>
            <CardDescription>Access your organization workspace</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-10"
                />
              </div>
              <Button type="submit" className="w-full h-10">
                Sign In
              </Button>
              <Button type="button" variant="outline" className="w-full h-10">
                Sign in with SSO
              </Button>
            </form>
            
            <div className="mt-6 p-3 bg-[#F9FAFB] rounded-lg text-xs text-[#667085]">
              <p className="font-medium mb-1">Demo credentials:</p>
              <p>Email: admin@acme.com</p>
              <p>Password: acme123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

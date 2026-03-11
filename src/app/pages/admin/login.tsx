import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { Shield, ArrowLeft } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../components/ui/card";

export function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in production, this would validate credentials
    navigate("/admin");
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
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#7F56D9] rounded-xl mb-4 mx-auto">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <CardTitle className="text-2xl">TwinTik Admin Console</CardTitle>
            <CardDescription>Sign in to manage the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@twintik.com"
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
              <Button type="submit" className="w-full bg-[#7F56D9] hover:bg-[#6941C6] h-10">
                Sign In
              </Button>
            </form>
            
            <div className="mt-6 p-3 bg-[#F9FAFB] rounded-lg text-xs text-[#667085]">
              <p className="font-medium mb-1">Demo credentials:</p>
              <p>Email: admin@twintik.com</p>
              <p>Password: admin123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

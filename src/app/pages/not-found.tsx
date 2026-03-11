import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";

export function NotFound() {
  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="text-6xl font-bold text-[#1A56DB] mb-4">404</div>
        
        <h1 className="text-2xl font-bold text-[#101828] mb-2">
          Page Not Found
        </h1>
        
        <p className="text-sm text-[#667085] mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="flex gap-3">
          <Link to="/" className="flex-1">
            <Button className="w-full bg-[#1A56DB] hover:bg-[#1546B8]">
              <Home className="w-4 h-4 mr-2" />
              Go Home
            </Button>
          </Link>
          
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => window.history.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}

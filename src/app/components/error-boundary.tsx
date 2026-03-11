import { useRouteError, Link } from "react-router";
import { AlertCircle, Home } from "lucide-react";
import { Button } from "./ui/button";

export function ErrorBoundary() {
  const error = useRouteError() as any;

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <div className="w-16 h-16 bg-[#FEF3F2] rounded-full flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-[#F04438]" />
        </div>
        
        <h1 className="text-2xl font-bold text-[#101828] mb-2">
          {error?.status === 404 ? "Page Not Found" : "Something went wrong"}
        </h1>
        
        <p className="text-sm text-[#667085] mb-6">
          {error?.status === 404
            ? "The page you're looking for doesn't exist."
            : error?.statusText || error?.message || "An unexpected error occurred."}
        </p>
        
        <div className="space-y-3">
          <Link to="/">
            <Button className="w-full bg-[#1A56DB] hover:bg-[#1546B8]">
              <Home className="w-4 h-4 mr-2" />
              Go to Home
            </Button>
          </Link>
          
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => window.history.back()}
          >
            Go Back
          </Button>
        </div>
        
        {error?.data && (
          <details className="mt-6 text-left">
            <summary className="text-xs text-[#667085] cursor-pointer hover:text-[#101828]">
              Error Details
            </summary>
            <pre className="mt-2 text-xs bg-[#F9FAFB] p-3 rounded overflow-auto text-[#667085]">
              {error.data}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}

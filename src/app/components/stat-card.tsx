import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "./ui/card";

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: LucideIcon;
  accentColor?: "purple" | "blue";
}

export function StatCard({ label, value, trend, icon: Icon, accentColor }: StatCardProps) {
  const accentClass = accentColor === "purple" ? "border-l-[#7F56D9]" : "border-l-[#1A56DB]";
  
  return (
    <Card className={`shadow-sm border-l-4 ${accentClass}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-medium text-[#667085] uppercase tracking-wide mb-2">
              {label}
            </p>
            <p className="text-[28px] font-bold text-[#101828] leading-none mb-2">
              {value}
            </p>
            {trend && (
              <div className={`flex items-center gap-1 text-xs ${
                trend.isPositive ? 'text-[#12B76A]' : 'text-[#F04438]'
              }`}>
                {trend.isPositive ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                <span>{Math.abs(trend.value)}%</span>
              </div>
            )}
          </div>
          {Icon && (
            <div className={`p-3 rounded-lg ${
              accentColor === "purple" ? 'bg-[#7F56D9]/10' : 'bg-[#1A56DB]/10'
            }`}>
              <Icon className={`w-5 h-5 ${
                accentColor === "purple" ? 'text-[#7F56D9]' : 'text-[#1A56DB]'
              }`} />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

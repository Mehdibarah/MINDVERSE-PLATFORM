import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const colorConfig = {
  purple: {
    bg: "from-purple-500/20 to-purple-600/20",
    icon: "text-purple-400",
    glow: "shadow-purple-500/20"
  },
  cyan: {
    bg: "from-cyan-500/20 to-cyan-600/20",
    icon: "text-cyan-400",
    glow: "shadow-cyan-500/20"
  },
  green: {
    bg: "from-green-500/20 to-green-600/20",
    icon: "text-green-400",
    glow: "shadow-green-500/20"
  },
  pink: {
    bg: "from-pink-500/20 to-pink-600/20",
    icon: "text-pink-400",
    glow: "shadow-pink-500/20"
  }
};

export default function StatsCard({ title, value, total, icon: Icon, color = "purple", trend }) {
  const colors = colorConfig[color];
  
  return (
    <Card className="relative overflow-hidden glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.bg} opacity-50`} />
      
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-xl bg-gradient-to-br ${colors.bg} ${colors.glow} shadow-lg`}>
            <Icon className={`w-6 h-6 ${colors.icon}`} />
          </div>
          {trend && (
            <div className="flex items-center gap-1 text-green-400 text-sm font-medium">
              <TrendingUp className="w-4 h-4" />
              {trend}
            </div>
          )}
        </div>
        
        <div className="space-y-1">
          <p className="text-sm text-gray-400 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-100">
            {value}
            {total && <span className="text-lg text-gray-500 ml-1">/ {total}</span>}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
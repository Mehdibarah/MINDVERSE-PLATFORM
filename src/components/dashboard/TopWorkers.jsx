import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Star } from "lucide-react";

export default function TopWorkers({ workers }) {
  const topWorkers = workers
    .filter(w => w.is_active)
    .sort((a, b) => (b.total_earnings || 0) - (a.total_earnings || 0))
    .slice(0, 5);

  const getRankIcon = (index) => {
    if (index === 0) return <Trophy className="w-5 h-5 text-yellow-400" />;
    if (index === 1) return <Medal className="w-5 h-5 text-gray-300" />;
    if (index === 2) return <Medal className="w-5 h-5 text-orange-400" />;
    return <Award className="w-4 h-4 text-purple-400" />;
  };

  return (
    <Card className="glass-effect border-purple-900/30">
      <CardHeader className="border-b border-purple-900/20">
        <CardTitle className="text-lg font-semibold text-gray-100 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-yellow-400" />
          Top Workers
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {topWorkers.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No workers yet
          </div>
        ) : (
          <div className="space-y-4">
            {topWorkers.map((worker, index) => (
              <div 
                key={worker.id}
                className="flex items-center gap-4 p-3 rounded-lg glass-effect border border-purple-900/20 hover:border-purple-700/40 transition-all"
              >
                <div className="flex items-center justify-center w-8">
                  {getRankIcon(index)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium text-gray-200 truncate">
                      {worker.worker_address?.substring(0, 10)}...
                    </p>
                    {worker.reliability_score >= 90 && (
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span>Reliability: {worker.reliability_score || 0}%</span>
                    <span>Tasks: {worker.total_tasks || 0}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-semibold text-cyan-400">
                    {(worker.total_earnings || 0).toFixed(2)} ETH
                  </p>
                  <p className="text-xs text-gray-500">
                    Stake: {(worker.stake_amount || 0).toFixed(1)} ETH
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
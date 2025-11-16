import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Scale, Award, CheckCircle } from "lucide-react";

export default function ArbiterCard({ arbiter }) {
  const accuracy = arbiter.total_cases > 0 
    ? ((arbiter.correct_judgments / arbiter.total_cases) * 100).toFixed(1)
    : 100;

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
      <CardHeader className="border-b border-purple-900/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-orange-500/30">
              <Scale className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="font-mono text-sm text-gray-200">
                {arbiter.arbiter_address?.slice(0, 6)}...{arbiter.arbiter_address?.slice(-4)}
              </p>
              <Badge className="mt-1 bg-purple-500/20 text-purple-300 border-0 text-xs">
                {arbiter.specialization?.replace(/_/g, ' ')}
              </Badge>
            </div>
          </div>
          {arbiter.is_active && (
            <Badge className="bg-green-500/20 text-green-400 border-0">
              Active
            </Badge>
          )}
        </div>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Reputation</p>
            <p className="font-bold text-purple-400 flex items-center gap-1">
              <Award className="w-4 h-4" />
              {arbiter.reputation || 100}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Accuracy</p>
            <p className="font-bold text-cyan-400">{accuracy}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Cases</p>
            <p className="font-bold text-gray-200">{arbiter.total_cases || 0}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Stake</p>
            <p className="font-bold text-green-400">{(arbiter.stake_amount || 0).toFixed(2)} ETH</p>
          </div>
        </div>

        <div className="pt-2 border-t border-purple-900/30">
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400">Total Earnings</span>
            <span className="font-semibold text-purple-400">
              {(arbiter.total_earnings || 0).toFixed(3)} ETH
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
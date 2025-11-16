import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Building } from "lucide-react";

export default function GovernanceInfo() {
  const governanceMode = 'admin'; // This would come from actual governance state

  const modeConfig = {
    admin: {
      icon: Shield,
      color: 'text-purple-400',
      bg: 'bg-purple-500/20',
      description: 'Single administrator control',
    },
    council: {
      icon: Users,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/20',
      description: 'Council-based decision making',
    },
    dao: {
      icon: Building,
      color: 'text-green-400',
      bg: 'bg-green-500/20',
      description: 'Fully decentralized governance',
    },
  };

  const config = modeConfig[governanceMode];
  const ModeIcon = config.icon;

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30">
      <CardHeader className="border-b border-purple-900/30">
        <CardTitle className="text-xl text-gray-100">Governance Mode</CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-6">
        <div className={`${config.bg} border border-${governanceMode === 'admin' ? 'purple' : governanceMode === 'council' ? 'cyan' : 'green'}-500/30 p-6 rounded-lg`}>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-lg ${config.bg}`}>
              <ModeIcon className={`w-6 h-6 ${config.color}`} />
            </div>
            <div>
              <h3 className={`text-xl font-bold ${config.color} capitalize`}>{governanceMode}</h3>
              <p className="text-sm text-gray-400">{config.description}</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-200 mb-3">Governance Features</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <span className="text-sm text-gray-300">Migration Proposals</span>
                <Badge className="bg-green-500/20 text-green-400 border-0">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <span className="text-sm text-gray-300">Council Voting</span>
                <Badge className="bg-green-500/20 text-green-400 border-0">Active</Badge>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <span className="text-sm text-gray-300">Network Parameters</span>
                <Badge className="bg-blue-500/20 text-blue-400 border-0">Admin Only</Badge>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-200 mb-3">Network Parameters</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <p className="text-xs text-gray-400 mb-1">Min Stake</p>
                <p className="font-bold text-purple-400">0.1 ETH</p>
              </div>
              <div className="p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <p className="text-xs text-gray-400 mb-1">Network Fee</p>
                <p className="font-bold text-cyan-400">5%</p>
              </div>
              <div className="p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <p className="text-xs text-gray-400 mb-1">Task Timeout</p>
                <p className="font-bold text-green-400">30 min</p>
              </div>
              <div className="p-3 bg-purple-500/5 rounded-lg border border-purple-900/30">
                <p className="text-xs text-gray-400 mb-1">Arbiter Stake</p>
                <p className="font-bold text-orange-400">1 ETH</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
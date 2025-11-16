import React from "react";
import { AIWorker, AITask, AIModule, MigrationProposal } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Users, Vote, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import NetworkStats from "../components/governance/NetworkStats";
import GovernanceInfo from "../components/governance/GovernanceInfo";

export default function Governance() {
  const { data: workers = [] } = useQuery({
    queryKey: ["workers"],
    queryFn: () => AIWorker.list(),
  });

  const { data: tasks = [] } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => AITask.list(),
  });

  const { data: modules = [] } = useQuery({
    queryKey: ["modules"],
    queryFn: () => AIModule.list(),
  });

  const { data: proposals = [] } = useQuery({
    queryKey: ["proposals"],
    queryFn: () => MigrationProposal.list(),
  });

  const totalStake = workers.reduce((sum, w) => sum + (w.stake_amount || 0), 0);
  const totalEarnings = workers.reduce(
    (sum, w) => sum + (w.total_earnings || 0),
    0
  );
  const moduleEarnings = modules.reduce(
    (sum, m) => sum + (m.total_earnings || 0),
    0
  );
  const activeProposals = proposals.filter((p) => p.status === "active").length;

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Governance & Stats
          </h1>
          <p className="text-gray-400">
            Network governance and statistics overview
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-[#0f0f2e] border-purple-900/30">
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-gray-400">
                  Total Stake
                </CardTitle>
                <Shield className="w-4 h-4 text-purple-400" />
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-2xl font-bold text-purple-400">
                {totalStake.toFixed(2)} ETH
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#0f0f2e] border-purple-900/30">
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-gray-400">
                  Network Earnings
                </CardTitle>
                <TrendingUp className="w-4 h-4 text-green-400" />
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-2xl font-bold text-green-400">
                {(totalEarnings + moduleEarnings).toFixed(2)} ETH
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#0f0f2e] border-purple-900/30">
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-gray-400">
                  Active Workers
                </CardTitle>
                <Users className="w-4 h-4 text-cyan-400" />
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-2xl font-bold text-cyan-400">
                {workers.filter((w) => w.is_active).length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-[#0f0f2e] border-purple-900/30">
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm text-gray-400">
                  Active Proposals
                </CardTitle>
                <Vote className="w-4 h-4 text-orange-400" />
              </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <p className="text-2xl font-bold text-orange-400">
                {activeProposals}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <GovernanceInfo />
          <NetworkStats workers={workers} tasks={tasks} modules={modules} />
        </div>
      </div>
    </div>
  );
}

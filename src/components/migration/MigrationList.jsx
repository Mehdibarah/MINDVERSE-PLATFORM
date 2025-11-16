import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRightLeft, CheckCircle, Clock, XCircle } from "lucide-react";
import { format } from "date-fns";

const statusConfig = {
  pending: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
  approved: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
  completed: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
  rejected: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10' },
};

export default function MigrationList({ migrations }) {
  if (migrations.length === 0) {
    return (
      <Card className="bg-[#0f0f2e] border-purple-900/30">
        <CardContent className="p-16 text-center">
          <p className="text-gray-400 text-lg">No migrations yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {migrations.map((migration) => {
        const config = statusConfig[migration.status] || statusConfig.pending;
        const StatusIcon = config.icon;

        return (
          <Card key={migration.id} className="bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-3 rounded-lg ${config.bg}`}>
                    <StatusIcon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-gray-200">Migration Request</h3>
                      <Badge className={`${config.bg} ${config.color} border-0`}>
                        {migration.status}
                      </Badge>
                      <Badge variant="outline" className="border-purple-700/50 text-purple-300 capitalize">
                        {migration.migration_type}
                      </Badge>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">From</p>
                        <p className="text-sm text-gray-300 font-mono">
                          {migration.user_address?.slice(0, 16)}...{migration.user_address?.slice(-8)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">To (New Chain)</p>
                        <p className="text-sm text-gray-300 font-mono">
                          {migration.new_chain_address?.slice(0, 16)}...{migration.new_chain_address?.slice(-8)}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Stake</p>
                        <p className="font-semibold text-purple-400">{migration.stake_amount} ETH</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Tasks</p>
                        <p className="font-semibold text-cyan-400">{migration.tasks_completed || 0}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 mb-1">Reliability</p>
                        <p className="font-semibold text-green-400">{migration.reliability_score || 100}%</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs text-gray-500">
                    {format(new Date(migration.created_date), 'MMM d, yyyy')}
                  </p>
                  {migration.migrated && (
                    <Badge className="mt-2 bg-green-500/20 text-green-400 border-0">
                      ✓ Migrated
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
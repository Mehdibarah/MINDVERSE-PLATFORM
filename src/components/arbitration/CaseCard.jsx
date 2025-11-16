import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Clock, Users } from "lucide-react";
import { format } from "date-fns";

const decisionConfig = {
  worker_win: { color: 'text-green-400', bg: 'bg-green-500/10', label: 'Worker Win' },
  requester_win: { color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'Requester Win' },
  split: { color: 'text-purple-400', bg: 'bg-purple-500/10', label: 'Split Decision' },
  pending: { color: 'text-yellow-400', bg: 'bg-yellow-500/10', label: 'Pending' },
};

export default function CaseCard({ caseItem }) {
  const config = decisionConfig[caseItem.final_decision] || decisionConfig.pending;

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
      <CardHeader className="border-b border-purple-900/30">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${config.bg}`}>
              {caseItem.resolved ? (
                <CheckCircle className={`w-5 h-5 ${config.color}`} />
              ) : (
                <AlertTriangle className="w-5 h-5 text-orange-400" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-200">Case #{caseItem.case_id || caseItem.id.slice(0, 8)}</h3>
              <p className="text-xs text-gray-400 mt-1">
                Task: {caseItem.task_id?.slice(0, 16)}
              </p>
            </div>
          </div>
          <Badge className={`${config.bg} ${config.color} border-0`}>
            {caseItem.resolved ? config.label : 'Open'}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Requester</p>
            <p className="text-sm text-gray-300 font-mono">
              {caseItem.requester_address?.slice(0, 10)}...{caseItem.requester_address?.slice(-8)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Worker</p>
            <p className="text-sm text-gray-300 font-mono">
              {caseItem.worker_address?.slice(0, 10)}...{caseItem.worker_address?.slice(-8)}
            </p>
          </div>
        </div>

        {caseItem.selected_arbiters && caseItem.selected_arbiters.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
              <Users className="w-3 h-3" />
              Arbiters ({caseItem.selected_arbiters.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {caseItem.selected_arbiters.map((arbiter, i) => (
                <Badge key={i} variant="outline" className="border-purple-700/50 text-purple-300 text-xs">
                  {arbiter.slice(0, 6)}...
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-purple-900/30">
          <div>
            <p className="text-xs text-gray-400 mb-1">Total Fee</p>
            <p className="font-bold text-purple-400">{(caseItem.total_fee || 0).toFixed(3)} ETH</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Created</p>
            <p className="text-sm text-gray-300">
              {format(new Date(caseItem.created_date), 'MMM d, yyyy')}
            </p>
          </div>
        </div>

        {caseItem.public_comments && (
          <div className="pt-2 border-t border-purple-900/30">
            <p className="text-xs text-gray-400 mb-1">Comments</p>
            <p className="text-sm text-gray-300 line-clamp-2">{caseItem.public_comments}</p>
          </div>
        )}

        {caseItem.resolved && caseItem.resolution_time && (
          <div className="flex items-center gap-2 text-xs text-green-400">
            <CheckCircle className="w-3 h-3" />
            Resolved on {format(new Date(caseItem.resolution_time), 'MMM d, yyyy')}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
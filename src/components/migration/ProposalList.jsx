import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, CheckCircle, XCircle, Clock } from "lucide-react";
import { format } from "date-fns";

const statusConfig = {
  active: { icon: Clock, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  passed: { icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
  rejected: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10' },
  executed: { icon: CheckCircle, color: 'text-purple-400', bg: 'bg-purple-500/10' },
};

export default function ProposalList({ proposals, onVote }) {
  if (proposals.length === 0) {
    return (
      <Card className="bg-[#0f0f2e] border-purple-900/30">
        <CardContent className="p-16 text-center">
          <p className="text-gray-400 text-lg">No proposals yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {proposals.map((proposal) => {
        const config = statusConfig[proposal.status] || statusConfig.active;
        const StatusIcon = config.icon;
        const totalVotes = (proposal.votes_for || 0) + (proposal.votes_against || 0);
        const approvalRate = totalVotes > 0 
          ? ((proposal.votes_for || 0) / totalVotes * 100).toFixed(0)
          : 0;

        return (
          <Card key={proposal.id} className="bg-[#0f0f2e] border-purple-900/30">
            <CardHeader className="border-b border-purple-900/30">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${config.bg}`}>
                    <StatusIcon className={`w-5 h-5 ${config.color}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-200">
                      Proposal #{proposal.proposal_id || proposal.id.slice(0, 8)}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      by {proposal.proposer_address?.slice(0, 8)}...
                    </p>
                  </div>
                </div>
                <Badge className={`${config.bg} ${config.color} border-0`}>
                  {proposal.status}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="p-6 space-y-4">
              <div>
                <p className="text-sm text-gray-300">{proposal.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Proposed Bridge</p>
                  <p className="text-sm text-purple-400 font-mono">
                    {proposal.proposed_bridge?.slice(0, 16)}...
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Required Votes</p>
                  <p className="text-sm text-cyan-400 font-semibold">
                    {proposal.votes_for || 0} / {proposal.required_votes || 3}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Votes</span>
                  <span className="text-gray-300">
                    {proposal.votes_for || 0} For • {proposal.votes_against || 0} Against
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-cyan-500 h-full transition-all duration-300"
                    style={{ width: `${approvalRate}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 text-right">{approvalRate}% approval</p>
              </div>

              {proposal.status === 'active' && onVote && (
                <div className="flex gap-3 pt-2">
                  <Button
                    onClick={() => onVote(proposal.id, true)}
                    className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30"
                  >
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    Vote For
                  </Button>
                  <Button
                    onClick={() => onVote(proposal.id, false)}
                    variant="outline"
                    className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10"
                  >
                    <ThumbsDown className="w-4 h-4 mr-2" />
                    Vote Against
                  </Button>
                </div>
              )}

              {proposal.deadline && (
                <p className="text-xs text-gray-500 text-center pt-2 border-t border-purple-900/30">
                  Deadline: {format(new Date(proposal.deadline), 'MMM d, yyyy HH:mm')}
                </p>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
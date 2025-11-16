import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, XCircle, AlertTriangle, Play } from "lucide-react";
import { format } from "date-fns";

const statusConfig = {
  completed: { icon: CheckCircle2, color: 'text-green-400', bg: 'bg-green-500/10', border: 'border-green-500/30' },
  pending: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  assigned: { icon: Play, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  failed: { icon: XCircle, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  under_arbitration: { icon: AlertTriangle, color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
};

export default function TaskCard({ task, onUpdate }) {
  const config = statusConfig[task.status] || statusConfig.pending;
  const StatusIcon = config.icon;

  return (
    <Card className={`bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all duration-300`}>
      <CardHeader className="border-b border-purple-900/30">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <div className={`p-2 rounded-lg ${config.bg}`}>
                <StatusIcon className={`w-4 h-4 ${config.color}`} />
              </div>
              <h3 className="font-semibold text-gray-200 capitalize">
                {task.task_type.replace(/_/g, ' ')}
              </h3>
            </div>
            <p className="text-xs text-gray-400 font-mono">
              {task.task_id || task.id.slice(0, 16)}
            </p>
          </div>
          <Badge className={`${config.bg} ${config.color} border-0`}>
            {task.status}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        {task.input_data && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Input</p>
            <p className="text-sm text-gray-300 line-clamp-2">{task.input_data}</p>
          </div>
        )}

        {task.result && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Result</p>
            <p className="text-sm text-gray-300 line-clamp-2">{task.result}</p>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Bounty</p>
            <p className="font-bold text-purple-400">{task.bounty_amount} {task.payment_token || 'ETH'}</p>
          </div>
          {task.computation_time && (
            <div>
              <p className="text-xs text-gray-400 mb-1">Time</p>
              <p className="font-bold text-cyan-400">{task.computation_time}s</p>
            </div>
          )}
        </div>

        {task.assigned_worker && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Worker</p>
            <p className="text-sm text-gray-300 font-mono">
              {task.assigned_worker.slice(0, 10)}...{task.assigned_worker.slice(-8)}
            </p>
          </div>
        )}

        {task.selected_modules && task.selected_modules.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-1">Modules</p>
            <div className="flex flex-wrap gap-1">
              {task.selected_modules.map((module, i) => (
                <Badge key={i} variant="outline" className="text-xs border-cyan-700/50 text-cyan-300">
                  {module.slice(0, 8)}...
                </Badge>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2 border-t border-purple-900/30">
          <span className="text-xs text-gray-500">
            {format(new Date(task.created_date), 'MMM d, yyyy HH:mm')}
          </span>
          {task.status === 'completed' && task.completed_at && (
            <span className="text-xs text-green-400">
              ✓ Completed
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
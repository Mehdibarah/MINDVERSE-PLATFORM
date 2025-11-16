import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, AlertCircle, Loader2, Scale } from "lucide-react";

const statusConfig = {
  pending: { icon: Clock, color: "bg-yellow-500/20 text-yellow-400", bg: "bg-yellow-500/10" },
  assigned: { icon: Loader2, color: "bg-blue-500/20 text-blue-400", bg: "bg-blue-500/10" },
  completed: { icon: CheckCircle2, color: "bg-green-500/20 text-green-400", bg: "bg-green-500/10" },
  failed: { icon: AlertCircle, color: "bg-red-500/20 text-red-400", bg: "bg-red-500/10" },
  under_arbitration: { icon: Scale, color: "bg-purple-500/20 text-purple-400", bg: "bg-purple-500/10" }
};

export default function RecentActivity({ tasks, workers }) {
  const recentTasks = tasks.slice(0, 10);

  return (
    <Card className="glass-effect border-purple-900/30">
      <CardHeader className="border-b border-purple-900/20">
        <CardTitle className="text-lg font-semibold text-gray-100">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {recentTasks.length === 0 ? (
          <div className="text-center py-8 text-gray-400">
            No recent activity
          </div>
        ) : (
          <div className="space-y-4">
            {recentTasks.map((task) => {
              const status = statusConfig[task.status] || statusConfig.pending;
              const StatusIcon = status.icon;
              
              return (
                <div 
                  key={task.id} 
                  className="flex items-center gap-4 p-4 rounded-lg glass-effect border border-purple-900/20 hover:border-purple-700/40 transition-all"
                >
                  <div className={`p-2 rounded-lg ${status.bg}`}>
                    <StatusIcon className={`w-5 h-5 ${status.color.split(' ')[1]}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="border-purple-700/50 text-purple-300">
                        {task.task_type?.replace('_', ' ')}
                      </Badge>
                      <span className="text-xs text-gray-500 truncate">
                        ID: {task.task_id || task.id?.substring(0, 8)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-400">
                      Bounty: <span className="text-cyan-400 font-medium">{task.bounty_amount} ETH</span>
                      {task.assigned_worker && (
                        <span className="ml-3">
                          Worker: <span className="text-purple-400 font-medium">
                            {task.assigned_worker.substring(0, 8)}...
                          </span>
                        </span>
                      )}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <Badge className={status.color}>
                      {task.status}
                    </Badge>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(task.created_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
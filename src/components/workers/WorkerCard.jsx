import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Zap, TrendingUp, Activity } from "lucide-react";
import { format } from "date-fns";

export default function WorkerCard({ worker }) {
  const isOnline = worker.last_heartbeat && 
    (new Date() - new Date(worker.last_heartbeat)) < 5 * 60 * 1000;

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
      <CardHeader className="border-b border-purple-900/30">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-purple-500/30">
              <Cpu className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <p className="font-mono text-sm text-gray-200">
                {worker.worker_address?.slice(0, 6)}...{worker.worker_address?.slice(-4)}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-400' : 'bg-gray-500'}`} />
                <span className="text-xs text-gray-400">
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
            </div>
          </div>
          <Badge className={worker.is_active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}>
            {worker.is_active ? 'Active' : 'Inactive'}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">Stake</p>
            <p className="font-bold text-purple-400">{(worker.stake_amount || 0).toFixed(2)} ETH</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Reliability</p>
            <p className="font-bold text-cyan-400">{worker.reliability_score || 100}%</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Tasks</p>
            <p className="font-bold text-gray-200">{worker.total_tasks || 0}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-1">Earnings</p>
            <p className="font-bold text-green-400">{(worker.total_earnings || 0).toFixed(2)} ETH</p>
          </div>
        </div>

        {worker.model_types && worker.model_types.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-2">Models</p>
            <div className="flex flex-wrap gap-1">
              {worker.model_types.slice(0, 3).map((model, i) => (
                <Badge key={i} variant="outline" className="text-xs border-purple-700/50 text-purple-300">
                  {model}
                </Badge>
              ))}
              {worker.model_types.length > 3 && (
                <Badge variant="outline" className="text-xs border-purple-700/50 text-purple-300">
                  +{worker.model_types.length - 3}
                </Badge>
              )}
            </div>
          </div>
        )}

        {worker.supported_tasks && worker.supported_tasks.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 mb-2">Tasks</p>
            <div className="flex flex-wrap gap-1">
              {worker.supported_tasks.slice(0, 3).map((task, i) => (
                <Badge key={i} variant="outline" className="text-xs border-cyan-700/50 text-cyan-300">
                  {task}
                </Badge>
              ))}
              {worker.supported_tasks.length > 3 && (
                <Badge variant="outline" className="text-xs border-cyan-700/50 text-cyan-300">
                  +{worker.supported_tasks.length - 3}
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
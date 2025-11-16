import React from "react";
import { AIWorker, AITask, AIModule } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Cpu,
  ListTodo,
  DollarSign,
  TrendingUp,
  Activity,
  Zap,
} from "lucide-react";
import StatsCard from "../components/dashboard/StatsCard";
import RecentActivity from "../components/dashboard/RecentActivity";
import NetworkChart from "../components/dashboard/NetworkChart";
import TopWorkers from "../components/dashboard/TopWorkers";

export default function Dashboard() {
  const { data: workers = [], isLoading: workersLoading } = useQuery({
    queryKey: ["workers"],
    queryFn: () => AIWorker.list(),
  });

  const { data: tasks = [], isLoading: tasksLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => AITask.list(),
  });

  const { data: modules = [] } = useQuery({
    queryKey: ["modules"],
    queryFn: () => AIModule.list(),
  });

  const activeWorkers = workers.filter((w) => w.is_active).length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const totalStake = workers.reduce((sum, w) => sum + (w.stake_amount || 0), 0);
  const totalEarnings = workers.reduce(
    (sum, w) => sum + (w.total_earnings || 0),
    0
  );

  return (
    <div className="p-4 md:p-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Network Dashboard
          </h1>
          <p className="text-gray-400">
            Monitor the decentralized AI network in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Active Workers"
            value={activeWorkers}
            total={workers.length}
            icon={Cpu}
            color="purple"
            trend="+12%"
          />
          <StatsCard
            title="Total Tasks"
            value={completedTasks}
            total={tasks.length}
            icon={ListTodo}
            color="cyan"
            trend="+8%"
          />
          <StatsCard
            title="Total Stake"
            value={`${totalStake.toFixed(2)} ETH`}
            icon={DollarSign}
            color="green"
          />
          <StatsCard
            title="Network Earnings"
            value={`${totalEarnings.toFixed(2)} ETH`}
            icon={TrendingUp}
            color="pink"
            trend="+15%"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <NetworkChart tasks={tasks} />
          </div>
          <div>
            <TopWorkers workers={workers} />
          </div>
        </div>

        <RecentActivity tasks={tasks} workers={workers} />
      </div>
    </div>
  );
}

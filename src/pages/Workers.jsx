import React, { useState } from "react";
import { AIWorker } from "@/api/entities";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import WorkerCard from "../components/workers/WorkerCard";
import RegisterWorkerDialog from "../components/workers/RegisterWorkerDialog";
import WorkerFilters from "../components/workers/WorkerFilters";

export default function Workers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showRegister, setShowRegister] = useState(false);
  const [filters, setFilters] = useState({ status: "all", minStake: 0 });

  const queryClient = useQueryClient();

  const { data: workers = [], isLoading } = useQuery({
    queryKey: ["workers"],
    queryFn: () => AIWorker.list("-created_date"),
  });

  const registerMutation = useMutation({
    mutationFn: (workerData) => AIWorker.create(workerData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workers"] });
      setShowRegister(false);
    },
  });

  const filteredWorkers = workers.filter((worker) => {
    const matchesSearch =
      worker.worker_address?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      worker.model_types?.some((m) =>
        m.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesStatus =
      filters.status === "all" ||
      (filters.status === "active" && worker.is_active) ||
      (filters.status === "inactive" && !worker.is_active);
    const matchesStake = (worker.stake_amount || 0) >= filters.minStake;

    return matchesSearch && matchesStatus && matchesStake;
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              AI Workers
            </h1>
            <p className="text-gray-400">
              Manage and monitor AI compute providers
            </p>
          </div>
          <Button
            onClick={() => setShowRegister(true)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Register Worker
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by address or model type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-[#0f0f2e] border-purple-900/30 text-gray-100"
            />
          </div>
          <WorkerFilters filters={filters} setFilters={setFilters} />
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 bg-[#0f0f2e] border border-purple-900/30 rounded-xl animate-pulse"
              />
            ))}
          </div>
        ) : filteredWorkers.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-200 mb-2">
              No workers found
            </h3>
            <p className="text-gray-400 mb-6">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorkers.map((worker) => (
              <WorkerCard key={worker.id} worker={worker} />
            ))}
          </div>
        )}

        <RegisterWorkerDialog
          open={showRegister}
          onClose={() => setShowRegister(false)}
          onSubmit={(data) => registerMutation.mutate(data)}
          isLoading={registerMutation.isPending}
        />
      </div>
    </div>
  );
}

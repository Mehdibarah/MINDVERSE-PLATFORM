import React, { useState } from "react";
import { AITask, AIWorker, AIModule } from "@/api/entities";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import TaskList from "../components/tasks/TaskList";
import CreateTaskDialog from "../components/tasks/CreateTaskDialog";
import TaskFilters from "../components/tasks/TaskFilters";

export default function Tasks() {
  const [showCreate, setShowCreate] = useState(false);
  const [filters, setFilters] = useState({ status: "all", taskType: "all" });

  const queryClient = useQueryClient();

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ["tasks"],
    queryFn: () => AITask.list("-created_date"),
  });

  const { data: workers = [] } = useQuery({
    queryKey: ["workers"],
    queryFn: () => AIWorker.list(),
  });

  const { data: modules = [] } = useQuery({
    queryKey: ["modules"],
    queryFn: () => AIModule.list(),
  });

  const createMutation = useMutation({
    mutationFn: (taskData) => AITask.create(taskData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      setShowCreate(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => AITask.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const filteredTasks = tasks.filter((task) => {
    const matchesStatus =
      filters.status === "all" || task.status === filters.status;
    const matchesType =
      filters.taskType === "all" || task.task_type === filters.taskType;
    return matchesStatus && matchesType;
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              AI Tasks
            </h1>
            <p className="text-gray-400">
              Create and manage computational tasks
            </p>
          </div>
          <Button
            onClick={() => setShowCreate(true)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Task
          </Button>
        </div>

        <TaskFilters filters={filters} setFilters={setFilters} />

        <TaskList
          tasks={filteredTasks}
          isLoading={isLoading}
          onUpdateTask={(id, data) => updateMutation.mutate({ id, data })}
        />

        <CreateTaskDialog
          open={showCreate}
          onClose={() => setShowCreate(false)}
          onSubmit={(data) => createMutation.mutate(data)}
          isLoading={createMutation.isPending}
          workers={workers}
          modules={modules}
        />
      </div>
    </div>
  );
}

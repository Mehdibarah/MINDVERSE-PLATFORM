import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks, isLoading, onUpdateTask }) {
  if (isLoading) {
    return (
      <div className="grid md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-64 bg-[#0f0f2e] border border-purple-900/30 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <Card className="bg-[#0f0f2e] border-purple-900/30">
        <CardContent className="p-16 text-center">
          <p className="text-gray-400 text-lg">No tasks found</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onUpdate={onUpdateTask} />
      ))}
    </div>
  );
}
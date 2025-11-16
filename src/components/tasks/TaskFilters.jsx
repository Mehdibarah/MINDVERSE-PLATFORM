import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function TaskFilters({ filters, setFilters }) {
  return (
    <div className="flex gap-4">
      <Select
        value={filters.status}
        onValueChange={(value) => setFilters({...filters, status: value})}
      >
        <SelectTrigger className="w-40 bg-[#0f0f2e] border-purple-900/30">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="assigned">Assigned</SelectItem>
          <SelectItem value="completed">Completed</SelectItem>
          <SelectItem value="failed">Failed</SelectItem>
          <SelectItem value="under_arbitration">Under Arbitration</SelectItem>
        </SelectContent>
      </Select>

      <Select
        value={filters.taskType}
        onValueChange={(value) => setFilters({...filters, taskType: value})}
      >
        <SelectTrigger className="w-48 bg-[#0f0f2e] border-purple-900/30">
          <SelectValue placeholder="Task Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="text_generation">Text Generation</SelectItem>
          <SelectItem value="image_generation">Image Generation</SelectItem>
          <SelectItem value="data_analysis">Data Analysis</SelectItem>
          <SelectItem value="model_training">Model Training</SelectItem>
          <SelectItem value="translation">Translation</SelectItem>
          <SelectItem value="summarization">Summarization</SelectItem>
          <SelectItem value="classification">Classification</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
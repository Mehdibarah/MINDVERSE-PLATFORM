import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Filter } from "lucide-react";

export default function WorkerFilters({ filters, setFilters }) {
  return (
    <div className="flex gap-2">
      <Select
        value={filters.status}
        onValueChange={(value) => setFilters({...filters, status: value})}
      >
        <SelectTrigger className="w-32 bg-[#0f0f2e] border-purple-900/30">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Status</SelectItem>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="inactive">Inactive</SelectItem>
        </SelectContent>
      </Select>

      <Input
        type="number"
        placeholder="Min Stake"
        step="0.1"
        value={filters.minStake}
        onChange={(e) => setFilters({...filters, minStake: parseFloat(e.target.value) || 0})}
        className="w-32 bg-[#0f0f2e] border-purple-900/30"
      />
    </div>
  );
}
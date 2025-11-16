import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

const moduleTypes = [
  'preprocessing',
  'postprocessing',
  'validation',
  'optimization',
  'security',
  'analytics'
];

export default function RegisterModuleDialog({ open, onClose, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    module_address: '',
    developer_address: '',
    module_type: 'preprocessing',
    module_name: '',
    description: '',
    supported_task_types: [],
    fee_percentage: 1,
    api_endpoint: '',
    documentation_url: '',
  });

  const [currentTask, setCurrentTask] = useState('');

  const addTask = () => {
    if (currentTask && !formData.supported_task_types.includes(currentTask)) {
      setFormData({
        ...formData,
        supported_task_types: [...formData.supported_task_types, currentTask]
      });
      setCurrentTask('');
    }
  };

  const removeTask = (task) => {
    setFormData({
      ...formData,
      supported_task_types: formData.supported_task_types.filter(t => t !== task)
    });
  };

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      is_active: true,
      total_usage: 0,
      total_earnings: 0,
      rating_score: 0,
      total_ratings: 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Register AI Module
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Module Name</Label>
              <Input
                placeholder="My AI Module"
                value={formData.module_name}
                onChange={(e) => setFormData({...formData, module_name: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Module Type</Label>
              <Select
                value={formData.module_type}
                onValueChange={(value) => setFormData({...formData, module_type: value})}
              >
                <SelectTrigger className="bg-[#1a1a3e] border-purple-900/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {moduleTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              placeholder="Describe what your module does..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30 min-h-[80px]"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Module Address</Label>
              <Input
                placeholder="0x..."
                value={formData.module_address}
                onChange={(e) => setFormData({...formData, module_address: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Developer Address</Label>
              <Input
                placeholder="0x..."
                value={formData.developer_address}
                onChange={(e) => setFormData({...formData, developer_address: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Fee Percentage (0-10%)</Label>
            <Input
              type="number"
              min="0"
              max="10"
              step="0.1"
              value={formData.fee_percentage}
              onChange={(e) => setFormData({...formData, fee_percentage: parseFloat(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
            <p className="text-xs text-gray-400">Percentage of task bounty as module fee</p>
          </div>

          <div className="space-y-2">
            <Label>Supported Task Types</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., text_generation"
                value={currentTask}
                onChange={(e) => setCurrentTask(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTask()}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
              <Button type="button" onClick={addTask} size="icon" variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.supported_task_types.map((task, i) => (
                <Badge key={i} variant="outline" className="border-purple-700/50 text-purple-300">
                  {task}
                  <X 
                    className="w-3 h-3 ml-1 cursor-pointer" 
                    onClick={() => removeTask(task)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>API Endpoint</Label>
            <Input
              placeholder="https://api.example.com/module"
              value={formData.api_endpoint}
              onChange={(e) => setFormData({...formData, api_endpoint: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Documentation URL (Optional)</Label>
            <Input
              placeholder="https://docs.example.com"
              value={formData.documentation_url}
              onChange={(e) => setFormData({...formData, documentation_url: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.module_name || !formData.module_address || !formData.developer_address}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Registering...' : 'Register Module'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
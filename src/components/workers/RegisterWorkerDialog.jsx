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
import { Badge } from "@/components/ui/badge";
import { X, Plus } from "lucide-react";

export default function RegisterWorkerDialog({ open, onClose, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    worker_address: '',
    stake_amount: 0.1,
    model_types: [],
    supported_tasks: [],
    api_endpoint: '',
    max_compute_capacity: 100,
  });

  const [currentModel, setCurrentModel] = useState('');
  const [currentTask, setCurrentTask] = useState('');

  const addModel = () => {
    if (currentModel && !formData.model_types.includes(currentModel)) {
      setFormData({
        ...formData,
        model_types: [...formData.model_types, currentModel]
      });
      setCurrentModel('');
    }
  };

  const removeModel = (model) => {
    setFormData({
      ...formData,
      model_types: formData.model_types.filter(m => m !== model)
    });
  };

  const addTask = () => {
    if (currentTask && !formData.supported_tasks.includes(currentTask)) {
      setFormData({
        ...formData,
        supported_tasks: [...formData.supported_tasks, currentTask]
      });
      setCurrentTask('');
    }
  };

  const removeTask = (task) => {
    setFormData({
      ...formData,
      supported_tasks: formData.supported_tasks.filter(t => t !== task)
    });
  };

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      is_active: true,
      last_heartbeat: new Date().toISOString(),
      reliability_score: 100,
      total_tasks: 0,
      total_earnings: 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Register AI Worker
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label>Worker Address</Label>
            <Input
              placeholder="0x..."
              value={formData.worker_address}
              onChange={(e) => setFormData({...formData, worker_address: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Stake Amount (ETH)</Label>
            <Input
              type="number"
              step="0.01"
              min="0.1"
              value={formData.stake_amount}
              onChange={(e) => setFormData({...formData, stake_amount: parseFloat(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
            <p className="text-xs text-gray-400">Minimum: 0.1 ETH</p>
          </div>

          <div className="space-y-2">
            <Label>Model Types</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., GPT-4, BERT, Stable Diffusion"
                value={currentModel}
                onChange={(e) => setCurrentModel(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addModel()}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
              <Button type="button" onClick={addModel} size="icon" variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.model_types.map((model, i) => (
                <Badge key={i} variant="outline" className="border-purple-700/50 text-purple-300">
                  {model}
                  <X 
                    className="w-3 h-3 ml-1 cursor-pointer" 
                    onClick={() => removeModel(model)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Supported Tasks</Label>
            <div className="flex gap-2">
              <Input
                placeholder="e.g., text_generation, image_classification"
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
              {formData.supported_tasks.map((task, i) => (
                <Badge key={i} variant="outline" className="border-cyan-700/50 text-cyan-300">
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
              placeholder="https://api.example.com"
              value={formData.api_endpoint}
              onChange={(e) => setFormData({...formData, api_endpoint: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Max Compute Capacity</Label>
            <Input
              type="number"
              min="1"
              value={formData.max_compute_capacity}
              onChange={(e) => setFormData({...formData, max_compute_capacity: parseInt(e.target.value)})}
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
            disabled={isLoading || !formData.worker_address || formData.stake_amount < 0.1}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Registering...' : 'Register Worker'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
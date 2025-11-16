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
import { Checkbox } from "@/components/ui/checkbox";

const taskTypes = [
  'text_generation',
  'image_generation',
  'data_analysis',
  'model_training',
  'translation',
  'summarization',
  'classification',
  'other'
];

export default function CreateTaskDialog({ open, onClose, onSubmit, isLoading, workers, modules }) {
  const [formData, setFormData] = useState({
    task_type: 'text_generation',
    model_requested: '',
    input_data: '',
    input_format: 'text',
    output_format: 'text',
    requester_address: '',
    bounty_amount: 0.01,
    timeout: 30,
    payment_token: 'ETH',
    requires_human_review: false,
    selected_modules: [],
  });

  const activeModules = modules.filter(m => m.is_active);

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      status: 'pending',
      task_id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    });
  };

  const toggleModule = (moduleAddress) => {
    setFormData({
      ...formData,
      selected_modules: formData.selected_modules.includes(moduleAddress)
        ? formData.selected_modules.filter(m => m !== moduleAddress)
        : [...formData.selected_modules, moduleAddress]
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100 max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Create AI Task
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Task Type</Label>
              <Select
                value={formData.task_type}
                onValueChange={(value) => setFormData({...formData, task_type: value})}
              >
                <SelectTrigger className="bg-[#1a1a3e] border-purple-900/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {taskTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type.replace(/_/g, ' ')}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Bounty (ETH)</Label>
              <Input
                type="number"
                step="0.001"
                min="0.001"
                value={formData.bounty_amount}
                onChange={(e) => setFormData({...formData, bounty_amount: parseFloat(e.target.value)})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Requester Address</Label>
            <Input
              placeholder="0x..."
              value={formData.requester_address}
              onChange={(e) => setFormData({...formData, requester_address: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Model Requested (Optional)</Label>
            <Input
              placeholder="e.g., GPT-4, DALL-E"
              value={formData.model_requested}
              onChange={(e) => setFormData({...formData, model_requested: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Input Data</Label>
            <Textarea
              placeholder="Enter the data to process..."
              value={formData.input_data}
              onChange={(e) => setFormData({...formData, input_data: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30 min-h-[100px]"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Input Format</Label>
              <Input
                placeholder="text, json, csv..."
                value={formData.input_format}
                onChange={(e) => setFormData({...formData, input_format: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Output Format</Label>
              <Input
                placeholder="text, json, image..."
                value={formData.output_format}
                onChange={(e) => setFormData({...formData, output_format: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Timeout (minutes)</Label>
            <Input
              type="number"
              min="1"
              value={formData.timeout}
              onChange={(e) => setFormData({...formData, timeout: parseInt(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          {activeModules.length > 0 && (
            <div className="space-y-2">
              <Label>Select Modules (Optional)</Label>
              <div className="space-y-2 max-h-32 overflow-y-auto border border-purple-900/30 rounded-lg p-3 bg-[#1a1a3e]">
                {activeModules.map((module) => (
                  <div key={module.id} className="flex items-center space-x-2">
                    <Checkbox
                      checked={formData.selected_modules.includes(module.module_address)}
                      onCheckedChange={() => toggleModule(module.module_address)}
                    />
                    <label className="text-sm text-gray-300">
                      {module.module_name} ({module.fee_percentage}% fee)
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center space-x-2">
            <Checkbox
              checked={formData.requires_human_review}
              onCheckedChange={(checked) => setFormData({...formData, requires_human_review: checked})}
            />
            <label className="text-sm text-gray-300">
              Requires human review
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.requester_address || !formData.input_data}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Creating...' : 'Create Task'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
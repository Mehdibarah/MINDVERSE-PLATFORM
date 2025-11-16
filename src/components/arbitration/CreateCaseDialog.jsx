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

export default function CreateCaseDialog({ open, onClose, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    task_id: '',
    requester_address: '',
    worker_address: '',
    public_comments: '',
    total_fee: 0.01,
  });

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      case_id: `case_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      resolved: false,
      final_decision: 'pending',
      selected_arbiters: [],
      arbiter_votes: {},
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Create Arbitration Case
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Task ID</Label>
            <Input
              placeholder="Task identifier..."
              value={formData.task_id}
              onChange={(e) => setFormData({...formData, task_id: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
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
            <Label>Worker Address</Label>
            <Input
              placeholder="0x..."
              value={formData.worker_address}
              onChange={(e) => setFormData({...formData, worker_address: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Total Fee (ETH)</Label>
            <Input
              type="number"
              step="0.001"
              min="0.001"
              value={formData.total_fee}
              onChange={(e) => setFormData({...formData, total_fee: parseFloat(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Comments</Label>
            <Textarea
              placeholder="Describe the dispute..."
              value={formData.public_comments}
              onChange={(e) => setFormData({...formData, public_comments: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30 min-h-[100px]"
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.task_id || !formData.requester_address || !formData.worker_address}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Creating...' : 'Create Case'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
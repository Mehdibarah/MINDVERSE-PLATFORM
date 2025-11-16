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

export default function CreateProposalDialog({ open, onClose, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    proposed_bridge: '',
    proposer_address: '',
    description: '',
    required_votes: 3,
  });

  const handleSubmit = () => {
    const deadline = new Date();
    deadline.setDate(deadline.getDate() + 7); // 7 days from now

    onSubmit({
      ...formData,
      proposal_id: `prop_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      status: 'active',
      votes_for: 0,
      votes_against: 0,
      executed: false,
      deadline: deadline.toISOString()
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Create Migration Proposal
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Proposed Bridge Address</Label>
            <Input
              placeholder="0x..."
              value={formData.proposed_bridge}
              onChange={(e) => setFormData({...formData, proposed_bridge: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
            <p className="text-xs text-gray-400">The bridge contract address for migration</p>
          </div>

          <div className="space-y-2">
            <Label>Proposer Address</Label>
            <Input
              placeholder="0x..."
              value={formData.proposer_address}
              onChange={(e) => setFormData({...formData, proposer_address: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              placeholder="Describe the migration proposal..."
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30 min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label>Required Votes</Label>
            <Input
              type="number"
              min="1"
              value={formData.required_votes}
              onChange={(e) => setFormData({...formData, required_votes: parseInt(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
            <p className="text-xs text-gray-400">Number of council votes needed to pass</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.proposed_bridge || !formData.proposer_address || !formData.description}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Creating...' : 'Create Proposal'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
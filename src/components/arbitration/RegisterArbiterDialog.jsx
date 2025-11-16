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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function RegisterArbiterDialog({ open, onClose, onSubmit, isLoading }) {
  const [formData, setFormData] = useState({
    arbiter_address: '',
    specialization: 'general',
    stake_amount: 1,
  });

  const handleSubmit = () => {
    onSubmit({
      ...formData,
      is_active: true,
      reputation: 100,
      total_cases: 0,
      correct_judgments: 0,
      total_earnings: 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100">
        <DialogHeader>
          <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Register as Arbiter
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Arbiter Address</Label>
            <Input
              placeholder="0x..."
              value={formData.arbiter_address}
              onChange={(e) => setFormData({...formData, arbiter_address: e.target.value})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
          </div>

          <div className="space-y-2">
            <Label>Specialization</Label>
            <Select
              value={formData.specialization}
              onValueChange={(value) => setFormData({...formData, specialization: value})}
            >
              <SelectTrigger className="bg-[#1a1a3e] border-purple-900/30">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text_tasks">Text Tasks</SelectItem>
                <SelectItem value="image_tasks">Image Tasks</SelectItem>
                <SelectItem value="data_tasks">Data Tasks</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Stake Amount (ETH)</Label>
            <Input
              type="number"
              step="0.1"
              min="1"
              value={formData.stake_amount}
              onChange={(e) => setFormData({...formData, stake_amount: parseFloat(e.target.value)})}
              className="bg-[#1a1a3e] border-purple-900/30"
            />
            <p className="text-xs text-gray-400">Minimum: 1 ETH</p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={isLoading || !formData.arbiter_address || formData.stake_amount < 1}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            {isLoading ? 'Registering...' : 'Register'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { ArrowRightLeft } from "lucide-react";

export default function MigrationForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    user_address: '',
    stake_amount: 0,
    tasks_completed: 0,
    reliability_score: 100,
    new_chain_address: '',
    migration_type: 'full',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      migration_time: new Date().toISOString(),
      migrated: false,
      status: 'pending'
    });
  };

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30">
      <CardHeader className="border-b border-purple-900/30">
        <CardTitle className="flex items-center gap-2 text-xl text-gray-100">
          <ArrowRightLeft className="w-5 h-5 text-purple-400" />
          Initiate Migration
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Current Address</Label>
              <Input
                placeholder="0x..."
                value={formData.user_address}
                onChange={(e) => setFormData({...formData, user_address: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>New Chain Address</Label>
              <Input
                placeholder="0x... (on new chain)"
                value={formData.new_chain_address}
                onChange={(e) => setFormData({...formData, new_chain_address: e.target.value})}
                className="bg-[#1a1a3e] border-purple-900/30"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Stake Amount (ETH)</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={formData.stake_amount}
                onChange={(e) => setFormData({...formData, stake_amount: parseFloat(e.target.value)})}
                className="bg-[#1a1a3e] border-purple-900/30"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Migration Type</Label>
              <Select
                value={formData.migration_type}
                onValueChange={(value) => setFormData({...formData, migration_type: value})}
              >
                <SelectTrigger className="bg-[#1a1a3e] border-purple-900/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full">Full Migration</SelectItem>
                  <SelectItem value="partial">Partial Migration</SelectItem>
                  <SelectItem value="stake_only">Stake Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Tasks Completed</Label>
              <Input
                type="number"
                min="0"
                value={formData.tasks_completed}
                onChange={(e) => setFormData({...formData, tasks_completed: parseInt(e.target.value)})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>

            <div className="space-y-2">
              <Label>Reliability Score</Label>
              <Input
                type="number"
                min="0"
                max="100"
                value={formData.reliability_score}
                onChange={(e) => setFormData({...formData, reliability_score: parseInt(e.target.value)})}
                className="bg-[#1a1a3e] border-purple-900/30"
              />
            </div>
          </div>

          <div className="bg-purple-500/10 border border-purple-500/30 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-300 mb-2">Migration Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-400">Type</p>
                <p className="text-gray-200 capitalize">{formData.migration_type}</p>
              </div>
              <div>
                <p className="text-gray-400">Stake</p>
                <p className="text-gray-200">{formData.stake_amount} ETH</p>
              </div>
              <div>
                <p className="text-gray-400">Tasks</p>
                <p className="text-gray-200">{formData.tasks_completed}</p>
              </div>
              <div>
                <p className="text-gray-400">Reliability</p>
                <p className="text-gray-200">{formData.reliability_score}%</p>
              </div>
            </div>
          </div>

          <Button 
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            <ArrowRightLeft className="w-4 h-4 mr-2" />
            Submit Migration Request
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
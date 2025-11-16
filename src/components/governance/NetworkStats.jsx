import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#a78bfa', '#22d3ee', '#4ade80', '#fb923c', '#f472b6'];

export default function NetworkStats({ workers, tasks, modules }) {
  const tasksByType = tasks.reduce((acc, task) => {
    acc[task.task_type] = (acc[task.task_type] || 0) + 1;
    return acc;
  }, {});

  const taskTypeData = Object.entries(tasksByType).map(([name, value]) => ({
    name: name.replace(/_/g, ' '),
    value
  }));

  const modulesByType = modules.reduce((acc, module) => {
    acc[module.module_type] = (acc[module.module_type] || 0) + 1;
    return {};
  }, {});

  const moduleTypeData = Object.entries(modulesByType).map(([name, value]) => ({
    name,
    value
  }));

  return (
    <Card className="bg-[#0f0f2e] border-purple-900/30">
      <CardHeader className="border-b border-purple-900/30">
        <CardTitle className="text-xl text-gray-100">Network Distribution</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-8">
          {taskTypeData.length > 0 && (
            <div>
              <h4 className="font-semibold text-gray-200 mb-4">Tasks by Type</h4>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={taskTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      border: '1px solid #4b5563',
                      borderRadius: '8px',
                      color: '#f3f4f6'
                    }} 
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-purple-900/30">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-400">{workers.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total Workers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-cyan-400">{tasks.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total Tasks</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-400">{modules.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total Modules</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
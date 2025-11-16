import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity } from "lucide-react";

export default function NetworkChart({ tasks }) {
  // Process tasks data for the last 7 days
  const data = React.useMemo(() => {
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.created_date).toISOString().split('T')[0];
        return taskDate === dateStr;
      });
      
      last7Days.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        tasks: dayTasks.length
      });
    }
    
    return last7Days;
  }, [tasks]);

  return (
    <Card className="glass-effect border-purple-900/30">
      <CardHeader className="border-b border-purple-900/20">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-gray-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-400" />
            Network Activity
          </CardTitle>
          <span className="text-sm text-gray-400">Last 7 days</span>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#a78bfa" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 85, 247, 0.1)" />
            <XAxis 
              dataKey="date" 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="#9ca3af"
              style={{ fontSize: '12px' }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'rgba(15, 15, 46, 0.9)',
                border: '1px solid rgba(168, 85, 247, 0.3)',
                borderRadius: '8px',
                backdropFilter: 'blur(10px)'
              }}
              labelStyle={{ color: '#e5e7eb' }}
            />
            <Area 
              type="monotone" 
              dataKey="tasks" 
              stroke="#a78bfa" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorTasks)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
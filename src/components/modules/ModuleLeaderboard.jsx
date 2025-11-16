import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, TrendingUp, Zap } from "lucide-react";

export default function ModuleLeaderboard({ modules }) {
  const topByEarnings = [...modules]
    .filter(m => m.is_active)
    .sort((a, b) => (b.total_earnings || 0) - (a.total_earnings || 0))
    .slice(0, 10);

  const topByRating = [...modules]
    .filter(m => m.is_active && m.total_ratings > 0)
    .sort((a, b) => {
      const avgA = (a.rating_score || 0) / (a.total_ratings || 1);
      const avgB = (b.rating_score || 0) / (b.total_ratings || 1);
      return avgB - avgA;
    })
    .slice(0, 10);

  const topByUsage = [...modules]
    .filter(m => m.is_active)
    .sort((a, b) => (b.total_usage || 0) - (a.total_usage || 0))
    .slice(0, 10);

  const medals = ['🥇', '🥈', '🥉'];

  const renderLeaderboard = (title, items, icon, valueKey, suffix = '') => (
    <Card className="bg-[#0f0f2e] border-purple-900/30">
      <CardHeader className="border-b border-purple-900/30">
        <CardTitle className="flex items-center gap-2 text-lg text-gray-100">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {items.length === 0 ? (
          <p className="text-center text-gray-400 py-8">No data yet</p>
        ) : (
          <div className="space-y-3">
            {items.map((module, index) => {
              let value;
              if (valueKey === 'rating') {
                value = ((module.rating_score || 0) / (module.total_ratings || 1)).toFixed(1);
              } else {
                value = module[valueKey] || 0;
              }

              return (
                <div 
                  key={module.id} 
                  className="flex items-center justify-between p-3 bg-purple-500/5 rounded-lg border border-purple-900/30 hover:border-purple-700/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl w-8">{medals[index] || `#${index + 1}`}</span>
                    <div>
                      <p className="font-medium text-gray-200">{module.module_name}</p>
                      <p className="text-xs text-gray-400">{module.module_type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-purple-400">{typeof value === 'number' ? value.toFixed(2) : value}{suffix}</p>
                    {valueKey === 'rating' && (
                      <p className="text-xs text-gray-500">({module.total_ratings} ratings)</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {renderLeaderboard(
        'Top Earners',
        topByEarnings,
        <TrendingUp className="w-5 h-5 text-green-400" />,
        'total_earnings',
        ' ETH'
      )}
      {renderLeaderboard(
        'Highest Rated',
        topByRating,
        <Star className="w-5 h-5 text-yellow-400" />,
        'rating',
        '/5'
      )}
      {renderLeaderboard(
        'Most Used',
        topByUsage,
        <Zap className="w-5 h-5 text-cyan-400" />,
        'total_usage',
        ' uses'
      )}
    </div>
  );
}
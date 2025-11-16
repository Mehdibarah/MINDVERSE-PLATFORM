import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Puzzle, Star, TrendingUp, Zap, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const moduleTypeColors = {
  preprocessing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  postprocessing: 'bg-green-500/20 text-green-400 border-green-500/30',
  validation: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  optimization: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  security: 'bg-red-500/20 text-red-400 border-red-500/30',
  analytics: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
};

export default function ModuleCard({ module, onRate }) {
  const [showDetails, setShowDetails] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);

  const avgRating = module.total_ratings > 0 
    ? (module.rating_score / module.total_ratings).toFixed(1)
    : 0;

  const colorClass = moduleTypeColors[module.module_type] || moduleTypeColors.analytics;

  const handleRate = () => {
    if (selectedRating > 0 && onRate) {
      onRate(selectedRating);
      setShowDetails(false);
      setSelectedRating(0);
    }
  };

  return (
    <>
      <Card 
        className="bg-[#0f0f2e] border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 cursor-pointer"
        onClick={() => setShowDetails(true)}
      >
        <CardHeader className="border-b border-purple-900/30">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${colorClass} rounded-xl flex items-center justify-center border`}>
                <Puzzle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-200">{module.module_name}</h3>
                <Badge className={`mt-1 ${colorClass} border-0 text-xs`}>
                  {module.module_type}
                </Badge>
              </div>
            </div>
            {module.is_active && (
              <Badge className="bg-green-500/20 text-green-400 border-0">
                Active
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-4 space-y-4">
          {module.description && (
            <p className="text-sm text-gray-400 line-clamp-2">{module.description}</p>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-400 mb-1">Fee</p>
              <p className="font-bold text-purple-400">{module.fee_percentage}%</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Rating</p>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <p className="font-bold text-yellow-400">{avgRating}</p>
                <span className="text-xs text-gray-500">({module.total_ratings || 0})</span>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Usage</p>
              <p className="font-bold text-cyan-400 flex items-center gap-1">
                <Zap className="w-3 h-3" />
                {module.total_usage || 0}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Earnings</p>
              <p className="font-bold text-green-400 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {(module.total_earnings || 0).toFixed(2)}
              </p>
            </div>
          </div>

          {module.supported_task_types && module.supported_task_types.length > 0 && (
            <div>
              <p className="text-xs text-gray-400 mb-2">Supported Tasks</p>
              <div className="flex flex-wrap gap-1">
                {module.supported_task_types.slice(0, 2).map((task, i) => (
                  <Badge key={i} variant="outline" className="text-xs border-purple-700/50 text-purple-300">
                    {task}
                  </Badge>
                ))}
                {module.supported_task_types.length > 2 && (
                  <Badge variant="outline" className="text-xs border-purple-700/50 text-purple-300">
                    +{module.supported_task_types.length - 2}
                  </Badge>
                )}
              </div>
            </div>
          )}

          <div className="pt-2 border-t border-purple-900/30">
            <p className="text-xs text-gray-400">Developer</p>
            <p className="text-xs text-gray-300 font-mono mt-1">
              {module.developer_address?.slice(0, 10)}...{module.developer_address?.slice(-8)}
            </p>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="bg-[#0f0f2e] border-purple-900/30 text-gray-100 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {module.module_name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div>
              <Badge className={`${colorClass} border-0`}>
                {module.module_type}
              </Badge>
              {module.is_active && (
                <Badge className="ml-2 bg-green-500/20 text-green-400 border-0">
                  Active
                </Badge>
              )}
            </div>

            {module.description && (
              <div>
                <h4 className="font-semibold text-gray-200 mb-2">Description</h4>
                <p className="text-gray-400">{module.description}</p>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-purple-500/10 p-4 rounded-lg border border-purple-500/30">
                <p className="text-xs text-gray-400 mb-1">Fee</p>
                <p className="font-bold text-purple-400 text-xl">{module.fee_percentage}%</p>
              </div>
              <div className="bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/30">
                <p className="text-xs text-gray-400 mb-1">Rating</p>
                <p className="font-bold text-yellow-400 text-xl flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400" />
                  {avgRating}
                </p>
              </div>
              <div className="bg-cyan-500/10 p-4 rounded-lg border border-cyan-500/30">
                <p className="text-xs text-gray-400 mb-1">Usage</p>
                <p className="font-bold text-cyan-400 text-xl">{module.total_usage || 0}</p>
              </div>
              <div className="bg-green-500/10 p-4 rounded-lg border border-green-500/30">
                <p className="text-xs text-gray-400 mb-1">Earnings</p>
                <p className="font-bold text-green-400 text-xl">{(module.total_earnings || 0).toFixed(1)}</p>
              </div>
            </div>

            {module.supported_task_types && module.supported_task_types.length > 0 && (
              <div>
                <h4 className="font-semibold text-gray-200 mb-2">Supported Task Types</h4>
                <div className="flex flex-wrap gap-2">
                  {module.supported_task_types.map((task, i) => (
                    <Badge key={i} variant="outline" className="border-purple-700/50 text-purple-300">
                      {task}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {module.api_endpoint && (
              <div>
                <h4 className="font-semibold text-gray-200 mb-2">API Endpoint</h4>
                <div className="flex items-center gap-2 bg-[#1a1a3e] p-3 rounded-lg border border-purple-900/30">
                  <code className="text-sm text-cyan-400 flex-1">{module.api_endpoint}</code>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            )}

            {onRate && (
              <div>
                <h4 className="font-semibold text-gray-200 mb-2">Rate this Module</h4>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSelectedRating(rating)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        className={`w-8 h-8 ${
                          rating <= selectedRating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                  <Button 
                    onClick={handleRate}
                    disabled={selectedRating === 0}
                    className="ml-4 bg-gradient-to-r from-purple-500 to-cyan-500"
                    size="sm"
                  >
                    Submit Rating
                  </Button>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
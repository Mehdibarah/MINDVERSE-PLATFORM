import React, { useState } from "react";
import { AIModule } from "@/api/entities";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ModuleCard from "../components/modules/ModuleCard";
import RegisterModuleDialog from "../components/modules/RegisterModuleDialog";
import ModuleLeaderboard from "../components/modules/ModuleLeaderboard";

export default function Modules() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  const queryClient = useQueryClient();

  const { data: modules = [], isLoading } = useQuery({
    queryKey: ["modules"],
    queryFn: () => AIModule.list("-total_earnings"),
  });

  const registerMutation = useMutation({
    mutationFn: (moduleData) => AIModule.create(moduleData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["modules"] });
      setShowRegister(false);
    },
  });

  const rateMutation = useMutation({
    mutationFn: ({ id, rating }) => {
      const module = modules.find((m) => m.id === id);
      const newTotalRatings = (module.total_ratings || 0) + 1;
      const newRatingScore =
        ((module.rating_score || 0) * (module.total_ratings || 0) + rating) /
        newTotalRatings;

      return AIModule.update(id, {
        rating_score: newRatingScore,
        total_ratings: newTotalRatings,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["modules"] });
    },
  });

  const filteredModules = modules.filter(
    (module) =>
      module.module_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      module.module_type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      module.developer_address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeModules = filteredModules.filter((m) => m.is_active);
  const inactiveModules = filteredModules.filter((m) => !m.is_active);

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              AI Modules
            </h1>
            <p className="text-gray-400">Modular AI components marketplace</p>
          </div>
          <Button
            onClick={() => setShowRegister(true)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Register Module
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search modules..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-[#0f0f2e] border-purple-900/30 text-gray-100"
          />
        </div>

        <Tabs defaultValue="active" className="w-full">
          <TabsList className="bg-[#0f0f2e] border border-purple-900/30">
            <TabsTrigger value="active">
              Active ({activeModules.length})
            </TabsTrigger>
            <TabsTrigger value="inactive">
              Inactive ({inactiveModules.length})
            </TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-80 bg-[#0f0f2e] border border-purple-900/30 rounded-xl animate-pulse"
                  />
                ))}
              </div>
            ) : activeModules.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400 text-lg">No active modules found</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeModules.map((module) => (
                  <ModuleCard
                    key={module.id}
                    module={module}
                    onRate={(rating) =>
                      rateMutation.mutate({ id: module.id, rating })
                    }
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="inactive" className="mt-6">
            {inactiveModules.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-400 text-lg">No inactive modules</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {inactiveModules.map((module) => (
                  <ModuleCard key={module.id} module={module} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="leaderboard" className="mt-6">
            <ModuleLeaderboard modules={modules} />
          </TabsContent>
        </Tabs>

        <RegisterModuleDialog
          open={showRegister}
          onClose={() => setShowRegister(false)}
          onSubmit={(data) => registerMutation.mutate(data)}
          isLoading={registerMutation.isPending}
        />
      </div>
    </div>
  );
}

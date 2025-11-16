import React, { useState } from "react";
import { HumanArbiter, ArbitrationCase } from "@/api/entities";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserPlus } from "lucide-react";
import ArbiterList from "../components/arbitration/ArbiterList";
import CaseList from "../components/arbitration/CaseList";
import RegisterArbiterDialog from "../components/arbitration/RegisterArbiterDialog";
import CreateCaseDialog from "../components/arbitration/CreateCaseDialog";

export default function Arbitration() {
  const [showRegisterArbiter, setShowRegisterArbiter] = useState(false);
  const [showCreateCase, setShowCreateCase] = useState(false);

  const queryClient = useQueryClient();

  const { data: arbiters = [], isLoading: arbitersLoading } = useQuery({
    queryKey: ["arbiters"],
    queryFn: () => HumanArbiter.list("-reputation"),
  });

  const { data: cases = [], isLoading: casesLoading } = useQuery({
    queryKey: ["cases"],
    queryFn: () => ArbitrationCase.list("-created_date"),
  });

  const registerArbiterMutation = useMutation({
    mutationFn: (data) => HumanArbiter.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["arbiters"] });
      setShowRegisterArbiter(false);
    },
  });

  const createCaseMutation = useMutation({
    mutationFn: (data) => ArbitrationCase.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cases"] });
      setShowCreateCase(false);
    },
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              Arbitration System
            </h1>
            <p className="text-gray-400">Human review and dispute resolution</p>
          </div>
          <Button
            onClick={() => setShowRegisterArbiter(true)}
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Register as Arbiter
          </Button>
        </div>

        <Tabs defaultValue="cases" className="w-full">
          <TabsList className="bg-[#0f0f2e] border border-purple-900/30">
            <TabsTrigger value="cases">Cases</TabsTrigger>
            <TabsTrigger value="arbiters">Arbiters</TabsTrigger>
          </TabsList>

          <TabsContent value="cases" className="mt-6">
            <div className="flex justify-end mb-4">
              <Button
                onClick={() => setShowCreateCase(true)}
                variant="outline"
                className="border-purple-700/50"
              >
                Create New Case
              </Button>
            </div>
            <CaseList cases={cases} isLoading={casesLoading} />
          </TabsContent>

          <TabsContent value="arbiters" className="mt-6">
            <ArbiterList arbiters={arbiters} isLoading={arbitersLoading} />
          </TabsContent>
        </Tabs>

        <RegisterArbiterDialog
          open={showRegisterArbiter}
          onClose={() => setShowRegisterArbiter(false)}
          onSubmit={(data) => registerArbiterMutation.mutate(data)}
          isLoading={registerArbiterMutation.isPending}
        />

        <CreateCaseDialog
          open={showCreateCase}
          onClose={() => setShowCreateCase(false)}
          onSubmit={(data) => createCaseMutation.mutate(data)}
          isLoading={createCaseMutation.isPending}
        />
      </div>
    </div>
  );
}

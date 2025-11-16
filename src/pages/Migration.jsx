import React, { useState } from "react";
import {
  Migration as MigrationEntity,
  MigrationProposal,
} from "@/api/entities";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { ArrowRightLeft, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MigrationForm from "../components/migration/MigrationForm";
import MigrationList from "../components/migration/MigrationList";
import ProposalList from "../components/migration/ProposalList";
import CreateProposalDialog from "../components/migration/CreateProposalDialog";

export default function Migration() {
  const [showCreateProposal, setShowCreateProposal] = useState(false);

  const queryClient = useQueryClient();

  const { data: migrations = [] } = useQuery({
    queryKey: ["migrations"],
    queryFn: () => MigrationEntity.list("-created_date"),
  });

  const { data: proposals = [] } = useQuery({
    queryKey: ["proposals"],
    queryFn: () => MigrationProposal.list("-created_date"),
  });

  const createMigrationMutation = useMutation({
    mutationFn: (data) => MigrationEntity.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["migrations"] });
    },
  });

  const createProposalMutation = useMutation({
    mutationFn: (data) => MigrationProposal.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals"] });
      setShowCreateProposal(false);
    },
  });

  const voteProposalMutation = useMutation({
    mutationFn: ({ id, voteFor }) => {
      const proposal = proposals.find((p) => p.id === id);
      return MigrationProposal.update(id, {
        votes_for: voteFor ? (proposal.votes_for || 0) + 1 : proposal.votes_for,
        votes_against: !voteFor
          ? (proposal.votes_against || 0) + 1
          : proposal.votes_against,
        status:
          (voteFor ? (proposal.votes_for || 0) + 1 : proposal.votes_for) >=
          (proposal.required_votes || 3)
            ? "passed"
            : proposal.status,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["proposals"] });
    },
  });

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
            Migration System
          </h1>
          <p className="text-gray-400">Cross-chain migration and governance</p>
        </div>

        <Alert className="bg-blue-500/10 border-blue-500/30">
          <AlertCircle className="h-4 w-4 text-blue-400" />
          <AlertDescription className="text-blue-300">
            Migration allows you to move your stake and reputation to another
            chain. Proposals must be approved by the council before migration is
            enabled.
          </AlertDescription>
        </Alert>

        <Tabs defaultValue="migrate" className="w-full">
          <TabsList className="bg-[#0f0f2e] border border-purple-900/30">
            <TabsTrigger value="migrate">Migrate</TabsTrigger>
            <TabsTrigger value="proposals">
              Proposals ({proposals.filter((p) => p.status === "active").length}
              )
            </TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="migrate" className="mt-6">
            <MigrationForm
              onSubmit={(data) => createMigrationMutation.mutate(data)}
            />
          </TabsContent>

          <TabsContent value="proposals" className="mt-6">
            <div className="flex justify-end mb-4">
              <Button
                onClick={() => setShowCreateProposal(true)}
                variant="outline"
                className="border-purple-700/50"
              >
                Create Proposal
              </Button>
            </div>
            <ProposalList
              proposals={proposals}
              onVote={(id, voteFor) =>
                voteProposalMutation.mutate({ id, voteFor })
              }
            />
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <MigrationList migrations={migrations} />
          </TabsContent>
        </Tabs>

        <CreateProposalDialog
          open={showCreateProposal}
          onClose={() => setShowCreateProposal(false)}
          onSubmit={(data) => createProposalMutation.mutate(data)}
          isLoading={createProposalMutation.isPending}
        />
      </div>
    </div>
  );
}

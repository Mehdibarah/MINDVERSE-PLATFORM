import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import CaseCard from "./CaseCard";

export default function CaseList({ cases, isLoading }) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-48 bg-[#0f0f2e] border border-purple-900/30 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (cases.length === 0) {
    return (
      <Card className="bg-[#0f0f2e] border-purple-900/30">
        <CardContent className="p-16 text-center">
          <p className="text-gray-400 text-lg">No arbitration cases yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {cases.map((caseItem) => (
        <CaseCard key={caseItem.id} caseItem={caseItem} />
      ))}
    </div>
  );
}
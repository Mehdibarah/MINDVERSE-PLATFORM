import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import ArbiterCard from "./ArbiterCard";

export default function ArbiterList({ arbiters, isLoading }) {
  if (isLoading) {
    return (
      <div className="grid md:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-56 bg-[#0f0f2e] border border-purple-900/30 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (arbiters.length === 0) {
    return (
      <Card className="bg-[#0f0f2e] border-purple-900/30">
        <CardContent className="p-16 text-center">
          <p className="text-gray-400 text-lg">No arbiters registered yet</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {arbiters.map((arbiter) => (
        <ArbiterCard key={arbiter.id} arbiter={arbiter} />
      ))}
    </div>
  );
}
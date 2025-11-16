import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Download,
  Share2,
  ExternalLink,
  FileText,
  Code,
  Settings,
  Zap,
  Github,
} from "lucide-react";
import { createPageUrl } from "@/utils";

export default function Whitepaper() {
  return (
    <div className="min-h-screen p-4 md:p-8" dir="ltr">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6 py-8">
          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-6 py-3 text-lg">
            <BookOpen className="w-5 h-5 mr-2 inline" />
            Technical Whitepaper Version 1.0.0
          </Badge>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              MindVerse
            </h1>
            <p className="text-2xl md:text-3xl text-gray-200 font-semibold">
              A Global Decentralized AI Network
            </p>
            <p className="text-xl text-purple-300 italic">"Ethereum for AI!"</p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-6">
            <Button
              variant="outline"
              className="border-purple-500/50 text-purple-300"
              disabled
            >
              <Download className="w-5 h-5 mr-2" />
              Download PDF (Coming Soon)
            </Button>
            <Button
              variant="outline"
              className="border-purple-500/50 text-purple-300"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Abstract */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text text-center">
              Abstract
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-300 space-y-4 text-center">
            <p className="text-2xl font-bold text-purple-300">
              Global AI - MindVerse
            </p>
            <p className="text-xl leading-relaxed">
              Just as Ethereum is a "decentralized global computer" for running
              applications,
              <span className="text-cyan-400 font-semibold"> MindVerse </span>
              is a "decentralized global brain" for artificial intelligence.
            </p>
          </CardContent>
        </Card>

        {/* Section 1: Introduction */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              1. Introduction
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Comparison */}
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                1.1 Simple Comparison
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-500/50">
                      <th className="p-4 text-purple-400 text-lg text-left">
                        Ethereum
                      </th>
                      <th className="p-4 text-cyan-400 text-lg text-left">
                        MindVerse
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-300">
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">
                        ⛓️ Smart contract execution worldwide
                      </td>
                      <td className="p-4">🧠 AI model execution worldwide</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">👨‍💻 Developers build dApps</td>
                      <td className="p-4">👨‍💻 Developers build AI modules</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">🔗 Network of nodes</td>
                      <td className="p-4">🔗 Network of "digital neurons"</td>
                    </tr>
                    <tr className="hover:bg-purple-500/5">
                      <td className="p-4">💰 Works with ETH</td>
                      <td className="p-4">💰 Works with IDN token</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Problems & Solutions */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-red-500/10 border border-red-500/30">
                <h3 className="text-xl font-bold text-red-400 mb-4">
                  1.2 Current Problem
                </h3>
                <p className="text-gray-300 mb-3">
                  Contemporary AI is controlled by a few large tech companies:
                </p>
                <ul className="text-gray-300 space-y-2 list-disc list-inside">
                  <li>🏢 Power concentration</li>
                  <li>💰 High costs</li>
                  <li>🔒 Lack of transparency</li>
                  <li>⚠️ Censorship possibility</li>
                </ul>
              </div>

              <div className="p-6 rounded-xl bg-green-500/10 border border-green-500/30">
                <h3 className="text-xl font-bold text-green-400 mb-4">
                  1.3 Our Solution
                </h3>
                <p className="text-gray-300 mb-3">
                  Creating a decentralized network of AI nodes:
                </p>
                <ul className="text-gray-300 space-y-2 list-disc list-inside">
                  <li>✅ Decentralized and open</li>
                  <li>✅ Transparent and verifiable</li>
                  <li>✅ Fair pricing</li>
                  <li>✅ Censorship-resistant</li>
                </ul>
              </div>
            </div>

            {/* Philosophy */}
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                1.4 Design Philosophy
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <h4 className="font-bold text-purple-300 mb-2">
                    Decentralized
                  </h4>
                  <p className="text-sm text-gray-400">
                    No central entity controls the network
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <h4 className="font-bold text-cyan-300 mb-2">Open</h4>
                  <p className="text-sm text-gray-400">
                    Anyone can join and use the network
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h4 className="font-bold text-green-300 mb-2">Transparent</h4>
                  <p className="text-sm text-gray-400">
                    All operations are verifiable on-chain
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <h4 className="font-bold text-orange-300 mb-2">Economic</h4>
                  <p className="text-sm text-gray-400">
                    Fair costs and participatory revenue model
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 2: Architecture */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              2. Protocol Architecture
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                2.1 Network Layers
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <h4 className="text-xl font-bold text-purple-300 mb-2">
                    Base Layer
                  </h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Ethereum blockchain: for security and governance</li>
                    <li>Smart contracts: network state management</li>
                    <li>IDN token: native network asset</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <h4 className="text-xl font-bold text-cyan-300 mb-2">
                    Execution Layer
                  </h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>AI node network: AI model execution</li>
                    <li>Task distribution system: optimal task allocation</li>
                    <li>
                      Resource management: memory and processing allocation
                    </li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h4 className="text-xl font-bold text-green-300 mb-2">
                    Service Layer
                  </h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>AI modules: specialized AI services</li>
                    <li>APIs: programming interfaces</li>
                    <li>Application platforms: such as MindVaultIP</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                2.2 Core Components
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <h4 className="font-bold text-purple-300 mb-2">
                    Task Registry
                  </h4>
                  <p className="text-sm text-gray-400">
                    Registration and tracking of all AI tasks in the network
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <h4 className="font-bold text-cyan-300 mb-2">Worker Pool</h4>
                  <p className="text-sm text-gray-400">
                    Management of active nodes and their resources
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h4 className="font-bold text-green-300 mb-2">
                    Module Marketplace
                  </h4>
                  <p className="text-sm text-gray-400">
                    Marketplace for composable AI modules
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <h4 className="font-bold text-orange-300 mb-2">
                    Payment System
                  </h4>
                  <p className="text-sm text-gray-400">
                    Automatic payment and reward distribution system
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 3: How It Works */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              3. How It Works
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                3.1 How It Works in MindVaultIP?
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="mb-3">When you register an idea:</p>
                <ol className="space-y-2 list-decimal list-inside">
                  <li>Your idea is sent to the MindVerse network</li>
                  <li>Dozens of AI modules from around the world analyze it</li>
                  <li>Results are collected in a decentralized manner</li>
                  <li>The final analysis is displayed to you</li>
                </ol>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                3.2 Benefits of This System
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                  <h4 className="font-bold text-red-400 mb-3">Before:</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>❌ AI limited to centralized servers</li>
                    <li>❌ Censorship and control possibility</li>
                    <li>❌ High costs</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h4 className="font-bold text-green-400 mb-3">After:</h4>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>✅ AI from around the world</li>
                    <li>✅ Transparent and censorship-resistant</li>
                    <li>✅ Affordable costs</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 4: Consensus */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              4. Consensus and Execution Protocol
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                4.1 Proof of Useful AI Work (PoUAW)
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 mb-4">
                <p className="font-bold text-purple-300 mb-2">
                  Worker Selection Mechanism
                </p>
                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-sm">
                  {`Score_worker = α × Reliability + β × Specialization + γ × Stake + δ × Performance`}
                </pre>
              </div>
              <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                <p className="font-bold text-cyan-300 mb-2">
                  Scoring Parameters:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>Reliability</strong>: Percentage of successful tasks
                  </li>
                  <li>
                    <strong>Specialization</strong>: Expertise in specific task
                    types
                  </li>
                  <li>
                    <strong>Stake</strong>: Amount of staked tokens
                  </li>
                  <li>
                    <strong>Performance</strong>: Speed and accuracy of
                    execution
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                4.2 Proof of Execution
              </h3>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                <p className="mb-3">Each successful execution must include:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>Input Hash</strong>: Hash of input data
                  </li>
                  <li>
                    <strong>Output Hash</strong>: Hash of output results
                  </li>
                  <li>
                    <strong>Model Hash</strong>: Hash of used model
                  </li>
                  <li>
                    <strong>Computation Proof</strong>: Computational proof
                  </li>
                  <li>
                    <strong>Digital Signature</strong>: Worker signature
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 5: Tokenomics */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              5. Token Economics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.1 IDN Token - Network Fuel
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="mb-3">
                  Just as Ethereum works with Gas, MindVerse works with IDN
                  token:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Payment for analysis costs</li>
                  <li>Rewards to developers</li>
                  <li>Network governance</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.2 IDN Token Specifications
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 space-y-2">
                <p>
                  <span className="font-bold">Name:</span> Ideon Cerebrum (IDN)
                </p>
                <p>
                  <span className="font-bold">Standard:</span> ERC-20
                </p>
                <p>
                  <span className="font-bold">Total Supply:</span> 85,000,000
                  IDN
                </p>
                <p>
                  <span className="font-bold">Decimals:</span> 18
                </p>
                <p>
                  <span className="font-bold">Annual Inflation:</span> 2%
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.3 Initial Distribution
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-500/50">
                      <th className="p-4 text-purple-400 text-left">
                        Category
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Percentage
                      </th>
                      <th className="p-4 text-purple-400 text-left">Amount</th>
                      <th className="p-4 text-purple-400 text-left">
                        Vesting Period
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Community & Rewards</td>
                      <td className="p-4">40%</td>
                      <td className="p-4">34,000,000</td>
                      <td className="p-4">25% immediate, rest 24 months</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Developers</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">17,000,000</td>
                      <td className="p-4">12 months linear</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Founders</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">8,500,000</td>
                      <td className="p-4">36 months linear</td>
                    </tr>
                    <tr className="hover:bg-purple-500/5">
                      <td className="p-4">Network Treasury</td>
                      <td className="p-4">30%</td>
                      <td className="p-4">25,500,000</td>
                      <td className="p-4">Under community governance</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.4 Pricing Model
              </h3>
              <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30 mb-4">
                <p className="font-bold text-cyan-300 mb-2">
                  Task Cost Formula:
                </p>
                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-sm">
                  {`Cost_task = Base_fee + (Compute_units × Compute_price) + (Data_size × Data_price) + Σ(Module_fees)`}
                </pre>
              </div>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="font-bold text-purple-300 mb-2">Parameters:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>Base_fee</strong>: 0.0006 ETH
                  </li>
                  <li>
                    <strong>Compute_price</strong>: 0.0001 IDN per unit
                  </li>
                  <li>
                    <strong>Data_price</strong>: 0.00001 IDN per KB
                  </li>
                  <li>
                    <strong>Module_fees</strong>: 1-20% of base cost
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.5 Revenue Distribution
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-500/50">
                      <th className="p-4 text-purple-400 text-left">
                        Category
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Percentage
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Description
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">AI Workers</td>
                      <td className="p-4">60%</td>
                      <td className="p-4">Task execution rewards</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Module Developers</td>
                      <td className="p-4">20%</td>
                      <td className="p-4">Module fees</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Network Treasury</td>
                      <td className="p-4">10%</td>
                      <td className="p-4">Development and operations</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Insurance & Security</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">Insurance fund</td>
                    </tr>
                    <tr className="hover:bg-purple-500/5">
                      <td className="p-4">Governance Rewards</td>
                      <td className="p-4">5%</td>
                      <td className="p-4">Governance participation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.6 Inflation Model and New Token Generation
              </h3>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 mb-4">
                <p className="font-bold text-green-300 mb-3">
                  Dynamic Inflation Mechanism
                </p>
                <ul className="space-y-2 list-disc list-inside mb-4">
                  <li>
                    <strong>Base Inflation</strong>: 2% annually
                  </li>
                  <li>
                    <strong>Inflation Range</strong>: 1% to 8% based on network
                    usage
                  </li>
                  <li>
                    <strong>Periodic Adjustment</strong>: Every 3 months by DAO
                  </li>
                  <li>
                    <strong>Maximum Annual Inflation</strong>: 10% (hard cap)
                  </li>
                </ul>
                <p className="font-bold text-green-300 mb-2">
                  Inflation Formula:
                </p>
                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-sm mb-4">
                  {`Inflation_Rate = 1% + (Network_Utilization × 0.05)
New_Tokens = Total_Supply × Inflation_Rate`}
                </pre>
                <p className="font-bold text-green-300 mb-2">
                  New Token Distribution:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>60%</strong>: Staking rewards to AI workers
                  </li>
                  <li>
                    <strong>25%</strong>: Ecosystem development
                  </li>
                  <li>
                    <strong>15%</strong>: Network treasury
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                5.7 Sample Growth Scenarios
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-500/50">
                      <th className="p-4 text-purple-400 text-left">Year</th>
                      <th className="p-4 text-purple-400 text-left">
                        Initial Tokens
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Inflation
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        New Tokens
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Total Tokens
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">1</td>
                      <td className="p-4">85,000,000</td>
                      <td className="p-4">3%</td>
                      <td className="p-4">2,550,000</td>
                      <td className="p-4">87,550,000</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">2</td>
                      <td className="p-4">87,550,000</td>
                      <td className="p-4">2.5%</td>
                      <td className="p-4">2,188,750</td>
                      <td className="p-4">89,738,750</td>
                    </tr>
                    <tr className="hover:bg-purple-500/5">
                      <td className="p-4">3</td>
                      <td className="p-4">89,738,750</td>
                      <td className="p-4">2%</td>
                      <td className="p-4">1,794,775</td>
                      <td className="p-4">91,533,525</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 6: Governance */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              6. Governance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                6.1 Decentralized Governance System
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 mb-4">
                <p className="font-bold text-purple-300 mb-2">
                  MindVerse Improvement Proposals (MVIPs)
                </p>
                <ul className="space-y-2 list-disc list-inside mb-4">
                  <li>
                    <strong>MVIP-1</strong>: Technical proposals
                  </li>
                  <li>
                    <strong>MVIP-2</strong>: Economic proposals
                  </li>
                  <li>
                    <strong>MVIP-3</strong>: Governance proposals
                  </li>
                </ul>
                <p className="font-bold text-purple-300 mb-2">
                  Voting Mechanism
                </p>
                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-sm">
                  {`Voting_power = min(√IDN_balance, 1000) × Reputation_multiplier`}
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                6.2 Treasury Management
              </h3>
              <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                <p className="mb-3">
                  The network treasury is managed by a DAO that:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Funds development projects</li>
                  <li>Manages liquidity</li>
                  <li>Invests in the ecosystem</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                6.3 Inflation and Token Supply Management
              </h3>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                <p className="font-bold text-green-300 mb-2">
                  Decentralized Control
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Quarterly voting for inflation rate</li>
                  <li>Quarterly reports published</li>
                  <li>Public audit of minting contracts</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 7: Security */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              7. Security and Privacy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                7.1 Data Protection
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong>End-to-End Encryption</strong>: All data is
                    encrypted
                  </li>
                  <li>
                    <strong>Zero-Knowledge Proofs</strong>: For confidentiality
                  </li>
                  <li>
                    <strong>Federated Learning</strong>: Training without
                    sharing raw data
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                7.2 Attack Resistance
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                  <p className="font-bold text-red-300 mb-2">
                    Sybil Attack Prevention
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Staking requirement for workers</li>
                    <li>Registration fee</li>
                    <li>Performance-based reputation system</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <p className="font-bold text-orange-300 mb-2">
                    Collusion Detection
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Behavioral pattern monitoring</li>
                    <li>Reporting system</li>
                    <li>Penalties for malicious behavior</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 8: Technical */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              8. Technical Specifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                8.1 Smart Contracts
              </h3>
              <div className="space-y-4">
                <div>
                  <p className="font-bold text-purple-300 mb-2">
                    TaskRegistry.sol
                  </p>
                  <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                    {`struct AITask {
    string taskId;
    string taskType;
    address requester;
    uint256 bounty;
    address assignedWorker;
    TaskStatus status;
    uint256 createdAt;
    uint256 timeout;
}`}
                  </pre>
                </div>
                <div>
                  <p className="font-bold text-cyan-300 mb-2">
                    WorkerManagement.sol
                  </p>
                  <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                    {`struct AIWorker {
    address workerAddress;
    string[] modelTypes;
    string[] supportedTasks;
    uint256 stake;
    uint256 reliability;
    bool isActive;
    uint256 lastHeartbeat;
}`}
                  </pre>
                </div>
                <div>
                  <p className="font-bold text-green-300 mb-2">
                    InflationManager.sol
                  </p>
                  <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                    {`contract InflationManager {
    uint256 public inflationRate;
    uint256 public lastAdjustment;
    
    function calculateInflation() public view returns (uint256) {
        uint256 utilization = getNetworkUtilization();
        return 1e16 + (utilization * 5e14);
    }
}`}
                  </pre>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                8.2 Network Standards
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="font-bold text-purple-300 mb-2">
                  AI Model Interface Standard
                </p>
                <pre className="bg-black/30 p-4 rounded-lg overflow-x-auto text-xs">
                  {`interface IAIModule {
    function executeTask(string memory taskType, string memory input) 
        external returns (string memory);
    function getModuleFee() external view returns (uint256);
    function version() external view returns (string memory);
}`}
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 9: Roadmap */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              9. Detailed Execution Roadmap
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <h3 className="text-xl font-bold text-purple-300 mb-3">
                Phase 1: Genesis (Nov 2025)
              </h3>
              <ul className="space-y-2 list-disc list-inside mb-3">
                <li>Development of core smart contracts</li>
                <li>Public testnet launch</li>
                <li>Onboarding 50 initial developers</li>
                <li>Launch of first 10 AI nodes</li>
                <li>Initial token offering (IDO)</li>
              </ul>
              <p className="text-sm text-gray-400">
                <span className="font-bold">Success Metrics:</span> 100+ users,
                10+ AI modules, 50 daily tasks
              </p>
            </div>

            <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
              <h3 className="text-xl font-bold text-cyan-300 mb-3">
                Phase 2: Growth (Q1 2026)
              </h3>
              <ul className="space-y-2 list-disc list-inside mb-3">
                <li>Full integration with MindVaultIP</li>
                <li>Module marketplace launch</li>
                <li>Full PoUAW implementation</li>
                <li>10,000 active users</li>
                <li>Initial DAO launch</li>
              </ul>
              <p className="text-sm text-gray-400">
                <span className="font-bold">Success Metrics:</span> 1,000+ daily
                tasks, 100+ nodes, $1M+ TVL
              </p>
            </div>

            <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
              <h3 className="text-xl font-bold text-green-300 mb-3">
                Phase 3: Maturity (Q2 2027)
              </h3>
              <ul className="space-y-2 list-disc list-inside mb-3">
                <li>Full DAO governance implementation</li>
                <li>Multi-chain expansion (Polygon, Arbitrum)</li>
                <li>Specialized branch launch</li>
                <li>50,000 active users</li>
              </ul>
              <p className="text-sm text-gray-400">
                <span className="font-bold">Success Metrics:</span> 10,000+
                daily tasks, 500+ nodes, $10M+ TVL
              </p>
            </div>

            <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
              <h3 className="text-xl font-bold text-orange-300 mb-3">
                Phase 4: Dominance (2027+)
              </h3>
              <ul className="space-y-2 list-disc list-inside mb-3">
                <li>Network construction in 2026</li>
                <li>Industry standard for decentralized AI</li>
                <li>Ecosystem with 100+ dependent projects</li>
                <li>500,000 active users</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Section 10: Market Analysis */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              10. Market Analysis and User Acquisition Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                10.1 Market Size
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 mb-4">
                <p className="font-bold text-purple-300 mb-2">
                  Global AI Market:
                </p>
                <ul className="space-y-2 list-disc list-inside mb-4">
                  <li>
                    <strong>2025</strong>: $1.5 trillion
                  </li>
                  <li>
                    <strong>2030</strong>: $15.7 trillion (forecast)
                  </li>
                </ul>
                <p className="font-bold text-purple-300 mb-2">
                  Initial Target Market:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>AI developers: 25+ million people</li>
                  <li>Technology companies: 100,000+ companies</li>
                  <li>Blockchain projects: 5,000+ projects</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                10.3 Competitive Analysis
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-purple-500/50">
                      <th className="p-4 text-purple-400 text-left">Feature</th>
                      <th className="p-4 text-purple-400 text-left">
                        MindVerse
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        Centralized (OpenAI)
                      </th>
                      <th className="p-4 text-purple-400 text-left">
                        DeAI Competitors
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Decentralized</td>
                      <td className="p-4">✅</td>
                      <td className="p-4">❌</td>
                      <td className="p-4">⚠️</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Transparent</td>
                      <td className="p-4">✅</td>
                      <td className="p-4">❌</td>
                      <td className="p-4">⚠️</td>
                    </tr>
                    <tr className="border-b border-purple-900/30 hover:bg-purple-500/5">
                      <td className="p-4">Cost</td>
                      <td className="p-4">Low</td>
                      <td className="p-4">High</td>
                      <td className="p-4">Medium</td>
                    </tr>
                    <tr className="hover:bg-purple-500/5">
                      <td className="p-4">Composability</td>
                      <td className="p-4">High</td>
                      <td className="p-4">Low</td>
                      <td className="p-4">Medium</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 11: Advanced Security */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              11. Advanced Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                11.2 Security Contracts
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                  <p className="font-bold text-red-300 mb-2">
                    Slashing Conditions:
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Non-responsiveness: 5% stake</li>
                    <li>Malicious results: 25% stake</li>
                    <li>Proven collusion: 100% stake</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <p className="font-bold text-green-300 mb-2">
                    Insurance Fund:
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Reserve 5% of all fees</li>
                    <li>User compensation</li>
                    <li>Systemic risk coverage</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 12: Risks */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              12. Risks and Challenges
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                <h4 className="font-bold text-red-300 mb-2">Technical Risks</h4>
                <ul className="space-y-2 list-disc list-inside text-sm">
                  <li>Scalability</li>
                  <li>Transaction costs</li>
                  <li>Service quality</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30">
                <h4 className="font-bold text-orange-300 mb-2">
                  Economic Risks
                </h4>
                <ul className="space-y-2 list-disc list-inside text-sm">
                  <li>Price volatility</li>
                  <li>Node attraction</li>
                  <li>Liquidity</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <h4 className="font-bold text-yellow-300 mb-2">Legal Risks</h4>
                <ul className="space-y-2 list-disc list-inside text-sm">
                  <li>Compliance</li>
                  <li>Privacy</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 14: Audit Program */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              14. Audit Program and Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                14.1 Independent Audit Program
              </h3>
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="font-bold text-purple-300 mb-2">
                  Phase 1: Pre-Mainnet Launch
                </p>
                <ul className="space-y-2 list-disc list-inside mb-4">
                  <li>Trail of Bits - Smart contract audit</li>
                  <li>CertiK - Full security audit</li>
                  <li>OpenZeppelin - Standards audit</li>
                </ul>
                <p className="font-bold text-purple-300 mb-2">
                  Phase 2: Periodic Audits
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Quarterly security reviews</li>
                  <li>Monthly penetration testing</li>
                  <li>Bug Bounty program with $2M budget</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 15: Community Development */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              15. Community Development Program
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div>
              <h3 className="text-2xl font-bold text-purple-400 mb-4">
                15.1 Incentive Programs
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <p className="font-bold text-purple-300 mb-2">
                    Ambassador Program:
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>100 technical ambassadors worldwide</li>
                    <li>Monthly stipend of 2000 IDN</li>
                    <li>Dedicated training and support</li>
                  </ul>
                </div>
                <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                  <p className="font-bold text-cyan-300 mb-2">
                    Quarterly Hackathons:
                  </p>
                  <ul className="space-y-2 list-disc list-inside text-sm">
                    <li>Total prize of 500,000 IDN</li>
                    <li>Mentorship by core developers</li>
                    <li>Chance to join the team</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 16: Success Metrics */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              16. Long-term Success Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-gray-300">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <h4 className="font-bold text-purple-300 mb-3">Year 1:</h4>
                <ul className="space-y-2 list-disc list-inside text-sm">
                  <li>10,000+ active developers</li>
                  <li>500+ AI nodes</li>
                  <li>100,000+ monthly tasks</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                <h4 className="font-bold text-cyan-300 mb-3">Year 3:</h4>
                <ul className="space-y-2 list-disc list-inside text-sm">
                  <li>100,000+ developers</li>
                  <li>5,000+ AI nodes</li>
                  <li>10+ million monthly tasks</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Section 17: Future Work */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-3xl gradient-text">
              17. Future Work
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-300">
            <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <ul className="space-y-2 list-disc list-inside">
                <li>Development of Virtual AI Machine (VAIM)</li>
                <li>Implementation of ZK-proofs for privacy</li>
                <li>Integration with other chains</li>
                <li>Development of industry standards</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Conclusion */}
        <Card className="glass-effect border-purple-500/50">
          <CardContent className="p-12 text-center space-y-6">
            <h2 className="text-4xl font-bold gradient-text">18. Conclusion</h2>
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              MindVerse is a foundational protocol for decentralized AI that
              liberates AI power from monopolies and makes it accessible to
              everyone. By combining blockchain technology and artificial
              intelligence, MindVerse creates infrastructure that is
              transparent, fair, and censorship-resistant.
            </p>
            <div className="p-6 rounded-xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/50">
              <p className="text-2xl font-bold text-purple-300 italic">
                "The future of AI is decentralized - and that future starts
                here."
              </p>
            </div>
            <div className="pt-8 space-y-3 text-gray-400">
              <p className="text-lg">📅 Release Date: November 2025</p>
              <p>Version: 1.0.0</p>
              <p>Authors: MindVerse Development Team</p>
              <div className="pt-6 flex flex-wrap justify-center gap-6 text-sm">
                <span className="flex items-center gap-2">
                  🌐 mindversechain.org
                </span>
                <Link
                  to={createPageUrl("Documentation")}
                  className="flex items-center gap-2 hover:text-purple-400 transition-colors"
                >
                  📖 Full Documentation
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Links Section */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-2xl gradient-text text-center">
              🔗 Quick Access
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {/* For Investors */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-purple-300">
                  👨‍💼 Investors & General Users
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>
                    <Link
                      to={createPageUrl("Whitepaper")}
                      className="hover:text-purple-400 transition-colors flex items-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Public Whitepaper
                    </Link>
                  </li>
                  <li className="text-gray-500">📊 Roadmap (Coming Soon)</li>
                  <li className="text-gray-500">
                    💬 Community Forum (Coming Soon)
                  </li>
                </ul>
              </div>

              {/* For Developers */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-cyan-300">
                  👨‍💻 Developers & Technical Users
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>
                    <Link
                      to={createPageUrl("Documentation")}
                      className="hover:text-cyan-400 transition-colors flex items-center gap-2"
                    >
                      <Settings className="w-4 h-4" />
                      Technical Whitepaper
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={createPageUrl("Documentation")}
                      className="hover:text-cyan-400 transition-colors flex items-center gap-2"
                    >
                      <Zap className="w-4 h-4" />
                      API Reference
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={createPageUrl("Documentation")}
                      className="hover:text-cyan-400 transition-colors flex items-center gap-2"
                    >
                      <Code className="w-4 h-4" />
                      Quick Start Guide
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://github.com/mindverse"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-400 transition-colors flex items-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repositories
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                  <li className="text-gray-500">
                    🔒 Audit Reports (Coming Soon)
                  </li>
                </ul>
              </div>

              {/* For Business Partners */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-green-300">
                  🏥 Business Partners
                </h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="text-gray-500">
                    📚 Integration Guides (Coming Soon)
                  </li>
                  <li className="text-gray-500">
                    🎯 Use Case Examples (Coming Soon)
                  </li>
                  <li className="text-gray-500">
                    📞 Technical Support (Coming Soon)
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <style>{`
        .glass-effect {
          background: rgba(15, 15, 46, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #a78bfa 0%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
      `}</style>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Code,
  FileText,
  Github,
  Users,
  Shield,
  Zap,
  Settings,
  ExternalLink,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Documentation() {
  const createPageUrl = (page) => {
    return `/${page.toLowerCase()}`;
  };

  return (
    <div className="min-h-screen p-4 md:p-8" dir="ltr">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6 py-8">
          <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-6 py-3 text-lg">
            <BookOpen className="w-5 h-5 mr-2 inline" />
            Documentation Hub
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            MindVerse Documentation
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            Complete documentation for developers, investors, and business
            partners
          </p>
        </div>

        {/* For General Public */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-purple-400" />
            <h2 className="text-3xl font-bold gradient-text">
              For General Public
            </h2>
          </div>
          <Card className="glass-effect border-purple-900/30">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-3">
                <FileText className="w-6 h-6 text-purple-400" />
                Public Whitepaper
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-300">
                A comprehensive overview of MindVerse for investors, users, and
                general audience. Covers concepts, vision, architecture, token
                economics, and roadmap.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to={createPageUrl("Whitepaper")}>
                  <Button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Read Whitepaper
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="border-purple-500/50 text-purple-300"
                  disabled
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF (Coming Soon)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* For Developers */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Code className="w-6 h-6 text-cyan-400" />
            <h2 className="text-3xl font-bold gradient-text">
              For Developers & Technical Users
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Technical Whitepaper */}
            <Card className="glass-effect border-purple-900/30">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <Settings className="w-5 h-5 text-cyan-400" />
                  Technical Whitepaper
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">
                  Detailed technical documentation including architecture, smart
                  contracts, protocols, and security model.
                </p>
                <Link to={createPageUrl("TechnicalWhitepaper")}>
                  <Button
                    variant="outline"
                    className="w-full border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/10"
                  >
                    Read Technical Docs
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* API Reference */}
            <Card className="glass-effect border-purple-900/30">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <Zap className="w-5 h-5 text-green-400" />
                  API Reference
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">
                  Complete REST API documentation with examples for JavaScript
                  and Python.
                </p>
                <Link to={createPageUrl("APIReference")}>
                  <Button
                    variant="outline"
                    className="w-full border-green-500/50 text-green-300 hover:bg-green-500/10"
                  >
                    View API Docs
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Start Guide */}
            <Card className="glass-effect border-purple-900/30">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Quick Start Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">
                  Get started with MindVerse in 5 minutes. Step-by-step guide
                  with code examples.
                </p>
                <Link to={createPageUrl("QuickStart")}>
                  <Button
                    variant="outline"
                    className="w-full border-yellow-500/50 text-yellow-300 hover:bg-yellow-500/10"
                  >
                    Start Building
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Audit Reports */}
            <Card className="glass-effect border-purple-900/30">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-3">
                  <Shield className="w-5 h-5 text-red-400" />
                  Audit Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">
                  Security audits from Trail of Bits, CertiK, and OpenZeppelin.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-red-500/50 text-red-300 hover:bg-red-500/10"
                  disabled
                >
                  Coming Soon
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* For Business Partners */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-green-400" />
            <h2 className="text-3xl font-bold gradient-text">
              For Business Partners
            </h2>
          </div>
          <Card className="glass-effect border-purple-900/30">
            <CardContent className="p-6 space-y-4">
              <p className="text-gray-300">
                Integration guides and use case examples for businesses looking
                to integrate MindVerse into their operations.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                  <h3 className="font-bold text-green-300 mb-2">
                    Integration Guides
                  </h3>
                  <p className="text-sm text-gray-400">
                    Step-by-step guides for integrating MindVerse into your
                    platform
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <h3 className="font-bold text-blue-300 mb-2">
                    Use Case Examples
                  </h3>
                  <p className="text-sm text-gray-400">
                    Real-world examples and case studies
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* GitHub Repositories */}
        <Card className="glass-effect border-purple-900/30">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-3">
              <Github className="w-6 h-6 text-purple-400" />
              Live Code Repositories
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <a
                href="https://github.com/mindverse/contracts"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition-colors"
              >
                <h3 className="font-bold text-purple-300 mb-2 flex items-center gap-2">
                  Smart Contracts
                  <ExternalLink className="w-4 h-4" />
                </h3>
                <p className="text-sm text-gray-400">
                  Full Solidity smart contracts source code
                </p>
              </a>
              <a
                href="https://github.com/mindverse/frontend"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors"
              >
                <h3 className="font-bold text-cyan-300 mb-2 flex items-center gap-2">
                  Frontend
                  <ExternalLink className="w-4 h-4" />
                </h3>
                <p className="text-sm text-gray-400">
                  Web interface and React components
                </p>
              </a>
              <a
                href="https://github.com/mindverse/sdk"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 hover:bg-green-500/20 transition-colors"
              >
                <h3 className="font-bold text-green-300 mb-2 flex items-center gap-2">
                  SDKs
                  <ExternalLink className="w-4 h-4" />
                </h3>
                <p className="text-sm text-gray-400">
                  JavaScript, Python, and Go SDKs
                </p>
              </a>
              <a
                href="https://github.com/mindverse/examples"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/30 hover:bg-orange-500/20 transition-colors"
              >
                <h3 className="font-bold text-orange-300 mb-2 flex items-center gap-2">
                  Examples
                  <ExternalLink className="w-4 h-4" />
                </h3>
                <p className="text-sm text-gray-400">
                  Sample implementations and tutorials
                </p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Support Section */}
        <Card className="glass-effect border-purple-500/50">
          <CardContent className="p-8 text-center space-y-4">
            <h2 className="text-2xl font-bold gradient-text">Need Help?</h2>
            <p className="text-gray-300">
              Our team is here to assist you with any questions
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                variant="outline"
                className="border-purple-500/50 text-purple-300"
              >
                📧 support@mindverse.org
              </Button>
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-300"
              >
                💬 Discord Community
              </Button>
              <Button
                variant="outline"
                className="border-green-500/50 text-green-300"
              >
                📖 GitHub Issues
              </Button>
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

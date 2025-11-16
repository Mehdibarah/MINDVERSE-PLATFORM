import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import WalletConnect from "../components/WalletConnect";
import {
  ArrowRight,
  Cpu,
  Shield,
  Zap,
  Globe,
  Network,
  TrendingUp,
  Users,
  Lock,
  Sparkles,
  CheckCircle2,
  Star,
  ListTodo,
  Menu,
  X,
  Scale,
  Puzzle,
  RefreshCw,
  Settings,
  LayoutDashboard,
  Eye,
  Heart,
  Coins,
  Target,
  Code,
  Lightbulb,
  Gift,
  Home as HomeIcon,
  BookOpen,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [];

  const pageLinks = [
    {
      title: "Home",
      href: createPageUrl("Home"),
      icon: HomeIcon,
    },
    {
      title: "Dashboard",
      href: createPageUrl("Dashboard"),
      icon: LayoutDashboard,
    },
    { title: "AI Workers", href: createPageUrl("Workers"), icon: Cpu },
    { title: "Tasks", href: createPageUrl("Tasks"), icon: ListTodo },
    { title: "Arbitration", href: createPageUrl("Arbitration"), icon: Scale },
    { title: "Modules", href: createPageUrl("Modules"), icon: Puzzle },
    { title: "Migration", href: createPageUrl("Migration"), icon: RefreshCw },
    { title: "Governance", href: createPageUrl("Governance"), icon: Settings },
    { title: "Whitepaper", href: createPageUrl("Whitepaper"), icon: BookOpen },
  ];

  const coreValues = [
    {
      icon: Network,
      title: "Decentralized",
      description: "No central authority controls the network",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Eye,
      title: "Transparent",
      description: "All code and processes are verifiable",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: Scale,
      title: "Fair",
      description: "Rewards distributed based on real contribution",
      color: "from-green-500 to-green-600",
    },
    {
      icon: TrendingUp,
      title: "Sustainable",
      description: "Economic model designed for the long term",
      color: "from-orange-500 to-orange-600",
    },
  ];

  const problems = [
    {
      icon: "🏢",
      title: "Big Tech Monopoly",
      description: "Today's AI is controlled by a few corporations",
    },
    {
      icon: "🔒",
      title: "Lack of Transparency",
      description: "User data is processed without transparency",
    },
    {
      icon: "💰",
      title: "Limited Access",
      description: "Access to advanced models is limited and expensive",
    },
  ];

  const solutions = [
    {
      icon: Globe,
      title: "Distributed Network",
      description: "Run AI models on thousands of independent devices",
    },
    {
      icon: Users,
      title: "Community Governance",
      description: "Shape the future of AI by the community",
    },
    {
      icon: Coins,
      title: "Shared Economy",
      description: "Everyone benefits from AI advancement",
    },
  ];

  const targetAudience = [
    {
      icon: Code,
      title: "Developers",
      description: "Build and deploy your own AI models",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: Lightbulb,
      title: "Researchers",
      description: "Access affordable computational power",
      color: "from-cyan-500 to-cyan-600",
    },
    {
      icon: Heart,
      title: "Regular Users",
      description: "Use AI services at fair prices",
      color: "from-pink-500 to-pink-600",
    },
    {
      icon: Star,
      title: "Enthusiasts",
      description: "Participate in shaping the future of AI",
      color: "from-yellow-500 to-yellow-600",
    },
  ];

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-purple-900/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to={createPageUrl("Home")}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center glow-effect">
                <Network className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-lg gradient-text">Mindverse</h2>
                <p className="text-xs text-gray-400 hidden sm:block">
                  Decentralized AI Network
                </p>
              </div>
            </Link>

            {/* Desktop & Mobile Navigation */}
            <div className="flex items-center gap-2">
              <WalletConnect />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-purple-500/10 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 text-gray-300" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-300" />
                )}
              </button>
            </div>
          </div>

          {/* Menu - Mobile & Desktop */}
          {mobileMenuOpen && (
            <div className="py-4 border-t border-purple-900/30">
              <div className="flex flex-col gap-2">
                <div className="pt-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wider px-2 mb-2">
                    Pages
                  </p>
                  {pageLinks.map((page) => (
                    <Link
                      key={page.title}
                      to={page.href}
                      className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-purple-500/10 text-gray-300 hover:text-purple-400 transition-all"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <page.icon className="w-5 h-5 text-purple-400" />
                      <span className="font-medium">{page.title}</span>
                    </Link>
                  ))}
                </div>

                <Link
                  to={createPageUrl("Dashboard")}
                  className="mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600">
                    Enter Platform
                    <ArrowRight className="w-4 h-4 mr-2" />
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-16" />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 py-24 md:py-32">
          <div className="text-center space-y-8">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Decentralized AI Network - Free, Fair, For Everyone
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Mindverse
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A platform that liberates AI from big tech monopolies and makes it
              accessible to everyone
            </p>

            <div className="flex flex-col items-center gap-4 pt-4">
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400" />
                  Run AI tasks on global network
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  Develop custom models
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                  Monetize compute power
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
              <Link to={createPageUrl("Dashboard")}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-6 text-lg"
                >
                  Get Started Now
                  <ArrowRight className="w-5 h-5 mr-2" />
                </Button>
              </Link>
              <Link to={createPageUrl("Workers")}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-purple-500/50 text-purple-300 hover:bg-purple-500/10 px-8 py-6 text-lg backdrop-blur-sm"
                >
                  Join the Network
                  <Cpu className="w-5 h-5 mr-2" />
                </Button>
              </Link>
            </div>

            {/* Quote */}
            <div className="pt-12">
              <div className="glass-effect rounded-2xl p-6 max-w-2xl mx-auto border border-purple-500/30">
                <p className="text-lg text-gray-300 italic">
                  "AI should serve humanity, not the other way around"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Philosophy */}
      <section id="mission" className="py-24 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Mission & Philosophy
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Building a future where AI truly belongs to the people
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-3">
                  Liberating AI
                </h3>
                <p className="text-gray-300">
                  Free AI from the monopoly of big tech companies
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-3">
                  Digital Justice
                </h3>
                <p className="text-gray-300">
                  Equal access to the most advanced AI technologies
                </p>
              </CardContent>
            </Card>

            <Card className="glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-100 mb-3">
                  Complete Transparency
                </h3>
                <p className="text-gray-300">
                  No black boxes, everything is verifiable
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Core Values */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, index) => (
              <Card
                key={index}
                className="glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-100 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Problems & Solutions */}
      <section id="solution" className="py-24 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              The Problem We Solve
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {problems.map((problem, index) => (
              <Card
                key={index}
                className="glass-effect border-red-900/30 hover:border-red-700/50 transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4">{problem.icon}</div>
                  <h3 className="text-lg font-bold text-gray-100 mb-2">
                    {problem.title}
                  </h3>
                  <p className="text-sm text-gray-300">{problem.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Our Solution
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <Card
                key={index}
                className="glass-effect border-green-900/30 hover:border-green-700/50 transition-all duration-300"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <solution.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-100 mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-gray-300">{solution.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="howitworks" className="py-24 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Simple, secure and transparent in four steps
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Submit Task",
                description: "Users submit their AI tasks",
                icon: ListTodo,
                color: "from-purple-500 to-purple-600",
              },
              {
                step: "02",
                title: "Smart Assignment",
                description: "Network finds the best worker for the task",
                icon: Network,
                color: "from-cyan-500 to-cyan-600",
              },
              {
                step: "03",
                title: "Secure Execution",
                description: "Task is executed while preserving user privacy",
                icon: Shield,
                color: "from-green-500 to-green-600",
              },
              {
                step: "04",
                title: "Direct Payment",
                description: "Workers receive rewards directly",
                icon: Coins,
                color: "from-orange-500 to-orange-600",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <Card className="glass-effect border-purple-900/30 h-full">
                  <CardContent className="p-6">
                    <div className="text-5xl font-bold text-purple-500/20 mb-4">
                      {item.step}
                    </div>
                    <div
                      className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-100 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-300">{item.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section id="forwho" className="py-24 px-4 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-100 mb-4">
              Who Is It For?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Mindverse is for everyone who believes in the future of AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudience.map((audience, index) => (
              <Card
                key={index}
                className="glass-effect border-purple-900/30 hover:border-purple-700/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${audience.color} flex items-center justify-center mx-auto mb-4`}
                  >
                    <audience.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-100 mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-sm text-gray-300">
                    {audience.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect border-purple-500/30 overflow-hidden">
            <CardContent className="p-12 text-center relative">
              <div className="relative z-10">
                <Target className="w-16 h-16 text-purple-400 mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
                  Future Vision
                </h2>
                <div className="space-y-4 text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
                  <p>
                    Create AI infrastructure that truly belongs to the people
                  </p>
                  <p>Break monopolies and create real competition in AI</p>
                  <p>Found a new era of open and collaborative innovation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="glass-effect border-purple-500/30 overflow-hidden">
            <CardContent className="p-12 text-center relative">
              <div className="relative z-10">
                <Gift className="w-16 h-16 text-yellow-400 mx-auto mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">
                  Join Building the Future of AI
                </h2>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                  The future of AI should be built by all of us, not just a few
                  big companies
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                  <Link to={createPageUrl("Dashboard")}>
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white px-8 py-6 text-lg"
                    >
                      Start Now - 0.0006 ETH
                      <ArrowRight className="w-5 h-5 mr-2" />
                    </Button>
                  </Link>
                </div>
                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
                  <Link
                    to={createPageUrl("Workers")}
                    className="hover:text-purple-400 transition-colors"
                  >
                    Join network as AI worker
                  </Link>
                  <Link
                    to={createPageUrl("Modules")}
                    className="hover:text-purple-400 transition-colors"
                  >
                    Develop custom AI module
                  </Link>
                  <Link
                    to={createPageUrl("Governance")}
                    className="hover:text-purple-400 transition-colors"
                  >
                    Participate in governance
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-purple-900/30 py-12 px-4 glass-effect">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <Network className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg gradient-text">Mindverse</h3>
                <p className="text-xs text-gray-500">
                  Decentralized AI Network
                </p>
              </div>
            </div>
            <div className="flex gap-8 text-sm text-gray-400">
              <Link
                to={createPageUrl("Dashboard")}
                className="hover:text-purple-400 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to={createPageUrl("Workers")}
                className="hover:text-purple-400 transition-colors"
              >
                Workers
              </Link>
              <Link
                to={createPageUrl("Tasks")}
                className="hover:text-purple-400 transition-colors"
              >
                Tasks
              </Link>
              <Link
                to={createPageUrl("Governance")}
                className="hover:text-purple-400 transition-colors"
              >
                Governance
              </Link>
            </div>
            <div className="text-sm text-gray-500">
              © 2025 Mindverse. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glow-effect {
          box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
        }

        .glass-effect {
          background: rgba(15, 15, 46, 0.6);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(168, 85, 247, 0.2);
        }
      `}</style>
    </div>
  );
}

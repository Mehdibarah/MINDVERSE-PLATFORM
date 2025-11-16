import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import WalletConnect from "@/components/WalletConnect";
import {
  LayoutDashboard,
  Cpu,
  ListTodo,
  Scale,
  Puzzle,
  RefreshCw,
  Settings,
  Network,
  Menu,
  X,
  Home,
  BookOpen,
  FileText,
} from "lucide-react";
import BrainNetwork from "@/components/BrainNetwork";

const navigationItems = [
  {
    title: "Home",
    url: createPageUrl("Home"),
    icon: Home,
    description: "Landing page",
  },
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
    description: "Network overview",
  },
  {
    title: "AI Workers",
    url: createPageUrl("Workers"),
    icon: Cpu,
    description: "Compute providers",
  },
  {
    title: "Tasks",
    url: createPageUrl("Tasks"),
    icon: ListTodo,
    description: "AI computations",
  },
  {
    title: "Arbitration",
    url: createPageUrl("Arbitration"),
    icon: Scale,
    description: "Dispute resolution",
  },
  {
    title: "Modules",
    url: createPageUrl("Modules"),
    icon: Puzzle,
    description: "Developer extensions",
  },
  {
    title: "Migration",
    url: createPageUrl("Migration"),
    icon: RefreshCw,
    description: "Cross-chain migration",
  },
  {
    title: "Governance",
    url: createPageUrl("Governance"),
    icon: Settings,
    description: "Network governance",
  },
  {
    title: "Whitepaper",
    url: createPageUrl("Whitepaper"),
    icon: BookOpen,
    description: "Public whitepaper",
  },
  {
    title: "Documentation",
    url: createPageUrl("Documentation"),
    icon: FileText,
    description: "Complete documentation hub",
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = React.useState(false);

  // Close menu when route changes
  React.useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Check if we're on the home page
  const isHomePage =
    location.pathname === createPageUrl("Home") || location.pathname === "/";

  return (
    <>
      {/* Brain Network Background - Always visible */}
      <BrainNetwork />

      <style>{`
          :root {
            --background: 220 20% 8%;
            --foreground: 210 40% 98%;
            --card: 220 20% 12%;
            --card-foreground: 210 40% 98%;
            --primary: 263 70% 60%;
            --primary-foreground: 210 40% 98%;
            --secondary: 190 70% 50%;
            --accent: 263 70% 50%;
            --muted: 220 20% 20%;
            --border: 220 20% 25%;
          }
          
          body {
            background: #0a0a1f;
            min-height: 100vh;
          }
          
          .gradient-text {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .glow-effect {
            box-shadow: 0 0 20px rgba(102, 126, 234, 0.3);
          }

          .nav-item-active {
            background: linear-gradient(90deg, rgba(147, 51, 234, 0.2) 0%, rgba(34, 211, 238, 0.2) 100%);
            border-right: 3px solid #a78bfa;
          }

          /* Glassmorphism effect */
          .glass-effect {
            background: rgba(15, 15, 46, 0.7);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(168, 85, 247, 0.2);
          }
        `}</style>

      {/* If on home page, show simplified layout */}
      {isHomePage ? (
        <div
          className="relative min-h-screen"
          style={{ zIndex: 10, position: "relative" }}
        >
          {children}
        </div>
      ) : (
        <div
          className="min-h-screen flex w-full relative"
          style={{ zIndex: 10, position: "relative" }}
        >
          {/* Mobile & Desktop Navigation Header */}
          <div
            className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-purple-900/30"
            style={{ zIndex: 50 }}
          >
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Link
                  to={createPageUrl("Home")}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <Network className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="font-bold gradient-text">AI Network</h2>
                </Link>
              </div>

              <div className="flex items-center gap-2">
                <WalletConnect />
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="p-2 rounded-lg hover:bg-purple-500/10 transition-colors"
                  aria-label="Toggle menu"
                >
                  {menuOpen ? (
                    <X className="w-6 h-6 text-gray-300" />
                  ) : (
                    <Menu className="w-6 h-6 text-gray-300" />
                  )}
                </button>
              </div>
            </div>

            {/* Menu Dropdown - Mobile & Desktop */}
            {menuOpen && (
              <div className="absolute top-full left-0 right-0 glass-effect border-b border-purple-900/30 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto">
                <div className="p-4 space-y-2">
                  {navigationItems.map((item) => {
                    const isActive = location.pathname === item.url;
                    return (
                      <Link
                        key={item.title}
                        to={item.url}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 border border-purple-500/30"
                            : "hover:bg-purple-500/10 text-gray-300"
                        }`}
                      >
                        <item.icon
                          className={`w-5 h-5 ${
                            isActive ? "text-purple-400" : ""
                          }`}
                        />
                        <div className="flex-1">
                          <span className="font-medium block">
                            {item.title}
                          </span>
                          <span className="text-xs text-gray-500">
                            {item.description}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <main
            className="flex-1 flex flex-col relative w-full"
            style={{ zIndex: 10, position: "relative" }}
          >
            {/* Spacer for fixed header */}
            <div className="h-16" />

            <div
              className="flex-1 overflow-auto"
              style={{ zIndex: 10, position: "relative" }}
            >
              {children}
            </div>
          </main>
        </div>
      )}
    </>
  );
}

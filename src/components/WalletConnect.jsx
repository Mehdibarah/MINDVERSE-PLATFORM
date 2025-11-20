import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Wallet, Check, Copy, AlertCircle, X, Download } from "lucide-react";

export default function WalletConnect() {
  const [showModal, setShowModal] = useState(false);
  const [address, setAddress] = useState(null);
  const [walletName, setWalletName] = useState(null);
  const [walletIcon, setWalletIcon] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const [installedWallets, setInstalledWallets] = useState([]);

  const checkInstalledWallets = () => {
    const installed = [];

    if (typeof window !== "undefined" && window.ethereum) {
      if (window.ethereum.isMetaMask) installed.push("metamask");
      if (window.ethereum.isCoinbaseWallet) installed.push("coinbase");
      if (window.ethereum.isTrust) installed.push("trust");
      if (window.ethereum.isRainbow) installed.push("rainbow");
      if (installed.length === 0) installed.push("generic");
    }

    if (
      typeof window !== "undefined" &&
      window.phantom &&
      window.phantom.ethereum
    ) {
      installed.push("phantom");
    }

    setInstalledWallets(installed);
  };

  const handleConnect = async (
    walletId,
    walletNameText,
    walletIconText,
    downloadUrl
  ) => {
    setError(null);

    if (!installedWallets.includes(walletId) && walletId !== "generic") {
      setError(`${walletNameText} is not installed. Opening download page...`);
      setTimeout(() => {
        window.open(downloadUrl, "_blank");
      }, 1500);
      return;
    }

    setIsConnecting(true);

    try {
      let provider = null;

      if (walletId === "phantom" && window.phantom) {
        provider = window.phantom.ethereum;
      } else if (window.ethereum) {
        provider = window.ethereum;
      }

      if (!provider) {
        throw new Error("Wallet not found");
      }

      const accounts = await provider.request({
        method: "eth_requestAccounts",
      });

      if (accounts && accounts.length > 0) {
        const connectedAddress = accounts[0];

        setAddress(connectedAddress);
        setWalletName(walletNameText);
        setWalletIcon(walletIconText);

        localStorage.setItem("walletAddress", connectedAddress);
        localStorage.setItem("walletName", walletNameText);
        localStorage.setItem("walletIcon", walletIconText);

        setShowModal(false);
      }
    } catch (err) {
      if (err.code === 4001) {
        setError("You rejected the connection request");
      } else if (err.code === -32002) {
        setError("Please confirm the previous request in your wallet");
      } else {
        setError(err.message || "Error connecting to wallet");
      }
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    setAddress(null);
    setWalletName(null);
    setWalletIcon(null);
    localStorage.removeItem("walletAddress");
    localStorage.removeItem("walletName");
    localStorage.removeItem("walletIcon");
  };

  const formatAddress = (addr) => {
    if (!addr) return "";
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const copyAddress = async () => {
    if (address) {
      try {
        await navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Copy error:", err);
      }
    }
  };

  useEffect(() => {
    checkInstalledWallets();
  }, []);

  useEffect(() => {
    if (showModal) {
      checkInstalledWallets();
    }
  }, [showModal]);

  useEffect(() => {
    const savedAddress = localStorage.getItem("walletAddress");
    const savedName = localStorage.getItem("walletName");
    const savedIcon = localStorage.getItem("walletIcon");

    if (savedAddress && savedName && savedIcon) {
      setAddress(savedAddress);
      setWalletName(savedName);
      setWalletIcon(savedIcon);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        handleDisconnect();
      } else {
        setAddress(accounts[0]);
        localStorage.setItem("walletAddress", accounts[0]);
      }
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener(
          "accountsChanged",
          handleAccountsChanged
        );
        window.ethereum.removeListener("chainChanged", handleChainChanged);
      }
    };
  }, []);

  const wallets = [
    {
      id: "metamask",
      name: "MetaMask",
      icon: "🦊",
      description: "Most popular wallet",
      color: "from-orange-500 to-orange-600",
      downloadUrl: "https://metamask.io/download/",
    },
    {
      id: "coinbase",
      name: "Coinbase Wallet",
      icon: "🔵",
      description: "Coinbase wallet",
      color: "from-blue-500 to-blue-600",
      downloadUrl: "https://www.coinbase.com/wallet/downloads",
    },
    {
      id: "trust",
      name: "Trust Wallet",
      icon: "⚡",
      description: "Multi-currency wallet",
      color: "from-blue-400 to-blue-500",
      downloadUrl: "https://trustwallet.com/download",
    },
    {
      id: "rainbow",
      name: "Rainbow",
      icon: "🌈",
      description: "Modern wallet",
      color: "from-purple-500 to-pink-500",
      downloadUrl: "https://rainbow.me/download",
    },
    {
      id: "phantom",
      name: "Phantom",
      icon: "👻",
      description: "Solana & Ethereum",
      color: "from-purple-600 to-purple-700",
      downloadUrl: "https://phantom.app/download",
    },
    {
      id: "generic",
      name: "Other Wallets",
      icon: "💼",
      description: "Any Web3 wallet",
      color: "from-gray-500 to-gray-600",
      downloadUrl: null,
    },
  ];

  return (
    <div className="wallet-connect-wrapper relative">
      {address ? (
        <div className="flex items-center gap-2">
          <button
            onClick={copyAddress}
            className="hidden md:flex items-center gap-2 px-3 py-2 rounded-lg border border-green-500/30 bg-green-500/5 hover:border-green-500/50 hover:bg-green-500/10 transition-all"
          >
            <span className="text-xl">{walletIcon}</span>
            <div className="flex flex-col items-start">
              <span className="text-xs text-green-400">Connected ✓</span>
              <span className="text-sm font-medium text-gray-200">
                {formatAddress(address)}
              </span>
            </div>
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <Button
            onClick={handleDisconnect}
            variant="outline"
            size="sm"
            className="border-red-500/50 text-red-400 hover:bg-red-500/10"
          >
            Disconnect
          </Button>
        </div>
        ) : (
          <Button
            onClick={() => setShowModal(true)}
            size="sm"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 h-9 px-3 gap-1 text-xs font-semibold sm:h-10 sm:px-4 sm:gap-2 sm:text-sm"
            disabled={isConnecting}
          >
            <Wallet className="w-4 h-4" />
            <span className="sm:hidden">Connect</span>
            <span className="hidden sm:inline">Connect Wallet</span>
          </Button>
        )}

      {/* Modal */}
      {showModal &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 flex items-start justify-center p-4 overflow-y-auto"
            style={{ zIndex: 999999, position: "fixed" }}
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
              style={{ zIndex: 999998, position: "fixed" }}
            />

            {/* Modal Content */}
            <div
              className="relative w-full max-w-2xl my-8 flex flex-col bg-[#0f0f2e] border border-purple-900/50 rounded-2xl shadow-2xl overflow-hidden min-h-[400px]"
              style={{ zIndex: 999999, position: "relative" }}
            >
              {/* Header */}
              <div className="flex-shrink-0 bg-[#0f0f2e] border-b border-purple-900/30 p-6 flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                    Connect Wallet
                  </h2>
                  <p className="text-gray-400 mt-2">
                    {installedWallets.length > 0
                      ? `${installedWallets.length} wallet${
                          installedWallets.length > 1 ? "s" : ""
                        } detected`
                      : "No wallet installed"}
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-purple-500/10 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Body - Scrollable */}
              <div className="flex-1 overflow-y-auto p-6 max-h-[calc(100vh-12rem)]">
                {error && (
                  <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-bold text-red-300 mb-1">Error</h4>
                        <p className="text-sm text-gray-300">{error}</p>
                      </div>
                    </div>
                  </div>
                )}

                {installedWallets.length === 0 && (
                  <div className="mb-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">⚠️</span>
                      <div className="flex-1">
                        <h4 className="font-bold text-yellow-300 mb-1">
                          No wallet installed
                        </h4>
                        <p className="text-sm text-gray-300">
                          Please install one of the wallets below first
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Wallets Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {wallets.map((wallet) => {
                    const isInstalled = installedWallets.includes(wallet.id);

                    return (
                      <button
                        key={wallet.id}
                        onClick={() =>
                          handleConnect(
                            wallet.id,
                            wallet.name,
                            wallet.icon,
                            wallet.downloadUrl
                          )
                        }
                        disabled={isConnecting}
                        className={`wallet-card ${
                          isInstalled
                            ? "wallet-installed"
                            : "wallet-not-installed"
                        }`}
                      >
                        <div
                          className={`w-14 h-14 rounded-xl bg-gradient-to-br ${wallet.color} flex items-center justify-center text-2xl flex-shrink-0`}
                        >
                          {wallet.icon}
                        </div>
                        <div className="flex-1 text-left">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-bold text-gray-100">
                              {wallet.name}
                            </h3>
                            {isInstalled ? (
                              <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full border border-green-500/30 flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                Installed
                              </span>
                            ) : (
                              wallet.downloadUrl && (
                                <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded-full border border-orange-500/30 flex items-center gap-1">
                                  <Download className="w-3 h-3" />
                                  Download
                                </span>
                              )
                            )}
                          </div>
                          <p className="text-sm text-gray-400">
                            {wallet.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Security Notice */}
                <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🔒</span>
                    <div className="flex-1">
                      <h4 className="font-bold text-purple-300 mb-1">
                        Security Notice
                      </h4>
                      <p className="text-sm text-gray-400">
                        Never share your private key or recovery phrase with
                        anyone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      <style>{`
        .wallet-card {
          display: flex !important;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 1rem;
          transition: all 0.3s;
          cursor: pointer;
          width: 100%;
          text-align: left;
          background: transparent;
        }
        
        .wallet-installed {
          border: 2px solid rgba(34, 197, 94, 0.3);
          background: rgba(34, 197, 94, 0.05);
        }
        
        .wallet-installed:hover {
          border-color: rgba(34, 197, 94, 0.5);
          background: rgba(34, 197, 94, 0.1);
          transform: translateY(-2px);
        }
        
        .wallet-not-installed {
          border: 1px solid rgba(168, 85, 247, 0.2);
          background: rgba(168, 85, 247, 0.05);
        }
        
        .wallet-not-installed:hover {
          border-color: rgba(251, 146, 60, 0.5);
          background: rgba(251, 146, 60, 0.1);
          transform: translateY(-2px);
        }
        
        .wallet-card:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
}

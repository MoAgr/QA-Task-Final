import { Link, useLocation } from "wouter";
import { useWeb3 } from "@/hooks/useWeb3";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatBalance, formatUSD } from "@/lib/web3Utils";
import { useState, useEffect } from "react";
import { 
  Home, 
  User, 
  Wallet,
  Search
} from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();
  const { balance, getETHPrice, account, isConnected, connectWallet, isConnecting } = useWeb3();
  const [ethPrice, setEthPrice] = useState(0);

  useEffect(() => {
    const fetchPrice = async () => {
      const price = await getETHPrice();
      setEthPrice(price);
    };
    fetchPrice();
  }, []);

  const navigation = [
    { name: "Home", href: "/", icon: Home, testId: "nav-home" },
    { name: "Search", href: "/search", icon: Search, testId: "nav-search" },
    { name: "Profile", href: "/profile", icon: User, testId: "nav-profile" },
    { name: "Wallet", href: "/wallet", icon: Wallet, testId: "nav-wallet" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Navigation */}
      <Card className="lg:block">
        <CardContent className="p-3 lg:p-6">
          {/* Desktop Navigation */}
          <nav className="hidden lg:block space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300"
                    : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
                data-testid={item.testId}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation - Horizontal */}
          <nav className="lg:hidden flex justify-around items-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`flex flex-col items-center space-y-1 px-2 py-2 rounded-lg transition-colors ${
                  isActive(item.href)
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                }`}
                data-testid={item.testId}
              >
                <item.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.name}</span>
              </Link>
            ))}
          </nav>
        </CardContent>
      </Card>

      {/* Wallet Section - Hidden on mobile in bottom nav */}
      <Card data-testid="wallet-balance" className="hidden lg:block">
        <CardContent className="p-6">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-4 text-white">
            <h3 className="font-semibold mb-2">Wallet</h3>
            {isConnected ? (
              <>
                <div className="text-sm opacity-90 mb-2">
                  Connected: {account ? `${account.slice(0, 6)}...${account.slice(-4)}` : ''}
                </div>
                <div className="text-2xl font-bold">
                  {formatBalance(balance)} ETH
                </div>
                <div className="text-sm opacity-90">
                  {formatUSD(balance, ethPrice)}
                </div>
              </>
            ) : (
              <>
                <div className="text-sm opacity-90 mb-3">
                  Connect your wallet to post and interact
                </div>
                <Button
                  onClick={connectWallet}
                  disabled={isConnecting}
                  className="w-full bg-white text-purple-600 hover:bg-gray-100"
                  size="sm"
                >
                  {isConnecting ? "Connecting..." : "Connect Wallet"}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

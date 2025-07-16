import { Link, useLocation } from "wouter";
import { useWeb3 } from "@/hooks/useWeb3";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatBalance, formatUSD } from "@/lib/web3Utils";
import { useState, useEffect } from "react";
import { 
  Home, 
  Compass, 
  Bell, 
  Mail, 
  User, 
  Wallet,
  TrendingUp,
  Hash
} from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();
  const { balance, getETHPrice } = useWeb3();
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
    { name: "Explore", href: "/explore", icon: Compass, testId: "nav-explore" },
    { name: "Notifications", href: "/notifications", icon: Bell, testId: "nav-notifications", badge: "3" },
    { name: "Messages", href: "/messages", icon: Mail, testId: "nav-messages" },
    { name: "Profile", href: "/profile", icon: User, testId: "nav-profile" },
    { name: "Wallet", href: "/wallet", icon: Wallet, testId: "nav-wallet" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <Card>
        <CardContent className="p-6">
          <nav className="space-y-2">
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
                {item.badge && (
                  <Badge variant="secondary" className="ml-auto bg-red-500 text-white">
                    {item.badge}
                  </Badge>
                )}
              </Link>
            ))}
          </nav>
        </CardContent>
      </Card>

      {/* Wallet Balance */}
      <Card data-testid="wallet-balance">
        <CardContent className="p-6">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-4 text-white">
            <h3 className="font-semibold mb-2">Wallet Balance</h3>
            <div className="text-2xl font-bold">
              {formatBalance(balance)} ETH
            </div>
            <div className="text-sm opacity-90">
              {formatUSD(balance, ethPrice)}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trending Topics */}
      <Card data-testid="trending-topics">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Trending in Web3
          </h3>
          <div className="space-y-3">
            {[
              { hashtag: "#DeFi", posts: "12.5K" },
              { hashtag: "#NFTs", posts: "8.2K" },
              { hashtag: "#Ethereum", posts: "15.7K" },
              { hashtag: "#Web3Testing", posts: "892" },
            ].map((trend) => (
              <Button
                key={trend.hashtag}
                variant="ghost"
                className="w-full justify-start p-2 h-auto"
              >
                <div className="flex items-center space-x-2">
                  <Hash className="h-4 w-4 text-gray-500" />
                  <div className="text-left">
                    <div className="font-medium text-gray-900 dark:text-white">
                      {trend.hashtag}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {trend.posts} posts
                    </div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

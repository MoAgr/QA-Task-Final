import { useState, useEffect } from "react";
import { useWeb3 } from "@/hooks/useWeb3";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { useToast } from "@/hooks/use-toast";
import { formatAddress, formatBalance, formatUSD } from "@/lib/web3Utils";
import { Wallet, ExternalLink, Copy, LogOut } from "lucide-react";

export function WalletConnect() {
  const { 
    account, 
    balance, 
    isConnected, 
    isConnecting, 
    error, 
    connectWallet, 
    disconnectWallet,
    getETHPrice 
  } = useWeb3();
  const { toast } = useToast();
  const [ethPrice, setEthPrice] = useState(0);

  useEffect(() => {
    const fetchPrice = async () => {
      const price = await getETHPrice();
      setEthPrice(price);
    };
    fetchPrice();
  }, []);

  useEffect(() => {
    if (error) {
      toast({
        title: "Wallet Error",
        description: error,
        variant: "destructive",
      });
    }
  }, [error, toast]);

  const copyAddress = () => {
    if (account) {
      navigator.clipboard.writeText(account);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  const openInEtherscan = () => {
    if (account) {
      window.open(`https://etherscan.io/address/${account}`, "_blank");
    }
  };

  if (!isConnected) {
    return (
      <Button
        onClick={connectWallet}
        disabled={isConnecting}
        className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90"
        data-testid="wallet-connect"
      >
        {isConnecting ? (
          <LoadingSpinner size="sm" />
        ) : (
          <Wallet className="h-4 w-4" />
        )}
        <span className="hidden sm:inline">
          {isConnecting ? "Connecting..." : "Connect Wallet"}
        </span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex items-center space-x-2 bg-green-500 text-white border-green-500 hover:bg-green-600"
          data-testid="wallet-connected"
        >
          <Wallet className="h-4 w-4" />
          <span className="hidden sm:inline">
            {formatAddress(account || "")}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Wallet Connected
            </h3>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Connected
            </Badge>
          </div>
          
          <Card>
            <CardContent className="p-4">
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Address
                  </p>
                  <p className="font-mono text-sm">
                    {formatAddress(account || "")}
                  </p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Balance
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatBalance(balance)} ETH
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {formatUSD(balance, ethPrice)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={copyAddress}
              className="flex-1"
            >
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={openInEtherscan}
              className="flex-1"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              View
            </Button>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={disconnectWallet}
            className="w-full text-red-600 hover:text-red-700"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Disconnect
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

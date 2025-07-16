import { useState, useEffect } from "react";
import { ethers } from "ethers";

declare global {
  interface Window {
    ethereum?: any;
  }
}

export interface Web3State {
  provider: ethers.BrowserProvider | null;
  account: string | null;
  balance: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  error: string | null;
}

export function useWeb3() {
  const [state, setState] = useState<Web3State>({
    provider: null,
    account: null,
    balance: null,
    isConnected: false,
    isConnecting: false,
    error: null,
  });

  const connectWallet = async () => {
    if (!window.ethereum) {
      setState(prev => ({ ...prev, error: "MetaMask not installed" }));
      return;
    }

    setState(prev => ({ ...prev, isConnecting: true, error: null }));

    try {
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (accounts.length > 0) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const account = accounts[0];
        const balance = await provider.getBalance(account);
        const balanceInEth = ethers.formatEther(balance);

        setState(prev => ({
          ...prev,
          provider,
          account,
          balance: balanceInEth,
          isConnected: true,
          isConnecting: false,
        }));
      }
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        error: error.message || "Failed to connect wallet",
        isConnecting: false,
      }));
    }
  };

  const disconnectWallet = () => {
    setState({
      provider: null,
      account: null,
      balance: null,
      isConnected: false,
      isConnecting: false,
      error: null,
    });
  };

  const getETHPrice = async (): Promise<number> => {
    try {
      const response = await fetch("/api/eth-price");
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return data.price || 0;
    } catch (error) {
      console.error("Failed to fetch ETH price:", error);
      // Return a fallback price of 0 if API fails
      return 0;
    }
  };

  useEffect(() => {
    const checkConnection = async () => {
      if (window.ethereum) {
        try {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          
          if (accounts.length > 0) {
            const account = accounts[0];
            const balance = await provider.getBalance(account);
            const balanceInEth = ethers.formatEther(balance);

            setState(prev => ({
              ...prev,
              provider,
              account,
              balance: balanceInEth,
              isConnected: true,
            }));
          }
        } catch (error) {
          console.error("Failed to check wallet connection:", error);
        }
      }
    };

    checkConnection();

    // Listen for account changes
    if (window.ethereum) {
      const handleAccountsChanged = (accounts: string[]) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else {
          connectWallet();
        }
      };

      window.ethereum.on("accountsChanged", handleAccountsChanged);

      return () => {
        window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      };
    }
  }, []);

  return {
    ...state,
    connectWallet,
    disconnectWallet,
    getETHPrice,
  };
}

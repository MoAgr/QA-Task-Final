import { ethers } from "ethers";

export const formatAddress = (address: string): string => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatBalance = (balance: string | null, decimals = 4): string => {
  if (!balance) return "0.0000";
  const num = parseFloat(balance);
  return num.toFixed(decimals);
};

export const formatUSD = (balance: string | null, ethPrice: number): string => {
  if (!balance) return "$0.00";
  const ethAmount = parseFloat(balance);
  const usdAmount = ethAmount * ethPrice;
  return `$${usdAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const isValidAddress = (address: string): boolean => {
  try {
    return ethers.isAddress(address);
  } catch {
    return false;
  }
};

export const getNetworkName = (chainId: number): string => {
  switch (chainId) {
    case 1:
      return "Ethereum Mainnet";
    case 3:
      return "Ropsten";
    case 4:
      return "Rinkeby";
    case 5:
      return "Goerli";
    case 42:
      return "Kovan";
    case 137:
      return "Polygon";
    case 80001:
      return "Mumbai";
    default:
      return "Unknown Network";
  }
};

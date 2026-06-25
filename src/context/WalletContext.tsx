import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { formatEther } from 'ethers';
import { modal } from '@/src/config/appkit';
import type { UseAppKitAccountReturn } from '@reown/appkit-controllers';

type WalletState = {
  address: string | null;
  isConnected: boolean;
  isConnecting: boolean;
  balance: string;
  chainId: number | null;
  network: string;
  connect: () => void;
  disconnect: () => Promise<void>;
  error: string | null;
};

const WalletContext = createContext<WalletState | undefined>(undefined);

const NETWORK_NAMES: Record<number, string> = {
  1: 'Ethereum',
  8453: 'Base',
  42161: 'Arbitrum',
  10: 'Optimism',
  137: 'Polygon',
};

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [balance, setBalance] = useState<string>('0.0000');
  const [chainId, setChainId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchBalance = async (walletAddress: string) => {
    try {
      const provider = modal.getWalletProvider();
      if (provider) {
        const { BrowserProvider } = await import('ethers');
        const ethProvider = new BrowserProvider(provider as any);
        const bal = await ethProvider.getBalance(walletAddress);
        setBalance(parseFloat(formatEther(bal)).toFixed(4));
        const network = await ethProvider.getNetwork();
        setChainId(Number(network.chainId));
      }
    } catch (err) {
      console.error('Balance fetch error:', err);
    }
  };

  useEffect(() => {
    const unsubscribeAccount = modal.subscribeAccount((account: UseAppKitAccountReturn) => {
      if (account.isConnected && account.address) {
        setAddress(account.address);
        setIsConnecting(false);
        setError(null);
        fetchBalance(account.address);
      } else {
        setAddress(null);
        setBalance('0.0000');
        setChainId(null);
      }
    });

    const unsubscribeNetwork = modal.subscribeNetwork((networkInfo) => {
      if (networkInfo?.chainId) {
        setChainId(Number(networkInfo.chainId));
        // Re-fetch balance on network switch
        const currentAddr = modal.getAccount()?.address;
        if (currentAddr) fetchBalance(currentAddr);
      }
    });

    // Check already-connected state on mount
    const currentAccount = modal.getAccount();
    if (currentAccount?.isConnected && currentAccount?.address) {
      setAddress(currentAccount.address);
      fetchBalance(currentAccount.address);
    }

    return () => {
      unsubscribeAccount();
      unsubscribeNetwork();
    };
  }, []);

  const connect = () => {
    setIsConnecting(true);
    modal.open();
    // Fallback: clear loading state if modal is closed without connecting
    const unsub = modal.subscribeState((state) => {
      if (!state.open) {
        setIsConnecting(false);
        unsub();
      }
    });
  };

  const disconnect = async () => {
    try {
      await modal.disconnect();
      setAddress(null);
      setBalance('0.0000');
      setChainId(null);
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  };

  const network = chainId ? (NETWORK_NAMES[chainId] ?? `Chain ${chainId}`) : '';

  return (
    <WalletContext.Provider
      value={{
        address,
        isConnected: !!address,
        isConnecting,
        balance,
        chainId,
        network,
        connect,
        disconnect,
        error,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

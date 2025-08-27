import { useState, useEffect, createContext, useContext } from "react";

interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);

  const connect = async () => {
    // Mock wallet connection for MVP
    // In production, this would integrate with MetaMask or other Web3 wallets
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        const mockAddress = "0x742d35Cc6634C0532925a3b8D5c4A896045";
        setAddress(mockAddress);
        setIsConnected(true);
        localStorage.setItem("wallet-address", mockAddress);
        resolve();
      }, 2000);
    });
  };

  const disconnect = () => {
    setAddress(null);
    setIsConnected(false);
    localStorage.removeItem("wallet-address");
  };

  useEffect(() => {
    // Check for previously connected wallet
    const savedAddress = localStorage.getItem("wallet-address");
    if (savedAddress) {
      setAddress(savedAddress);
      setIsConnected(true);
    }
  }, []);

  return (
    <WalletContext.Provider value={{ isConnected, address, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}

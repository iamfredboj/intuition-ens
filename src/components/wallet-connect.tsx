import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/hooks/use-wallet";

export function WalletConnect() {
  const { isConnected, address, connect, disconnect } = useWallet();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    await connect();
    setIsConnecting(false);
  };

  if (isConnected && address) {
    return (
      <Button
        variant="secondary"
        onClick={disconnect}
        className="font-mono"
        data-testid="wallet-disconnect"
      >
        {`${address.slice(0, 6)}...${address.slice(-4)}`}
      </Button>
    );
  }

  return (
    <Button
      onClick={handleConnect}
      disabled={isConnecting}
      data-testid="wallet-connect"
    >
      {isConnecting ? (
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
          <span>Connecting...</span>
        </div>
      ) : (
        "Connect Wallet"
      )}
    </Button>
  );
}

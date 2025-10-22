import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';

export default function Header() {
  const { isConnected } = useAccount();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-surface">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-vault rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">AV</span>
            </div>
            <h1 className="text-xl font-bold gradient-vault bg-clip-text text-transparent">
              ArcadeVault
            </h1>
          </div>

          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            {isConnected && (
              <div className="hidden sm:flex items-center gap-2 text-sm text-text-muted">
                <span className="w-2 h-2 bg-success rounded-full animate-pulse"></span>
                Connected
              </div>
            )}
            <ConnectButton showBalance={false} />
          </div>
        </div>
      </div>
    </header>
  );
}
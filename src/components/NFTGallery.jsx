import React, { useState } from 'react';
import { Sparkles, ExternalLink, Share2, Download } from 'lucide-react';

export default function NFTGallery({ gameState }) {
  const [selectedNFT, setSelectedNFT] = useState(null);

  // NFT achievement tiers
  const nftTiers = [
    {
      tier: 'Bronze',
      name: 'Bronze Achiever',
      requirement: '1,000 points',
      description: 'Your first step into the ArcadeVault',
      color: 'from-amber-600 to-amber-800',
      glowColor: 'shadow-[0_0_30px_rgba(217,119,6,0.3)]',
      unlocked: (gameState.highScore || 0) >= 1000,
      progress: Math.min((gameState.highScore || 0), 1000),
      maxProgress: 1000,
      rarity: 'Common',
      holders: 1247
    },
    {
      tier: 'Silver',
      name: 'Silver Striker',
      requirement: '10,000 points',
      description: 'Rising through the ranks with skill',
      color: 'from-gray-400 to-gray-600',
      glowColor: 'shadow-[0_0_30px_rgba(156,163,175,0.3)]',
      unlocked: (gameState.highScore || 0) >= 10000,
      progress: Math.min((gameState.highScore || 0), 10000),
      maxProgress: 10000,
      rarity: 'Uncommon',
      holders: 341
    },
    {
      tier: 'Gold',
      name: 'Gold Guardian',
      requirement: '50,000 points',
      description: 'Elite reflexes and determination',
      color: 'from-yellow-400 to-yellow-600',
      glowColor: 'shadow-[0_0_30px_rgba(251,191,36,0.4)]',
      unlocked: (gameState.highScore || 0) >= 50000,
      progress: Math.min((gameState.highScore || 0), 50000),
      maxProgress: 50000,
      rarity: 'Rare',
      holders: 89
    },
    {
      tier: 'Platinum',
      name: 'Platinum Prodigy',
      requirement: '100,000 points',
      description: 'Mastery of the arcade arts',
      color: 'from-cyan-400 to-cyan-600',
      glowColor: 'shadow-[0_0_30px_rgba(34,211,238,0.4)]',
      unlocked: (gameState.highScore || 0) >= 100000,
      progress: Math.min((gameState.highScore || 0), 100000),
      maxProgress: 100000,
      rarity: 'Epic',
      holders: 23
    },
    {
      tier: 'Diamond',
      name: 'Diamond Dynasty',
      requirement: '500,000 points',
      description: 'Legendary status achieved',
      color: 'from-purple-400 via-pink-400 to-purple-600',
      glowColor: 'shadow-[0_0_40px_rgba(168,85,247,0.5)]',
      unlocked: (gameState.highScore || 0) >= 500000,
      progress: Math.min((gameState.highScore || 0), 500000),
      maxProgress: 500000,
      rarity: 'Legendary',
      holders: 3
    }
  ];

  const ownedNFTs = nftTiers.filter(nft => nft.unlocked);
  const nextNFT = nftTiers.find(nft => !nft.unlocked);

  const handleMintNFT = (nft) => {
    console.log(`Minting ${nft.tier} NFT...`);
    // This would trigger the actual NFT minting process
  };

  const handleShareNFT = (nft) => {
    console.log(`Sharing ${nft.tier} NFT...`);
    // This would share to Farcaster feed
  };

  return (
    <div className="space-y-8">
      {/* Gallery Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold">NFT Gallery</h2>
        </div>
        <p className="text-text-muted mb-4">
          Your skill achievements immortalized as evolving NFTs. Each tier unlocks as you reach new milestones.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{ownedNFTs.length}</div>
            <div className="text-sm text-text-muted">NFTs Owned</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{nftTiers.length}</div>
            <div className="text-sm text-text-muted">Total Available</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">{gameState.highScore || 0}</div>
            <div className="text-sm text-text-muted">High Score</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent">
              {ownedNFTs.length > 0 ? Math.max(...ownedNFTs.map(nft => nft.holders)) : 0}
            </div>
            <div className="text-sm text-text-muted">Rarest Owned</div>
          </div>
        </div>
      </div>

      {/* Owned NFTs */}
      {ownedNFTs.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Your Collection</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ownedNFTs.map((nft, index) => (
              <div 
                key={nft.tier}
                className={`relative group cursor-pointer transform transition-all duration-300 hover:scale-105 ${nft.glowColor} rounded-lg`}
                onClick={() => setSelectedNFT(nft)}
              >
                <div className="bg-surface rounded-lg p-6 border border-surface-hover group-hover:border-primary/50">
                  {/* NFT Preview */}
                  <div className={`relative h-48 bg-gradient-to-br ${nft.color} rounded-lg mb-4 flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20"></div>
                    <div className="relative text-center text-white">
                      <div className="text-4xl font-bold mb-2">{nft.tier}</div>
                      <div className="text-sm opacity-80">ArcadeVault</div>
                    </div>
                    
                    {/* Rarity Badge */}
                    <div className="absolute top-2 right-2 px-2 py-1 bg-black/50 rounded text-white text-xs">
                      {nft.rarity}
                    </div>
                  </div>

                  {/* NFT Info */}
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-bold text-lg">{nft.name}</h4>
                      <p className="text-sm text-text-muted">{nft.description}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-muted">Holders:</span>
                      <span className="font-medium">{nft.holders}</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleShareNFT(nft);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors"
                      >
                        <Share2 className="w-4 h-4" />
                        Share
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="px-3 py-2 bg-surface-hover hover:bg-surface rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Next Achievement */}
      {nextNFT && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold">Next Achievement</h3>
          <div className="bg-surface rounded-lg p-6 border border-surface-hover">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <div className={`h-48 bg-gradient-to-br ${nextNFT.color} rounded-lg mb-4 flex items-center justify-center relative opacity-50`}>
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="relative text-center text-white">
                    <div className="text-4xl font-bold mb-2">{nextNFT.tier}</div>
                    <div className="text-sm opacity-80">ArcadeVault</div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-6xl">🔒</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="text-xl font-bold">{nextNFT.name}</h4>
                  <p className="text-text-muted">{nextNFT.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Progress to unlock:</span>
                    <span className="font-medium">
                      {nextNFT.progress.toLocaleString()} / {nextNFT.maxProgress.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="w-full bg-surface-hover rounded-full h-3">
                    <div 
                      className="h-3 bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${(nextNFT.progress / nextNFT.maxProgress) * 100}%` }}
                    />
                  </div>
                  
                  <div className="text-sm text-text-muted">
                    {(nextNFT.maxProgress - nextNFT.progress).toLocaleString()} points to go!
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-surface-hover rounded-lg">
                  <span className="text-sm">Rarity:</span>
                  <span className="font-medium">{nextNFT.rarity}</span>
                </div>

                <button
                  disabled
                  className="w-full px-4 py-3 bg-gray-600 rounded-lg font-medium text-gray-400 cursor-not-allowed"
                >
                  Unlock by reaching {nextNFT.requirement}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Available NFTs */}
      <div className="space-y-6">
        <h3 className="text-xl font-bold">All Achievement NFTs</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {nftTiers.map((nft, index) => (
            <div 
              key={nft.tier}
              className={`p-4 rounded-lg border transition-colors ${
                nft.unlocked 
                  ? 'border-primary/30 bg-primary/5' 
                  : 'border-surface-hover bg-surface'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 bg-gradient-to-br ${nft.color} rounded-lg flex items-center justify-center text-white font-bold ${!nft.unlocked && 'opacity-50'}`}>
                  {nft.unlocked ? nft.tier[0] : '🔒'}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold">{nft.name}</h4>
                    {nft.unlocked && <span className="text-success">✓</span>}
                  </div>
                  <p className="text-sm text-text-muted mb-2">{nft.requirement}</p>
                  
                  {!nft.unlocked && (
                    <div className="w-full bg-surface-hover rounded-full h-2">
                      <div 
                        className="h-2 bg-primary rounded-full transition-all duration-500"
                        style={{ width: `${(nft.progress / nft.maxProgress) * 100}%` }}
                      />
                    </div>
                  )}
                </div>
                
                <div className="text-right">
                  <div className="text-sm text-text-muted">{nft.rarity}</div>
                  <div className="text-xs text-text-muted">{nft.holders} holders</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NFT Utility */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">NFT Benefits</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <h4 className="font-semibold text-accent">Profile Status</h4>
            <ul className="text-sm text-text-muted space-y-1">
              <li>• Display highest tier on Farcaster profile</li>
              <li>• Special badge in social interactions</li>
              <li>• Priority in tournament matchmaking</li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-success">Exclusive Access</h4>
            <ul className="text-sm text-text-muted space-y-1">
              <li>• Higher tier = better airdrop eligibility</li>
              <li>• VIP tournaments for Gold+ holders</li>
              <li>• Early access to new game modes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import GameCanvas from './components/GameCanvas';
import PlayerStats from './components/PlayerStats';
import PowerUpShop from './components/PowerUpShop';
import Tournament from './components/Tournament';
import Leaderboard from './components/Leaderboard';
import NFTGallery from './components/NFTGallery';
import ChallengeSystem from './components/ChallengeSystem';
import { useGameState } from './hooks/useGameState';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const { address, isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('game');
  const { gameState, updateGameState } = useGameState();
  const { createSession } = usePaymentContext();

  // Initialize game state for new users
  useEffect(() => {
    if (isConnected && !gameState.initialized) {
      updateGameState({
        initialized: true,
        highScore: 0,
        totalGamesPlayed: 0,
        skillRating: 0,
        currentStreak: 0,
        powerUpsInventory: {},
        seasonPassActive: false,
        ownedNFTs: []
      });
    }
  }, [isConnected, gameState.initialized, updateGameState]);

  const handleGameComplete = (score, combo) => {
    const newHighScore = Math.max(score, gameState.highScore);
    const newStreak = score > gameState.highScore ? gameState.currentStreak + 1 : 0;
    
    updateGameState({
      highScore: newHighScore,
      totalGamesPlayed: gameState.totalGamesPlayed + 1,
      currentStreak: newStreak,
      lastPlayedAt: new Date().toISOString()
    });

    // Check for achievement milestones
    checkAchievements(newHighScore);
  };

  const checkAchievements = (score) => {
    const milestones = [1000, 10000, 50000, 100000, 500000];
    const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
    
    milestones.forEach((milestone, index) => {
      if (score >= milestone && !gameState.ownedNFTs.includes(tiers[index])) {
        // Trigger NFT mint notification
        showNFTMintModal(tiers[index]);
      }
    });
  };

  const showNFTMintModal = (tier) => {
    // This would trigger the NFT minting flow
    console.log(`${tier} NFT milestone reached!`);
  };

  const tabs = [
    { id: 'game', label: 'Game', icon: '🎮' },
    { id: 'stats', label: 'Stats', icon: '📊' },
    { id: 'shop', label: 'Shop', icon: '🛒' },
    { id: 'tournament', label: 'Tournament', icon: '🏆' },
    { id: 'leaderboard', label: 'Leaderboard', icon: '👑' },
    { id: 'nfts', label: 'NFTs', icon: '🎨' },
    { id: 'challenges', label: 'Challenges', icon: '⚔️' }
  ];

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header />
      
      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
        {/* Hero Section - Only show when not connected */}
        {!isConnected && (
          <div className="text-center py-12 mb-8">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-vault bg-clip-text text-transparent">
              ArcadeVault
            </h1>
            <p className="text-xl md:text-2xl text-text-muted mb-8">
              Play. Earn. Prove. Your skills are your currency.
            </p>
            <div className="flex justify-center">
              <ConnectButton />
            </div>
          </div>
        )}

        {/* Connected User Interface */}
        {isConnected && (
          <>
            {/* Tab Navigation */}
            <div className="mb-8">
              <div className="flex overflow-x-auto gap-2 pb-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-primary text-white shadow-glow'
                        : 'bg-surface hover:bg-surface-hover text-text-muted'
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span className="text-sm font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="mb-8">
              {activeTab === 'game' && (
                <GameCanvas 
                  onGameComplete={handleGameComplete}
                  gameState={gameState}
                />
              )}
              {activeTab === 'stats' && <PlayerStats gameState={gameState} />}
              {activeTab === 'shop' && <PowerUpShop gameState={gameState} updateGameState={updateGameState} />}
              {activeTab === 'tournament' && <Tournament />}
              {activeTab === 'leaderboard' && <Leaderboard />}
              {activeTab === 'nfts' && <NFTGallery gameState={gameState} />}
              {activeTab === 'challenges' && <ChallengeSystem />}
            </div>
          </>
        )}
      </main>

      {/* Quick Play Button (Always Visible) */}
      {isConnected && (
        <button
          onClick={() => setActiveTab('game')}
          className={`fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg transition-all duration-300 z-50 ${
            activeTab === 'game' 
              ? 'bg-accent animate-glow' 
              : 'bg-primary hover:bg-purple-600'
          }`}
        >
          <span className="text-2xl">🎮</span>
        </button>
      )}
    </div>
  );
}

export default App;
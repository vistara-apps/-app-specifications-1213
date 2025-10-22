import { useState, useEffect } from 'react';

export function useGameState() {
  const [gameState, setGameState] = useState(() => {
    // Load from localStorage on initialization
    const saved = localStorage.getItem('arcadeVaultGameState');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Failed to parse saved game state:', error);
      }
    }
    
    return {
      initialized: false,
      highScore: 0,
      totalGamesPlayed: 0,
      skillRating: 0,
      currentStreak: 0,
      powerUpsInventory: {},
      seasonPassActive: false,
      ownedNFTs: [],
      createdAt: new Date().toISOString(),
      lastPlayedAt: null
    };
  });

  // Save to localStorage whenever gameState changes
  useEffect(() => {
    localStorage.setItem('arcadeVaultGameState', JSON.stringify(gameState));
  }, [gameState]);

  const updateGameState = (updates) => {
    setGameState(prevState => ({
      ...prevState,
      ...updates
    }));
  };

  const resetGameState = () => {
    const resetState = {
      initialized: false,
      highScore: 0,
      totalGamesPlayed: 0,
      skillRating: 0,
      currentStreak: 0,
      powerUpsInventory: {},
      seasonPassActive: false,
      ownedNFTs: [],
      createdAt: new Date().toISOString(),
      lastPlayedAt: null
    };
    setGameState(resetState);
  };

  return {
    gameState,
    updateGameState,
    resetGameState
  };
}
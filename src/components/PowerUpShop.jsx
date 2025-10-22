import React, { useState } from 'react';
import { Shield, Clock, Zap, Save, ShoppingCart, Coins } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function PowerUpShop({ gameState, updateGameState }) {
  const [selectedPowerUp, setSelectedPowerUp] = useState(null);
  const [purchasing, setPurchasing] = useState(false);
  const { createSession } = usePaymentContext();

  const powerUps = [
    {
      id: 'shield',
      name: 'Shield',
      description: 'Protects you from one mistake',
      price: '0.002',
      icon: Shield,
      color: 'text-success',
      bgColor: 'bg-success/20',
      effect: 'One-time protection from collision'
    },
    {
      id: 'timeSlow',
      name: 'Time Slow',
      description: '5 seconds of slow motion',
      price: '0.003',
      icon: Clock,
      color: 'text-accent',
      bgColor: 'bg-accent/20',
      effect: 'Reduces game speed by 50%'
    },
    {
      id: 'scoreBoost',
      name: 'Score Boost',
      description: '2x score multiplier for 30s',
      price: '0.002',
      icon: Zap,
      color: 'text-warning',
      bgColor: 'bg-warning/20',
      effect: 'Doubles all points earned'
    },
    {
      id: 'checkpoint',
      name: 'Checkpoint Save',
      description: 'Resume from last checkpoint',
      price: '0.005',
      icon: Save,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
      effect: 'Creates a save point in the game'
    }
  ];

  const handlePurchase = async (powerUp) => {
    try {
      setPurchasing(true);
      setSelectedPowerUp(powerUp.id);

      // Process payment
      await createSession();

      // Add power-up to inventory
      const currentInventory = gameState.powerUpsInventory || {};
      const newInventory = {
        ...currentInventory,
        [powerUp.id]: (currentInventory[powerUp.id] || 0) + 1
      };

      updateGameState({
        powerUpsInventory: newInventory
      });

      console.log(`Purchased ${powerUp.name} successfully!`);
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setPurchasing(false);
      setSelectedPowerUp(null);
    }
  };

  const getInventoryCount = (powerUpId) => {
    return gameState.powerUpsInventory?.[powerUpId] || 0;
  };

  return (
    <div className="space-y-8">
      {/* Shop Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <ShoppingCart className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-bold">Power-Up Shop</h2>
        </div>
        <p className="text-text-muted mb-4">
          Enhance your gameplay with powerful upgrades. Purchase power-ups to use during your games.
        </p>
        
        {/* Wallet Balance Display */}
        <div className="flex items-center gap-2 text-sm">
          <Coins className="w-4 h-4 text-warning" />
          <span className="text-text-muted">Connected wallet ready for purchases</span>
        </div>
      </div>

      {/* Current Inventory */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Your Inventory</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {powerUps.map((powerUp) => {
            const count = getInventoryCount(powerUp.id);
            return (
              <div key={powerUp.id} className={`p-4 rounded-lg border ${count > 0 ? 'border-primary' : 'border-surface-hover'}`}>
                <div className="flex items-center gap-2 mb-2">
                  <powerUp.icon className={`w-5 h-5 ${powerUp.color}`} />
                  <span className="font-medium">{powerUp.name}</span>
                </div>
                <div className="text-2xl font-bold">{count}</div>
                <div className="text-sm text-text-muted">Available</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Power-Up Store */}
      <div className="grid md:grid-cols-2 gap-6">
        {powerUps.map((powerUp) => (
          <div key={powerUp.id} className="bg-surface rounded-lg p-6 border border-surface-hover hover:border-primary/50 transition-colors">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-lg ${powerUp.bgColor}`}>
                <powerUp.icon className={`w-6 h-6 ${powerUp.color}`} />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold">{powerUp.name}</h3>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{powerUp.price} ETH</div>
                    <div className="text-sm text-text-muted">~$6 USD</div>
                  </div>
                </div>
                
                <p className="text-text-muted mb-3">{powerUp.description}</p>
                
                <div className="bg-surface-hover/50 rounded-lg p-3 mb-4">
                  <div className="text-sm font-medium mb-1">Effect:</div>
                  <div className="text-sm text-text-muted">{powerUp.effect}</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-text-muted">
                    Owned: <span className="font-medium">{getInventoryCount(powerUp.id)}</span>
                  </div>
                  
                  <button
                    onClick={() => handlePurchase(powerUp)}
                    disabled={purchasing && selectedPowerUp === powerUp.id}
                    className="px-4 py-2 bg-primary hover:bg-purple-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-medium transition-colors flex items-center gap-2"
                  >
                    {purchasing && selectedPowerUp === powerUp.id ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Processing...
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Buy Now
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Usage Instructions */}
      <div className="bg-surface/50 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">How to Use Power-Ups</h3>
        <div className="space-y-3 text-sm text-text-muted">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">1</div>
            <div>
              <div className="font-medium text-text">Purchase Power-Ups</div>
              <div>Buy power-ups here in the shop using ETH</div>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">2</div>
            <div>
              <div className="font-medium text-text">Start Playing</div>
              <div>Go to the Game tab and start a new game session</div>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">3</div>
            <div>
              <div className="font-medium text-text">Activate During Game</div>
              <div>Use power-ups when you need them most during gameplay</div>
            </div>
          </div>
        </div>
      </div>

      {/* Season Pass Upsell */}
      {!gameState.seasonPassActive && (
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/30">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 gradient-vault rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">✨</span>
            </div>
            <h3 className="text-xl font-bold">Season Pass Premium</h3>
          </div>
          
          <p className="text-text-muted mb-4">
            Upgrade to Season Pass for exclusive benefits: 25% off all power-ups, exclusive tournaments, and bonus NFT drops.
          </p>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-bold">0.05 ETH/month</div>
              <div className="text-sm text-text-muted">~$120 USD</div>
            </div>
            
            <button className="px-6 py-3 gradient-vault rounded-lg font-semibold text-white hover:opacity-90 transition-opacity">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
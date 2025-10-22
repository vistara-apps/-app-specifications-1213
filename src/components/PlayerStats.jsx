import React from 'react';
import { Trophy, Target, TrendingUp, Calendar, Zap, Star } from 'lucide-react';

export default function PlayerStats({ gameState }) {
  const stats = [
    {
      icon: Trophy,
      label: 'High Score',
      value: gameState.highScore || 0,
      color: 'text-warning'
    },
    {
      icon: Target,
      label: 'Games Played',
      value: gameState.totalGamesPlayed || 0,
      color: 'text-accent'
    },
    {
      icon: TrendingUp,
      label: 'Current Streak',
      value: gameState.currentStreak || 0,
      color: 'text-success'
    },
    {
      icon: Zap,
      label: 'Skill Rating',
      value: `${gameState.skillRating || 0}/1000`,
      color: 'text-primary'
    },
    {
      icon: Star,
      label: 'NFTs Owned',
      value: gameState.ownedNFTs?.length || 0,
      color: 'text-accent'
    },
    {
      icon: Calendar,
      label: 'Days Active',
      value: gameState.createdAt ? Math.ceil((Date.now() - new Date(gameState.createdAt)) / (1000 * 60 * 60 * 24)) : 0,
      color: 'text-text-muted'
    }
  ];

  const achievements = [
    {
      name: 'First Steps',
      description: 'Play your first game',
      achieved: gameState.totalGamesPlayed > 0,
      progress: Math.min(gameState.totalGamesPlayed, 1),
      max: 1
    },
    {
      name: 'Getting Started',
      description: 'Reach 1,000 points',
      achieved: gameState.highScore >= 1000,
      progress: Math.min(gameState.highScore, 1000),
      max: 1000
    },
    {
      name: 'Skilled Player',
      description: 'Reach 10,000 points',
      achieved: gameState.highScore >= 10000,
      progress: Math.min(gameState.highScore, 10000),
      max: 10000
    },
    {
      name: 'Expert Gamer',
      description: 'Reach 50,000 points',
      achieved: gameState.highScore >= 50000,
      progress: Math.min(gameState.highScore, 50000),
      max: 50000
    },
    {
      name: 'Dedicated Player',
      description: 'Play 50 games',
      achieved: gameState.totalGamesPlayed >= 50,
      progress: Math.min(gameState.totalGamesPlayed, 50),
      max: 50
    },
    {
      name: 'Streak Master',
      description: 'Achieve a 10-game win streak',
      achieved: gameState.currentStreak >= 10,
      progress: Math.min(gameState.currentStreak, 10),
      max: 10
    }
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 gradient-vault rounded-full flex items-center justify-center">
            <span className="text-2xl font-bold text-white">
              {gameState.username ? gameState.username[0].toUpperCase() : 'P'}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Player Profile</h2>
            <p className="text-text-muted">
              Member since {gameState.createdAt ? new Date(gameState.createdAt).toLocaleDateString() : 'Today'}
            </p>
          </div>
        </div>

        {/* Season Pass Status */}
        <div className={`p-4 rounded-lg border ${gameState.seasonPassActive ? 'border-primary bg-primary/10' : 'border-surface-hover'}`}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Season Pass</h3>
              <p className="text-sm text-text-muted">
                {gameState.seasonPassActive ? 'Active - Premium benefits enabled' : 'Inactive - Upgrade for exclusive rewards'}
              </p>
            </div>
            {!gameState.seasonPassActive && (
              <button className="px-4 py-2 bg-primary hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                Upgrade
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-surface rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
              <span className="text-sm text-text-muted">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-6">Achievements</h3>
        <div className="space-y-4">
          {achievements.map((achievement, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    achievement.achieved ? 'bg-success' : 'bg-surface-hover'
                  }`}>
                    {achievement.achieved ? '✓' : '○'}
                  </div>
                  <div>
                    <h4 className={`font-semibold ${achievement.achieved ? 'text-success' : 'text-text'}`}>
                      {achievement.name}
                    </h4>
                    <p className="text-sm text-text-muted">{achievement.description}</p>
                  </div>
                </div>
                <div className="text-sm text-text-muted">
                  {achievement.progress}/{achievement.max}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-surface-hover rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-500 ${
                    achievement.achieved ? 'bg-success' : 'bg-primary'
                  }`}
                  style={{ width: `${(achievement.progress / achievement.max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {gameState.lastPlayedAt ? (
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span>Last played: {new Date(gameState.lastPlayedAt).toLocaleString()}</span>
            </div>
          ) : (
            <div className="text-text-muted text-sm">No recent activity</div>
          )}
          
          {gameState.highScore > 0 && (
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-warning rounded-full"></div>
              <span>High score achieved: {gameState.highScore} points</span>
            </div>
          )}
          
          {gameState.ownedNFTs?.length > 0 && (
            <div className="flex items-center gap-3 text-sm">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span>NFTs collected: {gameState.ownedNFTs.length}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
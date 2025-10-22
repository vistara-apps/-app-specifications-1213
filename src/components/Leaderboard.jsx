import React, { useState } from 'react';
import { Trophy, TrendingUp, Calendar, Users, Medal, Crown, Star } from 'lucide-react';

export default function Leaderboard() {
  const [timeFrame, setTimeFrame] = useState('allTime');
  const [category, setCategory] = useState('highScore');

  const timeFrames = [
    { id: 'daily', label: 'Today', icon: '📅' },
    { id: 'weekly', label: 'This Week', icon: '📊' },
    { id: 'monthly', label: 'This Month', icon: '🗓️' },
    { id: 'allTime', label: 'All Time', icon: '⭐' }
  ];

  const categories = [
    { id: 'highScore', label: 'High Score', icon: Trophy },
    { id: 'totalGames', label: 'Games Played', icon: TrendingUp },
    { id: 'winStreak', label: 'Win Streak', icon: Star },
    { id: 'skillRating', label: 'Skill Rating', icon: Medal }
  ];

  // Mock leaderboard data
  const getLeaderboardData = () => {
    const baseData = [
      { rank: 1, player: 'CryptoGamer.eth', avatar: '🎮', value: 156750, change: '+2', nfts: 5, verified: true },
      { rank: 2, player: 'SkillMaster', avatar: '⚡', value: 143200, change: '=', nfts: 4, verified: true },
      { rank: 3, player: 'ArcadeKing', avatar: '👑', value: 139800, change: '+1', nfts: 4, verified: false },
      { rank: 4, player: 'You', avatar: '🌟', value: 128100, change: '-2', nfts: 2, verified: false },
      { rank: 5, player: 'GameWizard', avatar: '🧙', value: 121500, change: '+3', nfts: 3, verified: true },
      { rank: 6, player: 'ReflexPro', avatar: '🎯', value: 118900, change: '=', nfts: 3, verified: false },
      { rank: 7, player: 'SpeedRunner', avatar: '🏃', value: 115600, change: '+1', nfts: 2, verified: false },
      { rank: 8, player: 'DigitalNinja', avatar: '🥷', value: 112300, change: '-1', nfts: 3, verified: true },
      { rank: 9, player: 'PixelMaster', avatar: '🎨', value: 109800, change: '=', nfts: 2, verified: false },
      { rank: 10, player: 'CodeBreaker', avatar: '💻', value: 107200, change: '+2', nfts: 1, verified: false }
    ];

    // Adjust values based on category
    switch (category) {
      case 'totalGames':
        return baseData.map(item => ({ ...item, value: Math.floor(item.value / 1000) }));
      case 'winStreak':
        return baseData.map(item => ({ ...item, value: Math.floor(item.value / 10000) }));
      case 'skillRating':
        return baseData.map(item => ({ ...item, value: Math.floor(item.value / 200) }));
      default:
        return baseData;
    }
  };

  const leaderboardData = getLeaderboardData();

  const getValueSuffix = () => {
    switch (category) {
      case 'highScore': return ' pts';
      case 'totalGames': return ' games';
      case 'winStreak': return ' streak';
      case 'skillRating': return '/1000';
      default: return '';
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return '👑';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return rank;
    }
  };

  const getRankBg = (rank) => {
    switch (rank) {
      case 1: return 'bg-warning/20 border-warning/30';
      case 2: return 'bg-text-muted/20 border-text-muted/30';
      case 3: return 'bg-warning/10 border-warning/20';
      default: return 'bg-surface-hover border-surface-hover';
    }
  };

  return (
    <div className="space-y-8">
      {/* Leaderboard Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <Crown className="w-6 h-6 text-warning" />
          <h2 className="text-2xl font-bold">Global Leaderboard</h2>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          {/* Time Frame */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">Time Period</label>
            <div className="flex flex-wrap gap-2">
              {timeFrames.map((frame) => (
                <button
                  key={frame.id}
                  onClick={() => setTimeFrame(frame.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    timeFrame === frame.id
                      ? 'bg-primary text-white'
                      : 'bg-surface-hover hover:bg-surface text-text-muted'
                  }`}
                >
                  <span>{frame.icon}</span>
                  <span>{frame.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    category === cat.id
                      ? 'bg-accent text-black'
                      : 'bg-surface-hover hover:bg-surface text-text-muted'
                  }`}
                >
                  <cat.icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="grid md:grid-cols-3 gap-4 order-2 md:order-1">
        {leaderboardData.slice(0, 3).map((player, index) => (
          <div 
            key={player.rank}
            className={`relative p-6 rounded-lg border ${getRankBg(player.rank)} ${
              index === 0 ? 'md:order-2' : index === 1 ? 'md:order-1' : 'md:order-3'
            }`}
          >
            {/* Rank Badge */}
            <div className={`absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center text-lg ${
              player.rank === 1 ? 'bg-warning' : player.rank === 2 ? 'bg-text-muted' : 'bg-warning/70'
            }`}>
              {getRankIcon(player.rank)}
            </div>

            <div className="text-center pt-2">
              <div className="text-3xl mb-2">{player.avatar}</div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <h3 className="font-bold">{player.player}</h3>
                {player.verified && <span className="text-accent">✓</span>}
              </div>
              <div className="text-2xl font-bold text-primary mb-1">
                {player.value.toLocaleString()}{getValueSuffix()}
              </div>
              <div className="text-sm text-text-muted">
                {player.nfts} NFTs • Rank {player.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Rankings */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-6">Full Rankings</h3>
        
        <div className="space-y-2">
          {leaderboardData.map((player) => (
            <div 
              key={player.rank}
              className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                player.player === 'You'
                  ? 'bg-primary/20 border border-primary/30'
                  : 'bg-surface-hover hover:bg-surface'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  player.rank <= 3 ? getRankBg(player.rank).split(' ')[0] : 'bg-surface'
                }`}>
                  {getRankIcon(player.rank)}
                </div>

                {/* Player Info */}
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{player.avatar}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${player.player === 'You' ? 'text-primary' : 'text-text'}`}>
                        {player.player}
                      </span>
                      {player.verified && (
                        <span className="text-accent" title="Verified Player">✓</span>
                      )}
                    </div>
                    <div className="text-sm text-text-muted">
                      {player.nfts} NFTs owned
                    </div>
                  </div>
                </div>
              </div>

              {/* Score and Change */}
              <div className="text-right">
                <div className="text-lg font-bold">
                  {player.value.toLocaleString()}{getValueSuffix()}
                </div>
                <div className={`text-sm flex items-center gap-1 ${
                  player.change.includes('+') ? 'text-success' :
                  player.change.includes('-') ? 'text-danger' :
                  'text-text-muted'
                }`}>
                  {player.change !== '=' && (
                    <span>{player.change.includes('+') ? '↗' : '↘'}</span>
                  )}
                  <span>{player.change}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="mt-6 text-center">
          <button className="px-6 py-3 bg-primary hover:bg-purple-600 rounded-lg font-medium transition-colors">
            Load More Players
          </button>
        </div>
      </div>

      {/* Leaderboard Stats */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg p-6 text-center">
          <Users className="w-8 h-8 text-accent mx-auto mb-3" />
          <div className="text-2xl font-bold">2,847</div>
          <div className="text-text-muted">Total Players</div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 text-center">
          <TrendingUp className="w-8 h-8 text-success mx-auto mb-3" />
          <div className="text-2xl font-bold">156,750</div>
          <div className="text-text-muted">Highest Score</div>
        </div>
        
        <div className="bg-surface rounded-lg p-6 text-center">
          <Calendar className="w-8 h-8 text-warning mx-auto mb-3" />
          <div className="text-2xl font-bold">47</div>
          <div className="text-text-muted">Days Active</div>
        </div>
      </div>
    </div>
  );
}
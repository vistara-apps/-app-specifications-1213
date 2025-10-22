import React, { useState, useEffect } from 'react';
import { Trophy, Clock, Users, DollarSign, Medal, Star } from 'lucide-react';

export default function Tournament() {
  const [timeRemaining, setTimeRemaining] = useState(null);
  const [tournamentStatus, setTournamentStatus] = useState('upcoming'); // upcoming, active, ended

  // Mock tournament data
  const currentTournament = {
    id: 'weekly-lightning-1',
    name: 'Weekly Lightning Tournament',
    entryFee: '0.01',
    prizePool: '2.5',
    participants: 147,
    maxParticipants: 500,
    startTime: new Date(Date.now() + 2 * 60 * 60 * 1000), // 2 hours from now
    endTime: new Date(Date.now() + 74 * 60 * 60 * 1000), // 74 hours from now
    rules: [
      'Unlimited attempts during tournament window',
      'Best score counts for final ranking',
      'Power-ups allowed and encouraged',
      'Must maintain Base wallet connection'
    ]
  };

  const leaderboard = [
    { rank: 1, player: 'CryptoGamer.eth', score: 89750, prize: '1.25 ETH' },
    { rank: 2, player: 'SkillMaster', score: 87200, prize: '0.75 ETH' },
    { rank: 3, player: 'ArcadeKing', score: 84900, prize: '0.35 ETH' },
    { rank: 4, player: 'You', score: 82100, prize: '0.08 ETH' },
    { rank: 5, player: 'GameWizard', score: 79800, prize: '0.05 ETH' },
    { rank: 6, player: 'ReflexPro', score: 77500, prize: '0.02 ETH' },
  ];

  const prizeDistribution = [
    { place: '1st', percentage: '50%', amount: '1.25 ETH' },
    { place: '2nd-3rd', percentage: '30%', amount: '0.75 ETH' },
    { place: '4th-10th', percentage: '15%', amount: '0.375 ETH' },
    { place: 'Random 20', percentage: '5%', amount: '0.125 ETH' }
  ];

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const start = currentTournament.startTime.getTime();
      const end = currentTournament.endTime.getTime();

      if (now < start) {
        setTournamentStatus('upcoming');
        setTimeRemaining(start - now);
      } else if (now < end) {
        setTournamentStatus('active');
        setTimeRemaining(end - now);
      } else {
        setTournamentStatus('ended');
        setTimeRemaining(0);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentTournament]);

  const formatTime = (ms) => {
    if (!ms) return '00:00:00';
    
    const hours = Math.floor(ms / (1000 * 60 * 60));
    const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((ms % (1000 * 60)) / 1000);
    
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const getStatusColor = () => {
    switch (tournamentStatus) {
      case 'upcoming': return 'text-warning';
      case 'active': return 'text-success';
      case 'ended': return 'text-text-muted';
      default: return 'text-text';
    }
  };

  const getStatusBg = () => {
    switch (tournamentStatus) {
      case 'upcoming': return 'bg-warning/20 border-warning/30';
      case 'active': return 'bg-success/20 border-success/30';
      case 'ended': return 'bg-surface-hover border-surface-hover';
      default: return 'bg-surface border-surface-hover';
    }
  };

  return (
    <div className="space-y-8">
      {/* Tournament Header */}
      <div className={`rounded-lg p-6 border ${getStatusBg()}`}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold mb-2">{currentTournament.name}</h2>
            <div className="flex items-center gap-4 text-sm text-text-muted">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{currentTournament.participants}/{currentTournament.maxParticipants} players</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                <span>{currentTournament.prizePool} ETH Prize Pool</span>
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <div className={`text-lg font-bold ${getStatusColor()}`}>
              {tournamentStatus === 'upcoming' && 'Starts In'}
              {tournamentStatus === 'active' && 'Ends In'}
              {tournamentStatus === 'ended' && 'Tournament Ended'}
            </div>
            {timeRemaining > 0 && (
              <div className="text-2xl font-mono font-bold">
                {formatTime(timeRemaining)}
              </div>
            )}
          </div>
        </div>

        {/* Tournament Status Banner */}
        <div className={`p-4 rounded-lg ${getStatusBg()}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${tournamentStatus === 'active' ? 'bg-success animate-pulse' : tournamentStatus === 'upcoming' ? 'bg-warning' : 'bg-text-muted'}`}></div>
              <span className="font-semibold">
                {tournamentStatus === 'upcoming' && 'Tournament Starting Soon'}
                {tournamentStatus === 'active' && 'Tournament Live - Play Now!'}
                {tournamentStatus === 'ended' && 'Tournament Complete'}
              </span>
            </div>
            
            {tournamentStatus !== 'ended' && (
              <button className="px-6 py-2 bg-primary hover:bg-purple-600 rounded-lg font-semibold transition-colors">
                {tournamentStatus === 'upcoming' ? 'Register (0.01 ETH)' : 'Play Tournament'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Tournament Details */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Prize Distribution */}
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-warning" />
            Prize Distribution
          </h3>
          <div className="space-y-3">
            {prizeDistribution.map((prize, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-surface-hover rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-warning' : index === 1 ? 'bg-text-muted' : index === 2 ? 'bg-warning/70' : 'bg-primary'
                  }`}>
                    {index === 0 ? '👑' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🎲'}
                  </div>
                  <div>
                    <div className="font-semibold">{prize.place}</div>
                    <div className="text-sm text-text-muted">{prize.percentage} of pool</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-success">{prize.amount}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tournament Rules */}
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-accent" />
            Tournament Rules
          </h3>
          <div className="space-y-3">
            {currentTournament.rules.map((rule, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">
                  {index + 1}
                </div>
                <span className="text-text-muted">{rule}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-accent" />
              <span className="font-semibold text-accent">Tournament Duration</span>
            </div>
            <div className="text-sm text-text-muted">
              72-hour competitive window starting Friday 6PM UTC
            </div>
          </div>
        </div>
      </div>

      {/* Live Leaderboard */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Medal className="w-5 h-5 text-warning" />
            Live Leaderboard
          </h3>
          <div className="text-sm text-text-muted">
            Updated every 30 seconds
          </div>
        </div>

        <div className="space-y-2">
          {leaderboard.map((entry, index) => (
            <div 
              key={index} 
              className={`flex items-center justify-between p-4 rounded-lg transition-colors ${
                entry.player === 'You' 
                  ? 'bg-primary/20 border border-primary/30' 
                  : 'bg-surface-hover hover:bg-surface'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                  entry.rank === 1 ? 'bg-warning text-black' :
                  entry.rank === 2 ? 'bg-text-muted text-black' :
                  entry.rank === 3 ? 'bg-warning/70 text-black' :
                  'bg-surface text-text'
                }`}>
                  {entry.rank <= 3 ? (
                    entry.rank === 1 ? '👑' : entry.rank === 2 ? '🥈' : '🥉'
                  ) : entry.rank}
                </div>
                
                <div>
                  <div className={`font-semibold ${entry.player === 'You' ? 'text-primary' : 'text-text'}`}>
                    {entry.player}
                  </div>
                  <div className="text-sm text-text-muted">
                    {entry.score.toLocaleString()} points
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="font-bold text-success">{entry.prize}</div>
                <div className="text-xs text-text-muted">Prize</div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Leaderboard */}
        <div className="mt-6 text-center">
          <button className="px-6 py-2 bg-surface-hover hover:bg-surface rounded-lg font-medium transition-colors">
            View Full Leaderboard (147 players)
          </button>
        </div>
      </div>

      {/* Upcoming Tournaments */}
      <div className="bg-surface rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Upcoming Tournaments</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-surface-hover rounded-lg">
            <div>
              <h4 className="font-semibold">Monthly Championship</h4>
              <p className="text-sm text-text-muted">Higher stakes, bigger prizes</p>
            </div>
            <div className="text-right">
              <div className="font-bold">0.05 ETH entry</div>
              <div className="text-sm text-text-muted">Next Friday</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between p-4 bg-surface-hover rounded-lg">
            <div>
              <h4 className="font-semibold">Season Finale</h4>
              <p className="text-sm text-text-muted">Ultimate showdown</p>
            </div>
            <div className="text-right">
              <div className="font-bold">Invitation Only</div>
              <div className="text-sm text-text-muted">Dec 31st</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
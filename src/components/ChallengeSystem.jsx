import React, { useState } from 'react';
import { Swords, Send, Users, Trophy, Clock, Target } from 'lucide-react';

export default function ChallengeSystem() {
  const [activeTab, setActiveTab] = useState('received');
  const [selectedFriend, setSelectedFriend] = useState('');
  const [challengeStake, setChallengeStake] = useState('bragging');

  const challengeTabs = [
    { id: 'received', label: 'Received', count: 3 },
    { id: 'sent', label: 'Sent', count: 2 },
    { id: 'completed', label: 'Completed', count: 8 },
    { id: 'send', label: 'Send New', count: 0 }
  ];

  const receivedChallenges = [
    {
      id: 1,
      challenger: 'CryptoGamer.eth',
      avatar: '🎮',
      stake: '0.005 ETH',
      stakeType: 'eth',
      message: 'Think you can beat my score?',
      expiresIn: '23h 45m',
      targetScore: 45000,
      status: 'pending'
    },
    {
      id: 2,
      challenger: 'SkillMaster',
      avatar: '⚡',
      stake: 'Bragging Rights',
      stakeType: 'bragging',
      message: 'Friendly competition!',
      expiresIn: '15h 30m',
      targetScore: 38500,
      status: 'pending'
    },
    {
      id: 3,
      challenger: 'ArcadeKing',
      avatar: '👑',
      stake: 'Silver NFT',
      stakeType: 'nft',
      message: 'Winner takes my Silver NFT',
      expiresIn: '8h 15m',
      targetScore: 52000,
      status: 'pending'
    }
  ];

  const sentChallenges = [
    {
      id: 4,
      challenged: 'GameWizard',
      avatar: '🧙',
      stake: '0.003 ETH',
      stakeType: 'eth',
      message: 'Let\'s see what you got!',
      expiresIn: '18h 20m',
      myScore: 42000,
      status: 'waiting'
    },
    {
      id: 5,
      challenged: 'ReflexPro',
      avatar: '🎯',
      stake: 'Bragging Rights',
      stakeType: 'bragging',
      message: 'Beat this if you can',
      expiresIn: '6h 45m',
      myScore: 39800,
      status: 'waiting'
    }
  ];

  const completedChallenges = [
    {
      id: 6,
      opponent: 'PixelMaster',
      avatar: '🎨',
      stake: '0.002 ETH',
      result: 'won',
      myScore: 41000,
      theirScore: 38500,
      completedAt: '2 days ago'
    },
    {
      id: 7,
      opponent: 'SpeedRunner',
      avatar: '🏃',
      stake: 'Bragging Rights',
      result: 'lost',
      myScore: 35000,
      theirScore: 47500,
      completedAt: '3 days ago'
    },
    {
      id: 8,
      opponent: 'DigitalNinja',
      avatar: '🥷',
      stake: 'Bronze NFT',
      result: 'won',
      myScore: 44000,
      theirScore: 41200,
      completedAt: '5 days ago'
    }
  ];

  const friends = [
    { id: 'friend1', name: 'CryptoGamer.eth', avatar: '🎮', online: true },
    { id: 'friend2', name: 'SkillMaster', avatar: '⚡', online: false },
    { id: 'friend3', name: 'GameWizard', avatar: '🧙', online: true },
    { id: 'friend4', name: 'ReflexPro', avatar: '🎯', online: true },
    { id: 'friend5', name: 'PixelMaster', avatar: '🎨', online: false }
  ];

  const stakeOptions = [
    { id: 'bragging', label: 'Bragging Rights', value: 'Free' },
    { id: 'small', label: 'Small Bet', value: '0.001 ETH' },
    { id: 'medium', label: 'Medium Bet', value: '0.005 ETH' },
    { id: 'large', label: 'High Stakes', value: '0.01 ETH' },
    { id: 'nft', label: 'NFT Wager', value: 'Your NFT vs Mine' }
  ];

  const handleAcceptChallenge = (challenge) => {
    console.log('Accepting challenge:', challenge.id);
    // This would redirect to game with challenge parameters
  };

  const handleDeclineChallenge = (challenge) => {
    console.log('Declining challenge:', challenge.id);
    // This would decline the challenge
  };

  const handleSendChallenge = () => {
    if (!selectedFriend || !challengeStake) return;
    
    console.log('Sending challenge:', { friend: selectedFriend, stake: challengeStake });
    // This would send the challenge
  };

  const getResultColor = (result) => {
    switch (result) {
      case 'won': return 'text-success';
      case 'lost': return 'text-danger';
      default: return 'text-text-muted';
    }
  };

  const getResultIcon = (result) => {
    switch (result) {
      case 'won': return '🏆';
      case 'lost': return '💔';
      default: return '⚖️';
    }
  };

  return (
    <div className="space-y-8">
      {/* Challenge Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Swords className="w-6 h-6 text-accent" />
          <h2 className="text-2xl font-bold">Challenges</h2>
        </div>
        <p className="text-text-muted mb-6">
          Challenge friends, compete for stakes, and prove your skills in head-to-head battles.
        </p>

        {/* Challenge Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-success">12</div>
            <div className="text-sm text-text-muted">Wins</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-danger">5</div>
            <div className="text-sm text-text-muted">Losses</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-warning">0.024</div>
            <div className="text-sm text-text-muted">ETH Won</div>
          </div>
          <div className="text-center p-4 bg-surface-hover rounded-lg">
            <div className="text-2xl font-bold text-accent">71%</div>
            <div className="text-sm text-text-muted">Win Rate</div>
          </div>
        </div>
      </div>

      {/* Challenge Tabs */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex flex-wrap gap-2 mb-6">
          {challengeTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'bg-surface-hover hover:bg-surface text-text-muted'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count > 0 && (
                <span className="px-2 py-1 bg-accent text-black text-xs rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="space-y-4">
          {activeTab === 'received' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Target className="w-5 h-5" />
                Incoming Challenges
              </h3>
              {receivedChallenges.map((challenge) => (
                <div key={challenge.id} className="p-4 bg-surface-hover rounded-lg border border-accent/20">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{challenge.avatar}</span>
                      <div>
                        <h4 className="font-bold">{challenge.challenger}</h4>
                        <p className="text-sm text-text-muted">{challenge.message}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-primary">{challenge.stake}</div>
                      <div className="text-sm text-text-muted">Stakes</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="text-sm text-text-muted">
                      Target: <span className="font-medium text-warning">{challenge.targetScore.toLocaleString()}</span> points
                    </div>
                    <div className="flex items-center gap-1 text-sm text-text-muted">
                      <Clock className="w-4 h-4" />
                      {challenge.expiresIn}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleAcceptChallenge(challenge)}
                      className="flex-1 px-4 py-2 bg-success hover:bg-green-600 rounded-lg font-medium transition-colors"
                    >
                      Accept Challenge
                    </button>
                    <button
                      onClick={() => handleDeclineChallenge(challenge)}
                      className="px-4 py-2 bg-danger hover:bg-red-600 rounded-lg font-medium transition-colors"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'sent' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Send className="w-5 h-5" />
                Waiting for Response
              </h3>
              {sentChallenges.map((challenge) => (
                <div key={challenge.id} className="p-4 bg-surface-hover rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{challenge.avatar}</span>
                      <div>
                        <h4 className="font-bold">{challenge.challenged}</h4>
                        <p className="text-sm text-text-muted">{challenge.message}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="font-bold text-primary">{challenge.stake}</div>
                      <div className="text-sm text-text-muted">Stakes</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-text-muted">
                      Your Score: <span className="font-medium text-warning">{challenge.myScore.toLocaleString()}</span> points
                    </div>
                    <div className="flex items-center gap-1 text-sm text-text-muted">
                      <Clock className="w-4 h-4" />
                      {challenge.expiresIn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'completed' && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Challenge History
              </h3>
              {completedChallenges.map((challenge) => (
                <div key={challenge.id} className="p-4 bg-surface-hover rounded-lg">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{challenge.avatar}</span>
                      <div>
                        <h4 className="font-bold">{challenge.opponent}</h4>
                        <p className="text-sm text-text-muted">{challenge.completedAt}</p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className={`font-bold ${getResultColor(challenge.result)}`}>
                        {getResultIcon(challenge.result)} {challenge.result.toUpperCase()}
                      </div>
                      <div className="text-sm text-text-muted">{challenge.stake}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div>
                      You: <span className="font-medium">{challenge.myScore.toLocaleString()}</span>
                    </div>
                    <div>
                      Them: <span className="font-medium">{challenge.theirScore.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'send' && (
            <div className="space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Users className="w-5 h-5" />
                Send New Challenge
              </h3>
              
              {/* Friend Selection */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-3">
                  Select Friend to Challenge
                </label>
                <div className="grid md:grid-cols-2 gap-3">
                  {friends.map((friend) => (
                    <button
                      key={friend.id}
                      onClick={() => setSelectedFriend(friend.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                        selectedFriend === friend.id
                          ? 'border-primary bg-primary/10'
                          : 'border-surface-hover bg-surface-hover hover:bg-surface'
                      }`}
                    >
                      <span className="text-xl">{friend.avatar}</span>
                      <div className="text-left">
                        <div className="font-medium">{friend.name}</div>
                        <div className="flex items-center gap-2 text-sm text-text-muted">
                          <div className={`w-2 h-2 rounded-full ${friend.online ? 'bg-success' : 'bg-text-muted'}`}></div>
                          {friend.online ? 'Online' : 'Offline'}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Stake Selection */}
              <div>
                <label className="block text-sm font-medium text-text-muted mb-3">
                  Choose Stakes
                </label>
                <div className="space-y-2">
                  {stakeOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setChallengeStake(option.id)}
                      className={`flex items-center justify-between w-full p-3 rounded-lg border transition-colors ${
                        challengeStake === option.id
                          ? 'border-primary bg-primary/10'
                          : 'border-surface-hover bg-surface-hover hover:bg-surface'
                      }`}
                    >
                      <span className="font-medium">{option.label}</span>
                      <span className="text-text-muted">{option.value}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Send Button */}
              <button
                onClick={handleSendChallenge}
                disabled={!selectedFriend || !challengeStake}
                className="w-full px-6 py-3 bg-primary hover:bg-purple-600 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
              >
                Send Challenge
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Challenge Tips */}
      <div className="bg-surface/50 rounded-lg p-6">
        <h3 className="text-lg font-bold mb-4">Challenge Tips</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-accent">How Challenges Work</h4>
            <ul className="text-sm text-text-muted space-y-1">
              <li>• Send a challenge with your target score</li>
              <li>• Friend has 24 hours to accept or decline</li>
              <li>• Both players get one attempt to beat the score</li>
              <li>• Winner takes the agreed stakes</li>
            </ul>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-warning">Strategy</h4>
            <ul className="text-sm text-text-muted space-y-1">
              <li>• Set realistic but competitive target scores</li>
              <li>• Use power-ups strategically in challenges</li>
              <li>• Start with small stakes to build reputation</li>
              <li>• Challenge friends when they're online for faster response</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
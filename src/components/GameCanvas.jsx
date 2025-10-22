import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Play, Pause, RotateCcw, Trophy } from 'lucide-react';

export default function GameCanvas({ onGameComplete, gameState }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const gameStateRef = useRef({
    isPlaying: false,
    score: 0,
    combo: 0,
    lives: 3,
    speed: 2,
    obstacles: [],
    player: { x: 50, y: 300, size: 20 },
    powerUps: [],
    particles: []
  });

  const [displayScore, setDisplayScore] = useState(0);
  const [displayCombo, setDisplayCombo] = useState(0);
  const [displayLives, setDisplayLives] = useState(3);
  const [gameStatus, setGameStatus] = useState('waiting'); // waiting, playing, paused, gameOver

  // Game settings
  const CANVAS_WIDTH = 800;
  const CANVAS_HEIGHT = 400;
  const OBSTACLE_WIDTH = 30;
  const OBSTACLE_HEIGHT = 80;
  const POWER_UP_SIZE = 15;

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    // Set up responsive canvas
    const updateCanvasSize = () => {
      const container = canvas.parentElement;
      const containerWidth = container.clientWidth;
      const scale = Math.min(containerWidth / CANVAS_WIDTH, 1);
      
      canvas.style.width = `${CANVAS_WIDTH * scale}px`;
      canvas.style.height = `${CANVAS_HEIGHT * scale}px`;
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    return () => {
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  // Game loop
  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const game = gameStateRef.current;

    if (!game.isPlaying) return;

    // Clear canvas
    ctx.fillStyle = '#1a1625';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Update game logic
    updateGame(game);

    // Render game objects
    renderPlayer(ctx, game.player);
    renderObstacles(ctx, game.obstacles);
    renderPowerUps(ctx, game.powerUps);
    renderParticles(ctx, game.particles);
    renderUI(ctx, game);

    // Update display state
    setDisplayScore(game.score);
    setDisplayCombo(game.combo);
    setDisplayLives(game.lives);

    // Check game over
    if (game.lives <= 0) {
      endGame();
      return;
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, []);

  const updateGame = (game) => {
    // Move obstacles
    game.obstacles = game.obstacles.filter(obstacle => {
      obstacle.x -= game.speed;
      return obstacle.x + OBSTACLE_WIDTH > 0;
    });

    // Add new obstacles
    if (Math.random() < 0.02 + (game.score / 50000)) {
      game.obstacles.push({
        x: CANVAS_WIDTH,
        y: Math.random() * (CANVAS_HEIGHT - OBSTACLE_HEIGHT),
        width: OBSTACLE_WIDTH,
        height: OBSTACLE_HEIGHT
      });
    }

    // Move power-ups
    game.powerUps = game.powerUps.filter(powerUp => {
      powerUp.x -= game.speed;
      return powerUp.x + POWER_UP_SIZE > 0;
    });

    // Add new power-ups
    if (Math.random() < 0.005) {
      game.powerUps.push({
        x: CANVAS_WIDTH,
        y: Math.random() * (CANVAS_HEIGHT - POWER_UP_SIZE),
        size: POWER_UP_SIZE,
        type: Math.random() < 0.5 ? 'score' : 'shield'
      });
    }

    // Check collisions
    checkCollisions(game);

    // Update score
    game.score += Math.floor(game.speed);
    
    // Increase difficulty
    if (game.score % 5000 === 0) {
      game.speed += 0.1;
    }

    // Update particles
    game.particles = game.particles.filter(particle => particle.life > 0);
    game.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.life--;
    });
  };

  const checkCollisions = (game) => {
    const player = game.player;

    // Check obstacle collisions
    game.obstacles.forEach(obstacle => {
      if (player.x < obstacle.x + obstacle.width &&
          player.x + player.size > obstacle.x &&
          player.y < obstacle.y + obstacle.height &&
          player.y + player.size > obstacle.y) {
        
        // Hit obstacle
        game.lives--;
        game.combo = 0;
        addParticles(game, player.x, player.y, '#ff4757');
        
        // Remove the obstacle that was hit
        const index = game.obstacles.indexOf(obstacle);
        if (index > -1) {
          game.obstacles.splice(index, 1);
        }
      }
    });

    // Check power-up collisions
    game.powerUps = game.powerUps.filter(powerUp => {
      if (player.x < powerUp.x + powerUp.size &&
          player.x + player.size > powerUp.x &&
          player.y < powerUp.y + powerUp.size &&
          player.y + player.size > powerUp.y) {
        
        // Collected power-up
        if (powerUp.type === 'score') {
          game.score += 500;
          game.combo++;
        } else if (powerUp.type === 'shield') {
          game.lives = Math.min(game.lives + 1, 5);
        }
        
        addParticles(game, powerUp.x, powerUp.y, '#5eead4');
        return false; // Remove power-up
      }
      return true; // Keep power-up
    });
  };

  const addParticles = (game, x, y, color) => {
    for (let i = 0; i < 8; i++) {
      game.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 10,
        vy: (Math.random() - 0.5) * 10,
        life: 30,
        color
      });
    }
  };

  const renderPlayer = (ctx, player) => {
    ctx.fillStyle = '#a855f7';
    ctx.shadowColor = '#a855f7';
    ctx.shadowBlur = 20;
    ctx.fillRect(player.x, player.y, player.size, player.size);
    ctx.shadowBlur = 0;
  };

  const renderObstacles = (ctx, obstacles) => {
    ctx.fillStyle = '#ef4444';
    obstacles.forEach(obstacle => {
      ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
    });
  };

  const renderPowerUps = (ctx, powerUps) => {
    powerUps.forEach(powerUp => {
      ctx.fillStyle = powerUp.type === 'score' ? '#fbbf24' : '#10b981';
      ctx.shadowColor = powerUp.type === 'score' ? '#fbbf24' : '#10b981';
      ctx.shadowBlur = 15;
      ctx.fillRect(powerUp.x, powerUp.y, powerUp.size, powerUp.size);
      ctx.shadowBlur = 0;
    });
  };

  const renderParticles = (ctx, particles) => {
    particles.forEach(particle => {
      ctx.fillStyle = particle.color;
      ctx.globalAlpha = particle.life / 30;
      ctx.fillRect(particle.x, particle.y, 3, 3);
      ctx.globalAlpha = 1;
    });
  };

  const renderUI = (ctx, game) => {
    // Background overlay for text
    ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
    ctx.fillRect(10, 10, 200, 80);

    // Score
    ctx.fillStyle = '#ffffff';
    ctx.font = '20px monospace';
    ctx.fillText(`Score: ${game.score}`, 20, 35);

    // Combo
    if (game.combo > 0) {
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`Combo: ${game.combo}x`, 20, 55);
    }

    // Lives
    ctx.fillStyle = '#ef4444';
    ctx.fillText(`Lives: ${game.lives}`, 20, 75);
  };

  // Control handlers
  const handleMouseMove = useCallback((e) => {
    if (!gameStateRef.current.isPlaying) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_WIDTH / rect.width;
    const scaleY = CANVAS_HEIGHT / rect.height;

    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;

    gameStateRef.current.player.x = Math.max(0, Math.min(x - 10, CANVAS_WIDTH - 20));
    gameStateRef.current.player.y = Math.max(0, Math.min(y - 10, CANVAS_HEIGHT - 20));
  }, []);

  // Touch handlers for mobile
  const handleTouchMove = useCallback((e) => {
    e.preventDefault();
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      handleMouseMove(touch);
    }
  }, [handleMouseMove]);

  const startGame = () => {
    gameStateRef.current = {
      isPlaying: true,
      score: 0,
      combo: 0,
      lives: 3,
      speed: 2,
      obstacles: [],
      player: { x: 50, y: 300, size: 20 },
      powerUps: [],
      particles: []
    };
    setGameStatus('playing');
    gameLoop();
  };

  const pauseGame = () => {
    gameStateRef.current.isPlaying = false;
    setGameStatus('paused');
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const resumeGame = () => {
    gameStateRef.current.isPlaying = true;
    setGameStatus('playing');
    gameLoop();
  };

  const endGame = () => {
    gameStateRef.current.isPlaying = false;
    setGameStatus('gameOver');
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }

    // Report score to parent
    onGameComplete(gameStateRef.current.score, gameStateRef.current.combo);
  };

  const resetGame = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    gameStateRef.current.isPlaying = false;
    setGameStatus('waiting');
    setDisplayScore(0);
    setDisplayCombo(0);
    setDisplayLives(3);

    // Clear canvas
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#1a1625';
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }
  };

  // Cleanup
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      {/* Game Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-warning">{displayScore}</div>
          <div className="text-sm text-text-muted">Score</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-accent">{displayCombo}x</div>
          <div className="text-sm text-text-muted">Combo</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-danger">{displayLives}</div>
          <div className="text-sm text-text-muted">Lives</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-success">{gameState.highScore}</div>
          <div className="text-sm text-text-muted">Best</div>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="bg-surface rounded-lg p-4">
        <div className="relative w-full max-w-4xl mx-auto">
          <canvas
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="w-full border border-surface-hover rounded-lg bg-gray-900 cursor-none touch-none"
          />
          
          {/* Game Overlay */}
          {gameStatus !== 'playing' && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-lg">
              <div className="text-center space-y-4">
                {gameStatus === 'waiting' && (
                  <>
                    <h3 className="text-2xl font-bold mb-2">Reflex Rush</h3>
                    <p className="text-text-muted mb-4">Move your mouse/finger to control the player</p>
                    <p className="text-sm text-text-muted mb-6">Avoid red obstacles, collect power-ups!</p>
                  </>
                )}
                
                {gameStatus === 'paused' && (
                  <>
                    <h3 className="text-2xl font-bold mb-2">Game Paused</h3>
                    <p className="text-text-muted mb-4">Ready to continue?</p>
                  </>
                )}
                
                {gameStatus === 'gameOver' && (
                  <>
                    <h3 className="text-2xl font-bold mb-2">Game Over!</h3>
                    <p className="text-text-muted mb-2">Final Score: <span className="text-warning font-bold">{displayScore}</span></p>
                    {displayScore > gameState.highScore && (
                      <div className="flex items-center justify-center gap-2 text-success">
                        <Trophy size={20} />
                        <span>New High Score!</span>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Game Controls */}
      <div className="flex justify-center gap-4">
        {gameStatus === 'waiting' && (
          <button
            onClick={startGame}
            className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-purple-600 rounded-lg font-semibold transition-colors"
          >
            <Play size={20} />
            Start Game
          </button>
        )}
        
        {gameStatus === 'playing' && (
          <button
            onClick={pauseGame}
            className="flex items-center gap-2 px-6 py-3 bg-warning hover:bg-yellow-600 text-black rounded-lg font-semibold transition-colors"
          >
            <Pause size={20} />
            Pause
          </button>
        )}
        
        {gameStatus === 'paused' && (
          <button
            onClick={resumeGame}
            className="flex items-center gap-2 px-6 py-3 bg-success hover:bg-green-600 rounded-lg font-semibold transition-colors"
          >
            <Play size={20} />
            Resume
          </button>
        )}
        
        {(gameStatus === 'gameOver' || gameStatus === 'paused') && (
          <button
            onClick={resetGame}
            className="flex items-center gap-2 px-4 py-3 bg-surface hover:bg-surface-hover rounded-lg font-semibold transition-colors"
          >
            <RotateCcw size={20} />
            New Game
          </button>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-surface/50 rounded-lg p-4">
        <h4 className="font-semibold mb-2">How to Play:</h4>
        <div className="text-sm text-text-muted space-y-1">
          <p>• Move your mouse or finger to control the purple player</p>
          <p>• Avoid red obstacles to stay alive</p>
          <p>• Collect yellow power-ups for bonus points</p>
          <p>• Collect green power-ups for extra lives</p>
          <p>• Build combos by collecting multiple power-ups</p>
          <p>• Game speed increases as your score grows</p>
        </div>
      </div>
    </div>
  );
}
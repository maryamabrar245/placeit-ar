import React from 'react';
import { ArrowRight, Coins, RotateCcw, Star, Home } from 'lucide-react';
import { GameState } from '../../types/game';
import { LEVELS, UI_LABELS } from '../../data/levelsData';
import { soundEngine } from '../../audio/soundEngine';

interface RewardsScreenProps {
  gameState: GameState;
  onNextLevel: () => void;
  onReplayLevel: () => void;
  onHome: () => void;
}

export const RewardsScreen: React.FC<RewardsScreenProps> = ({
  gameState,
  onNextLevel,
  onReplayLevel,
  onHome,
}) => {
  const t = UI_LABELS[gameState.settings.language];
  const reward = gameState.lastRewardEarned || { levelId: 1, stars: 3, coins: 100 };
  const hasNextLevel = reward.levelId < LEVELS.length;

  return (
    <div className="w-full h-full flex items-center justify-center p-5 sm:p-8 bg-gradient-to-b from-[#17131D] via-[#101014] to-[#1A1218] overflow-y-auto">
      <div className="max-w-md w-full bg-[#181620] border border-[#C7A66A]/55 rounded-2xl p-6 sm:p-8 shadow-2xl text-center">
        <p className="text-xs tracking-widest text-[#C7A66A] font-semibold mb-1">
          LEVEL {reward.levelId} COMPLETE
        </p>
        <h1 className="font-display text-3xl text-[#F2EEE7] mb-6">
          {hasNextLevel ? 'Great Detective Work!' : 'All 8 Mysteries Solved!'}
        </h1>

        {/* Earned Stars */}
        <div className="flex items-center justify-center gap-3 mb-6">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`w-14 h-14 rounded-2xl border flex items-center justify-center ${
                reward.stars >= idx
                  ? 'bg-[#2B2018] border-[#C7A66A] shadow-lg'
                  : 'bg-[#121118] border-white/10 opacity-45'
              }`}
            >
              <Star
                className={`w-8 h-8 ${
                  reward.stars >= idx ? 'fill-[#C7A66A] text-[#C7A66A]' : 'text-[#4C4858]'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Coins Earned */}
        <div className="p-4 rounded-xl bg-[#121118] border border-white/10 mb-7 flex items-center justify-between">
          <span className="text-sm text-[#CFC8BE]">Coins Earned</span>
          <span className="inline-flex items-center gap-1.5 text-lg font-bold text-[#C7A66A] font-mono-tabular">
            <Coins className="w-5 h-5" />
            <span>+{reward.coins}</span>
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {hasNextLevel ? (
            <button
              onClick={() => {
                soundEngine.playClick();
                onNextLevel();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <span>{t.nextLevel}</span>
              <ArrowRight className="w-4 h-4 text-[#C7A66A]" />
            </button>
          ) : (
            <button
              onClick={() => {
                soundEngine.playClick();
                onHome();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <Home className="w-4 h-4 text-[#C7A66A]" />
              <span>Return Home</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                soundEngine.playClick();
                onReplayLevel();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#211F2B] hover:bg-[#2A2837] border border-white/12 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#C7A66A]" />
              <span>Replay</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onHome();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#211F2B] hover:bg-[#2A2837] border border-white/12 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#C7A66A]" />
              <span>Home</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

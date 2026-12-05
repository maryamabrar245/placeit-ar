import React, { useState } from 'react';
import { Play, RotateCw, Gift, Settings, Star, Coins, Lightbulb, CheckCircle2, X } from 'lucide-react';
import { GameScreen, GameState } from '../../types/game';
import { UI_LABELS } from '../../data/levelsData';
import { getTodayKey } from '../../utils/saveManager';
import { soundEngine } from '../../audio/soundEngine';

interface HomeScreenProps {
  gameState: GameState;
  onPlay: () => void;
  onContinue: () => void;
  onClaimDaily: () => void;
  onNavigate: (screen: GameScreen) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  gameState,
  onPlay,
  onContinue,
  onClaimDaily,
  onNavigate,
}) => {
  const [showDailyModal, setShowDailyModal] = useState(false);
  const t = UI_LABELS[gameState.settings.language];
  const today = getTodayKey();
  const canClaimDaily = gameState.lastDailyClaimDate !== today;

  const totalStars = Object.values(gameState.completedLevels).reduce((acc, v) => acc + v.stars, 0);
  const hasProgress = Boolean(gameState.activeRun) || gameState.unlockedLevel > 1 || Object.keys(gameState.completedLevels).length > 0;

  return (
    <div className="w-full h-full flex flex-col justify-between p-5 sm:p-8 bg-gradient-to-b from-[#17131D] via-[#101014] to-[#161218] overflow-y-auto">
      {/* Clean Top Resource Bar */}
      <header className="w-full max-w-4xl mx-auto flex items-center justify-between gap-4">
        <div className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#F2EEE7]">
          THE LAST ALIBI
        </div>

        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-mono-tabular">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1822] border border-[#C7A66A]/35">
            <Star className="w-4 h-4 fill-[#C7A66A] text-[#C7A66A]" />
            <span>{totalStars}/24</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1822] border border-[#C7A66A]/35">
            <Coins className="w-4 h-4 text-[#C7A66A]" />
            <span>{gameState.coins}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A1822] border border-[#C7A66A]/35">
            <Lightbulb className="w-4 h-4 text-[#E6CA8F]" />
            <span>{gameState.hints}</span>
          </div>
        </div>
      </header>

      {/* Center Menu Card */}
      <main className="w-full max-w-md mx-auto my-auto py-8">
        <div className="bg-[#181620] border border-[#C7A66A]/35 rounded-2xl p-6 sm:p-8 shadow-2xl text-center">
          <p className="text-xs tracking-widest text-[#C7A66A] font-semibold mb-1">
            DETECTIVE MAYA&apos;S CASEBOOK
          </p>
          <h1 className="font-display text-3xl text-[#F2EEE7] mb-2">Ready to Investigate?</h1>
          <p className="text-sm text-[#A6A098] mb-7">
            Tap objects, collect clues, and solve 8 charming manor mysteries.
          </p>

          <div className="flex flex-col gap-3">
            {hasProgress && (
              <button
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClick();
                  onContinue();
                }}
                className="w-full flex items-center justify-between px-5 py-4 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A]/70 text-[#F2EEE7] font-semibold transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-base">
                  <RotateCw className="w-5 h-5 text-[#C7A66A]" />
                  <span>{t.continue}</span>
                </span>
                <span className="text-xs text-[#E8D7B8] font-mono-tabular">
                  Level {gameState.activeRun?.levelId || gameState.unlockedLevel}
                </span>
              </button>
            )}

            <button
              onClick={() => {
                soundEngine.unlock();
                soundEngine.playClick();
                onPlay();
              }}
              className={`w-full flex items-center justify-center gap-2.5 px-5 py-4 rounded-xl border font-semibold text-base transition-colors cursor-pointer ${
                hasProgress
                  ? 'bg-[#211F2B] hover:bg-[#2A2837] border-white/15 text-[#F2EEE7]'
                  : 'bg-[#641E32] hover:bg-[#7D263F] border-[#C7A66A]/70 text-[#F2EEE7]'
              }`}
            >
              <Play className="w-5 h-5 fill-current text-[#C7A66A]" />
              <span>{t.play} ({t.chapters})</span>
            </button>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClick();
                  setShowDailyModal(true);
                }}
                className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                  canClaimDaily
                    ? 'bg-[#2B2018] hover:bg-[#3A2B20] border-[#C7A66A] text-[#F2DFB8]'
                    : 'bg-[#1D1C26] border-white/12 text-[#A6A098]'
                }`}
              >
                <Gift className="w-4 h-4 text-[#C7A66A]" />
                <span>{t.dailyReward}</span>
              </button>

              <button
                onClick={() => {
                  soundEngine.unlock();
                  soundEngine.playClick();
                  onNavigate('settings');
                }}
                className="flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#1D1C26] hover:bg-[#262433] border border-white/12 text-sm font-semibold text-[#F2EEE7] transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#C7A66A]" />
                <span>{t.settings}</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-center text-xs text-[#A6A098]">
        Progress saves automatically · Beginner-friendly tap controls
      </footer>

      {/* Daily Reward Modal */}
      {showDailyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-w-sm w-full bg-[#181620] border border-[#C7A66A]/50 rounded-2xl p-6 text-center shadow-2xl">
            <div className="flex justify-end">
              <button
                onClick={() => setShowDailyModal(false)}
                className="p-1 text-[#A6A098] hover:text-[#F2EEE7] cursor-pointer"
                aria-label="Close Daily Reward"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="w-16 h-16 mx-auto rounded-full bg-[#641E32]/40 border border-[#C7A66A] flex items-center justify-center mb-4">
              <Gift className="w-8 h-8 text-[#C7A66A]" />
            </div>

            <h2 className="font-display text-2xl text-[#F2EEE7] mb-1">Daily Detective Bonus</h2>
            <p className="text-xs text-[#A6A098] mb-5">
              Streak: {gameState.dailyStreak} {gameState.dailyStreak === 1 ? 'Day' : 'Days'}
            </p>

            <div className="p-4 rounded-xl bg-[#121118] border border-white/10 mb-5 flex items-center justify-around">
              <div>
                <div className="text-xs text-[#A6A098]">Coins</div>
                <div className="text-lg font-bold text-[#C7A66A] font-mono-tabular">+100</div>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div>
                <div className="text-xs text-[#A6A098]">Free Hints</div>
                <div className="text-lg font-bold text-[#E6CA8F] font-mono-tabular">+2</div>
              </div>
            </div>

            {canClaimDaily ? (
              <button
                onClick={() => {
                  soundEngine.playClueFound();
                  onClaimDaily();
                  setShowDailyModal(false);
                }}
                className="w-full py-3 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Claim Reward
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs text-[#9CD6B9] font-medium py-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Already claimed today! Come back tomorrow.</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

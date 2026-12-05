import React from 'react';
import { ArrowLeft, Lock, Play, Star, CheckCircle2 } from 'lucide-react';
import { LEVELS, UI_LABELS } from '../../data/levelsData';
import { GameState } from '../../types/game';
import { soundEngine } from '../../audio/soundEngine';

interface ChapterSelectScreenProps {
  gameState: GameState;
  onBack: () => void;
  onSelectLevel: (levelId: number) => void;
}

export const ChapterSelectScreen: React.FC<ChapterSelectScreenProps> = ({
  gameState,
  onBack,
  onSelectLevel,
}) => {
  const t = UI_LABELS[gameState.settings.language];

  return (
    <div className="w-full h-full flex flex-col bg-[#101014] p-4 sm:p-6 overflow-y-auto">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#181620] border border-white/15 text-xs font-medium text-[#F2EEE7] hover:border-[#C7A66A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#C7A66A]" />
            <span>{t.back}</span>
          </button>
          <div>
            <h1 className="font-display text-xl text-[#F2EEE7]">{t.chapters}</h1>
            <p className="text-xs text-[#A6A098]">
              Solve each mystery to unlock the next room in Blackwell Manor.
            </p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-5xl mx-auto py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {LEVELS.map((lvl) => {
          const isUnlocked = lvl.id <= gameState.unlockedLevel;
          const completion = gameState.completedLevels[lvl.id];

          return (
            <button
              key={lvl.id}
              disabled={!isUnlocked}
              onClick={() => {
                soundEngine.playClick();
                onSelectLevel(lvl.id);
              }}
              className={`rounded-2xl border p-5 text-left flex flex-col justify-between gap-4 transition-transform ${
                isUnlocked
                  ? 'bg-[#181620] hover:bg-[#201D2A] border-[#C7A66A]/45 cursor-pointer hover:-translate-y-0.5 shadow-lg'
                  : 'bg-[#141319] border-white/10 opacity-60 cursor-not-allowed'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono-tabular text-[#C7A66A] font-semibold">
                    LEVEL 0{lvl.id}
                  </span>
                  {completion ? (
                    <CheckCircle2 className="w-4 h-4 text-[#9CD6B9]" />
                  ) : !isUnlocked ? (
                    <Lock className="w-4 h-4 text-[#8C8794]" />
                  ) : null}
                </div>

                <h2 className="font-display text-base text-[#F2EEE7] mb-1">
                  {lvl.title.replace(/^Level \d+: /, '')}
                </h2>
                <p className="text-xs text-[#A6A098]">{lvl.subtitle}</p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-4 h-4 ${
                        (completion?.stars || 0) >= starIdx
                          ? 'fill-[#C7A66A] text-[#C7A66A]'
                          : 'text-[#3A3745]'
                      }`}
                    />
                  ))}
                </div>

                {isUnlocked && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7A66A]">
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{completion ? 'Replay' : 'Play'}</span>
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </main>
    </div>
  );
};

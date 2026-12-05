import React, { useState } from 'react';
import { Lightbulb, Sparkles, X } from 'lucide-react';
import { LevelConfig } from '../../types/game';
import { soundEngine } from '../../audio/soundEngine';

interface HintModalProps {
  level: LevelConfig;
  hintsAvailable: number;
  canHighlightRoomObject: boolean;
  onHighlightNextObject: () => void;
  onRevealSolutionHint: () => boolean;
  onClose: () => void;
}

export const HintModal: React.FC<HintModalProps> = ({
  level,
  hintsAvailable,
  canHighlightRoomObject,
  onHighlightNextObject,
  onRevealSolutionHint,
  onClose,
}) => {
  const [showExactAnswer, setShowExactAnswer] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
      <div className="max-w-md w-full bg-[#181620] border border-[#C7A66A]/55 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-[#C7A66A]" />
            <h2 className="font-display text-xl text-[#F2EEE7]">Detective Hint</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-[#A6A098] cursor-pointer"
            aria-label="Close Hint"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-xl bg-[#121118] border border-white/10 mb-4">
          <p className="text-xs font-semibold text-[#C7A66A] mb-1">GENTLE NUDGE (FREE)</p>
          <p className="text-sm text-[#E5DFD6] leading-relaxed">{level.hints[0]}</p>
        </div>

        {showExactAnswer && (
          <div className="p-4 rounded-xl bg-[#1F1A14] border border-[#C7A66A]/60 mb-4">
            <p className="text-xs font-semibold text-[#E6CA8F] mb-1">EXACT SOLUTION</p>
            <p className="text-sm text-[#F2EEE7] leading-relaxed">{level.hints[1]}</p>
          </div>
        )}

        <div className="flex flex-col gap-2.5">
          {canHighlightRoomObject && (
            <button
              onClick={() => {
                soundEngine.playClueFound();
                onHighlightNextObject();
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#241E2C] hover:bg-[#30283B] border border-[#C7A66A]/60 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C7A66A]" />
              <span>Highlight Next Object in Room (Free)</span>
            </button>
          )}

          {!showExactAnswer && (
            <button
              onClick={() => {
                if (onRevealSolutionHint()) {
                  soundEngine.playClueFound();
                  setShowExactAnswer(true);
                } else {
                  soundEngine.playLocked();
                }
              }}
              disabled={hintsAvailable <= 0}
              className="w-full py-3 rounded-xl bg-[#641E32] hover:bg-[#7D263F] disabled:opacity-45 border border-[#C7A66A] text-xs font-semibold text-[#F2EEE7] cursor-pointer"
            >
              {hintsAvailable > 0
                ? `Reveal Exact Answer (Uses 1 Hint · ${hintsAvailable} left)`
                : 'No Hints Left — Claim Daily Reward on Home Screen'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

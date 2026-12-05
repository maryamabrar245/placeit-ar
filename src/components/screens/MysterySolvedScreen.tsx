import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { LevelConfig } from '../../types/game';
import { CharacterPortrait } from '../portraits/CharacterPortrait';
import { soundEngine } from '../../audio/soundEngine';

interface MysterySolvedScreenProps {
  level: LevelConfig;
  onNext: () => void;
}

export const MysterySolvedScreen: React.FC<MysterySolvedScreenProps> = ({
  level,
  onNext,
}) => {
  return (
    <div className="w-full h-full flex items-center justify-center p-5 sm:p-8 bg-gradient-to-b from-[#17131D] via-[#101014] to-[#1A1218] overflow-y-auto">
      <div className="max-w-xl w-full bg-[#181620] border border-[#C7A66A]/55 rounded-2xl p-6 sm:p-8 shadow-2xl text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#641E32]/60 border border-[#C7A66A] text-xs font-semibold text-[#C7A66A] mb-5">
          <Sparkles className="w-4 h-4" />
          <span>MYSTERY SOLVED!</span>
        </div>

        <div className="w-28 h-32 mx-auto rounded-xl overflow-hidden border border-[#C7A66A]/50 mb-5 bg-[#101014]">
          <CharacterPortrait characterId={level.id === 8 ? 'lord_arthur' : 'detective'} />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl text-[#F2EEE7] mb-3">
          {level.solvedTitle}
        </h1>

        <p className="text-sm sm:text-base text-[#E2DDD4] leading-relaxed bg-[#121118] border border-white/10 rounded-xl p-5 mb-7">
          {level.solvedSecret}
        </p>

        <button
          onClick={() => {
            soundEngine.playClick();
            onNext();
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
        >
          <span>Claim Rewards</span>
          <ArrowRight className="w-4 h-4 text-[#C7A66A]" />
        </button>
      </div>
    </div>
  );
};

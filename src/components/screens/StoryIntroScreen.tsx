import React, { useState } from 'react';
import { ArrowRight, SkipForward } from 'lucide-react';
import { LevelConfig } from '../../types/game';
import { CharacterPortrait } from '../portraits/CharacterPortrait';
import { soundEngine } from '../../audio/soundEngine';

interface StoryIntroScreenProps {
  level: LevelConfig;
  onFinishIntro: () => void;
}

export const StoryIntroScreen: React.FC<StoryIntroScreenProps> = ({
  level,
  onFinishIntro,
}) => {
  const [beatIdx, setBeatIdx] = useState(0);
  const beat = level.storyBeats[beatIdx] || level.storyBeats[0];
  const isLast = beatIdx >= level.storyBeats.length - 1;

  return (
    <div className="w-full h-full flex flex-col justify-between p-5 sm:p-8 bg-gradient-to-b from-[#17131D] via-[#101014] to-[#1A1218]">
      <div className="w-full max-w-4xl mx-auto flex items-center justify-between">
        <span className="text-xs tracking-widest text-[#C7A66A] font-semibold">
          {level.title.toUpperCase()}
        </span>
        <button
          onClick={() => {
            soundEngine.playClick();
            onFinishIntro();
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181620] border border-white/15 text-xs text-[#CFC8BE] hover:text-[#F2EEE7] cursor-pointer"
        >
          <span>Skip</span>
          <SkipForward className="w-3.5 h-3.5" />
        </button>
      </div>

      <main className="w-full max-w-3xl mx-auto my-auto flex flex-col sm:flex-row items-center gap-6 bg-[#181620] border border-[#C7A66A]/40 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="w-36 h-44 sm:w-44 sm:h-52 rounded-xl overflow-hidden border border-[#C7A66A]/45 shrink-0 bg-[#101014]">
          <CharacterPortrait characterId={beat.portraitId} />
        </div>

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#C7A66A] font-semibold mb-1">{level.locationName}</p>
            <h2 className="font-display text-2xl text-[#F2EEE7] mb-3">{beat.speaker}</h2>
            <p className="text-base text-[#E5DFD6] leading-relaxed mb-6">{beat.text}</p>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className="text-xs text-[#A6A098] font-mono-tabular">
              {beatIdx + 1} / {level.storyBeats.length}
            </span>
            <button
              onClick={() => {
                soundEngine.playClick();
                if (isLast) {
                  onFinishIntro();
                } else {
                  setBeatIdx((i) => i + 1);
                }
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A]/70 text-sm font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <span>{isLast ? 'Enter Room' : 'Next'}</span>
              <ArrowRight className="w-4 h-4 text-[#C7A66A]" />
            </button>
          </div>
        </div>
      </main>

      <div className="h-4" />
    </div>
  );
};

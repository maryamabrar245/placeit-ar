import React, { useEffect, useState } from 'react';
import { Search, Play, Sparkles } from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';

interface SplashScreenProps {
  onStart: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onStart }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 450);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#17131D] via-[#101014] to-[#1A1016] select-none">
      <div className="max-w-lg w-full flex flex-col items-center text-center">
        {/* Animated Emblem */}
        <div className="w-24 h-24 rounded-full bg-[#641E32]/45 border-2 border-[#C7A66A] flex items-center justify-center mb-6 shadow-2xl animate-float-slow">
          <Search className="w-11 h-11 text-[#C7A66A]" strokeWidth={1.8} />
        </div>

        <p className="text-xs tracking-[0.25em] text-[#C7A66A] font-semibold mb-2">
          MYSTERY PUZZLE ADVENTURE
        </p>

        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-wider text-[#F2EEE7] mb-3">
          THE LAST ALIBI
        </h1>

        <p className="text-sm sm:text-base text-[#CFC8BE] mb-8 max-w-sm">
          Explore charming rooms, collect hidden clues, solve clever puzzles, and uncover unexpected secrets.
        </p>

        <button
          onClick={() => {
            soundEngine.unlock();
            soundEngine.playClick();
            onStart();
          }}
          disabled={!ready}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#641E32] hover:bg-[#7D263F] disabled:opacity-60 border border-[#C7A66A]/70 text-[#F2EEE7] font-display text-base font-bold tracking-wider shadow-xl transition-transform active:scale-95 cursor-pointer"
        >
          <Play className="w-5 h-5 fill-current text-[#C7A66A]" />
          <span>{ready ? 'Tap to Play' : 'Opening Casebook...'}</span>
        </button>

        <div className="mt-6 flex items-center gap-2 text-xs text-[#A6A098]">
          <Sparkles className="w-3.5 h-3.5 text-[#C7A66A]" />
          <span>8 Bite-Sized Mystery Chapters · Easy Tap Controls</span>
        </div>
      </div>
    </div>
  );
};

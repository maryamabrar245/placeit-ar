import React, { useState } from 'react';
import { ArrowLeft, Volume2, Globe, Eye, RotateCcw } from 'lucide-react';
import { GameSettings, GameState, LanguageCode } from '../../types/game';
import { UI_LABELS } from '../../data/levelsData';
import { soundEngine } from '../../audio/soundEngine';

interface SettingsScreenProps {
  gameState: GameState;
  onBack: () => void;
  onUpdateSettings: (patch: Partial<GameSettings>) => void;
  onResetProgress: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  gameState,
  onBack,
  onUpdateSettings,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const s = gameState.settings;
  const t = UI_LABELS[s.language];

  const ToggleRow: React.FC<{
    label: string;
    desc: string;
    checked: boolean;
    onChange: (val: boolean) => void;
  }> = ({ label, desc, checked, onChange }) => (
    <div className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#121118] border border-white/10">
      <div>
        <div className="text-sm font-semibold text-[#F2EEE7]">{label}</div>
        <div className="text-xs text-[#A6A098]">{desc}</div>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => {
          soundEngine.playClick();
          onChange(!checked);
        }}
        className={`w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
          checked ? 'bg-[#641E32] border border-[#C7A66A]' : 'bg-[#2C2A36] border border-white/15'
        }`}
      >
        <div
          className={`w-4.5 h-4.5 rounded-full bg-[#F2EEE7] transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="w-full h-full flex flex-col bg-[#101014] p-4 sm:p-6 overflow-y-auto">
      <header className="w-full max-w-3xl mx-auto flex items-center gap-3 pb-4 border-b border-white/10">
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
        <h1 className="font-display text-xl text-[#F2EEE7]">{t.settings}</h1>
      </header>

      <main className="w-full max-w-3xl mx-auto py-6 space-y-6">
        {/* Audio */}
        <section className="bg-[#181620] border border-white/10 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-display text-[#C7A66A] mb-1">
            <Volume2 className="w-4 h-4" />
            <span>Music & Sound</span>
          </div>
          <ToggleRow
            label="Background Music"
            desc="Gentle mystery piano score while investigating"
            checked={s.musicEnabled}
            onChange={(val) => onUpdateSettings({ musicEnabled: val })}
          />
          <ToggleRow
            label="Sound Effects"
            desc="Chimes, lock clicks, and solved celebrations"
            checked={s.sfxEnabled}
            onChange={(val) => onUpdateSettings({ sfxEnabled: val })}
          />
        </section>

        {/* Language */}
        <section className="bg-[#181620] border border-white/10 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-display text-[#C7A66A] mb-1">
            <Globe className="w-4 h-4" />
            <span>Language</span>
          </div>
          <select
            value={s.language}
            onChange={(e) => onUpdateSettings({ language: e.target.value as LanguageCode })}
            className="w-full px-4 py-3 rounded-xl bg-[#121118] border border-[#C7A66A]/40 text-sm text-[#F2EEE7]"
          >
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
          </select>
        </section>

        {/* Accessibility */}
        <section className="bg-[#181620] border border-white/10 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-sm font-display text-[#C7A66A] mb-1">
            <Eye className="w-4 h-4" />
            <span>Accessibility</span>
          </div>
          <ToggleRow
            label="Large Text Mode"
            desc="Increase dialogue and clue reading size across all screens"
            checked={s.largeText}
            onChange={(val) => onUpdateSettings({ largeText: val })}
          />
          <ToggleRow
            label="High-Contrast Clue Outlines"
            desc="Add bright golden rings around tappable objects in rooms"
            checked={s.highContrastClues}
            onChange={(val) => onUpdateSettings({ highContrastClues: val })}
          />
          <ToggleRow
            label="Reduced Motion"
            desc="Disable floating animations"
            checked={s.reducedMotion}
            onChange={(val) => onUpdateSettings({ reducedMotion: val })}
          />
        </section>

        {/* Save Reset */}
        <section className="bg-[#1E1419] border border-[#8C2845]/50 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-[#F2EEE7]">Reset Progress</div>
            <div className="text-xs text-[#A6A098]">Start fresh from Level 1.</div>
          </div>
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#641E32] hover:bg-[#7D263F] text-xs font-semibold text-[#F2EEE7] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </section>
      </main>

      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-w-sm w-full bg-[#181620] border border-[#C7A66A]/45 rounded-2xl p-6">
            <h2 className="font-display text-lg text-[#F2EEE7] mb-2">Reset All Progress?</h2>
            <p className="text-xs text-[#A6A098] mb-5">
              All unlocked levels, stars, and coins will be reset to Level 1.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-lg bg-[#23212E] text-xs text-[#F2EEE7] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setConfirmReset(false);
                  onResetProgress();
                }}
                className="px-4 py-2 rounded-lg bg-[#641E32] text-xs font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

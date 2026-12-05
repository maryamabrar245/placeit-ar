import React, { useState } from 'react';
import { ArrowLeft, Lightbulb, CheckCircle2, RotateCcw } from 'lucide-react';
import { GameState, LevelConfig } from '../../types/game';
import { UI_LABELS } from '../../data/levelsData';
import { CharacterPortrait } from '../portraits/CharacterPortrait';
import { soundEngine } from '../../audio/soundEngine';

interface MiniPuzzleScreenProps {
  gameState: GameState;
  level: LevelConfig;
  onBackToRoom: () => void;
  onOpenHint: () => void;
  onMistake: () => void;
  onSolved: () => void;
}

export const MiniPuzzleScreen: React.FC<MiniPuzzleScreenProps> = ({
  gameState,
  level,
  onBackToRoom,
  onOpenHint,
  onMistake,
  onSolved,
}) => {
  const t = UI_LABELS[gameState.settings.language];
  const [feedback, setFeedback] = useState<string | null>(null);

  // Level 1: Gem Match
  const [gemOrder, setGemOrder] = useState<string[]>([]);
  const targetGems = ['Ruby', 'Sapphire', 'Emerald'];

  // Level 2: Clock Time (Target: 03:15)
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);

  // Level 3: Torn Letter Strips (Tap 2 to swap)
  const [strips, setStrips] = useState<Array<{ id: number; text: string }>>([
    { id: 3, text: '...meet me in the attic vault at midnight.' },
    { id: 1, text: 'Dear Arthur, I cannot hide the truth any longer...' },
    { id: 4, text: 'With loyalty, — Aunt Clara' },
    { id: 2, text: '...the dishonest auctioneer plans to switch the heirloom...' },
  ]);
  const [selectedStripIdx, setSelectedStripIdx] = useState<number | null>(null);

  // Level 4: Book Sequence
  const [bookSeq, setBookSeq] = useState<string[]>([]);
  const targetBooks = ['Crimson', 'Gold', 'Midnight Blue'];

  // Level 5: Spot the Liar
  const [selectedLiar, setSelectedLiar] = useState<string | null>(null);

  // Level 6: Trail Choice
  const [selectedCulprit, setSelectedCulprit] = useState<string | null>(null);

  // Level 7: Phone PIN (0714)
  const [pin, setPin] = useState('');

  // Level 8: Final Truth 3-step MCQ
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');

  const handleWrong = (msg: string) => {
    soundEngine.playLocked();
    setFeedback(msg);
    onMistake();
  };

  const handleGemTap = (gem: string) => {
    if (gemOrder.includes(gem)) return;
    soundEngine.playPuzzleClick();
    const next = [...gemOrder, gem];
    setGemOrder(next);
    if (next.length === 3) {
      if (next.every((g, i) => g === targetGems[i])) {
        soundEngine.playPuzzleSolved();
        onSolved();
      } else {
        handleWrong('Not quite! Check the order on your Gemstone Sketch: Ruby → Sapphire → Emerald.');
        setGemOrder([]);
      }
    }
  };

  const handleCheckClock = () => {
    if (hour === 3 && minute === 15) {
      soundEngine.playPuzzleSolved();
      onSolved();
    } else {
      handleWrong('The clock doesn’t chime yet. Remember the Silver Tray Receipt: Quarter past three (03:15).');
    }
  };

  const handleStripTap = (idx: number) => {
    soundEngine.playPuzzleClick();
    if (selectedStripIdx === null) {
      setSelectedStripIdx(idx);
    } else if (selectedStripIdx === idx) {
      setSelectedStripIdx(null);
    } else {
      const next = [...strips];
      const temp = next[selectedStripIdx];
      next[selectedStripIdx] = next[idx];
      next[idx] = temp;
      setStrips(next);
      setSelectedStripIdx(null);
    }
  };

  const handleCheckLetter = () => {
    if (strips.every((s, idx) => s.id === idx + 1)) {
      soundEngine.playPuzzleSolved();
      onSolved();
    } else {
      handleWrong('The sentences are still out of order. Start with "Dear Arthur..." and end with "— Aunt Clara".');
    }
  };

  const handleBookTap = (color: string) => {
    if (bookSeq.includes(color)) return;
    soundEngine.playPuzzleClick();
    const next = [...bookSeq, color];
    setBookSeq(next);
    if (next.length === 3) {
      if (next.every((b, i) => b === targetBooks[i])) {
        soundEngine.playPuzzleSolved();
        onSolved();
      } else {
        handleWrong('Wrong book order! Pull Crimson → Gold → Midnight Blue.');
        setBookSeq([]);
      }
    }
  };

  const handleCheckLiar = () => {
    if (selectedLiar === 'leo') {
      soundEngine.playPuzzleSolved();
      onSolved();
    } else {
      handleWrong('Look at the dripping umbrella with initials "C.L."—which guest claimed they never went outside?');
    }
  };

  const handleCheckTrail = () => {
    if (selectedCulprit === 'duchess') {
      soundEngine.playPuzzleSolved();
      onSolved();
    } else {
      handleWrong('Remember the tiny paw scratches on the loose pearl and the basket in the Sunroom!');
    }
  };

  const handlePinDigit = (d: string) => {
    if (pin.length >= 4) return;
    soundEngine.playPuzzleClick();
    const next = pin + d;
    setPin(next);
    if (next.length === 4) {
      if (next === '0714') {
        soundEngine.playPuzzleSolved();
        onSolved();
      } else {
        handleWrong('Incorrect PIN! Check the circled July 14th calendar & brass tag (0714).');
        setPin('');
      }
    }
  };

  const handleCheckFinalTruth = () => {
    if (q1 === 'auctioneer' && q2 === 'staircase' && q3 === 'mentor') {
      soundEngine.playPuzzleSolved();
      onSolved();
    } else {
      handleWrong('One of your connections isn’t quite right. Review Aunt Clara’s letter, the secret passage, and the Golden Locket!');
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#101014] p-4 sm:p-6 overflow-y-auto">
      <header className="w-full max-w-3xl mx-auto flex items-center justify-between gap-3 pb-4 border-b border-white/10">
        <button
          onClick={() => {
            soundEngine.playClick();
            onBackToRoom();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#181620] border border-white/15 text-xs font-medium text-[#F2EEE7] hover:border-[#C7A66A] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C7A66A]" />
          <span>{t.back}</span>
        </button>

        <button
          onClick={() => {
            soundEngine.playClick();
            onOpenHint();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#641E32] border border-[#C7A66A]/65 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
        >
          <Lightbulb className="w-4 h-4 text-[#C7A66A]" />
          <span>{t.hint} ({gameState.hints})</span>
        </button>
      </header>

      <main className="w-full max-w-3xl mx-auto my-auto py-6">
        <div className="bg-[#181620] border border-[#C7A66A]/45 rounded-2xl p-6 sm:p-8 shadow-2xl">
          <p className="text-xs tracking-widest text-[#C7A66A] font-semibold mb-1">
            {level.title.toUpperCase()}
          </p>
          <h1 className="font-display text-2xl text-[#F2EEE7] mb-2">{level.puzzleTitle}</h1>
          <p className="text-sm text-[#CFC8BE] mb-6">{level.puzzleInstruction}</p>

          {feedback && (
            <div className="mb-5 p-3.5 rounded-xl bg-[#2B151C] border border-[#8C2845] text-xs sm:text-sm text-[#F2B8C2]">
              {feedback}
            </div>
          )}

          {/* LEVEL 1: GEM MATCH */}
          {level.puzzleType === 'gem_match' && (
            <div className="space-y-5">
              <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-[#121118] border border-white/10">
                {[0, 1, 2].map((slot) => (
                  <div
                    key={slot}
                    className="w-24 h-14 rounded-lg border border-[#C7A66A]/40 flex items-center justify-center text-xs font-semibold text-[#C7A66A]"
                  >
                    {gemOrder[slot] || `Slot ${slot + 1}`}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Sapphire', color: 'bg-[#244E82]' },
                  { name: 'Emerald', color: 'bg-[#216346]' },
                  { name: 'Ruby', color: 'bg-[#7A1E33]' },
                ].map((g) => (
                  <button
                    key={g.name}
                    onClick={() => handleGemTap(g.name)}
                    disabled={gemOrder.includes(g.name)}
                    className={`py-4 rounded-xl border border-[#C7A66A]/60 text-sm font-semibold text-[#F2EEE7] ${g.color} disabled:opacity-40 cursor-pointer`}
                  >
                    {g.name}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setGemOrder([])}
                className="inline-flex items-center gap-1.5 text-xs text-[#A6A098] hover:text-[#F2EEE7] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Slots</span>
              </button>
            </div>
          )}

          {/* LEVEL 2: CLOCK TIME */}
          {level.puzzleType === 'clock_time' && (
            <div className="space-y-6 text-center">
              <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-[#121118] border border-[#C7A66A]/50 font-mono-tabular text-4xl font-bold text-[#F2EEE7]">
                <span>{String(hour).padStart(2, '0')}</span>
                <span className="text-[#C7A66A]">:</span>
                <span>{String(minute).padStart(2, '0')}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                <div className="p-4 rounded-xl bg-[#121118] border border-white/10 space-y-2">
                  <div className="text-xs text-[#A6A098]">Hour</div>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        soundEngine.playPuzzleClick();
                        setHour((h) => (h === 1 ? 12 : h - 1));
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#23212E] text-sm font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <button
                      onClick={() => {
                        soundEngine.playPuzzleClick();
                        setHour((h) => (h === 12 ? 1 : h + 1));
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#23212E] text-sm font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#121118] border border-white/10 space-y-2">
                  <div className="text-xs text-[#A6A098]">Minutes</div>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => {
                        soundEngine.playPuzzleClick();
                        setMinute((m) => (m === 0 ? 45 : m - 15));
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#23212E] text-sm font-bold cursor-pointer"
                    >
                      -15
                    </button>
                    <button
                      onClick={() => {
                        soundEngine.playPuzzleClick();
                        setMinute((m) => (m + 15) % 60);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-[#23212E] text-sm font-bold cursor-pointer"
                    >
                      +15
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCheckClock}
                className="w-full py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Set Clock Hands
              </button>
            </div>
          )}

          {/* LEVEL 3: LETTER ORDER */}
          {level.puzzleType === 'letter_order' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {strips.map((strip, idx) => (
                  <button
                    key={strip.id}
                    onClick={() => handleStripTap(idx)}
                    className={`w-full text-left p-4 rounded-xl border text-sm transition-colors cursor-pointer ${
                      selectedStripIdx === idx
                        ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                        : 'bg-[#121118] border-white/15 text-[#E5DFD6] hover:border-[#C7A66A]/50'
                    }`}
                  >
                    <span className="font-mono-tabular text-xs text-[#C7A66A] mr-3">
                      Line {idx + 1}
                    </span>
                    <span>{strip.text}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={handleCheckLetter}
                className="w-full py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Read Complete Letter
              </button>
            </div>
          )}

          {/* LEVEL 4: BOOK SEQUENCE */}
          {level.puzzleType === 'book_sequence' && (
            <div className="space-y-5">
              <div className="flex items-center justify-center gap-3 p-4 rounded-xl bg-[#121118] border border-white/10">
                {[0, 1, 2].map((slot) => (
                  <div
                    key={slot}
                    className="px-4 py-3 rounded-lg border border-[#C7A66A]/40 text-xs font-semibold text-[#C7A66A]"
                  >
                    {bookSeq[slot] || `Pull #${slot + 1}`}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Midnight Blue', cls: 'bg-[#20334D]' },
                  { name: 'Crimson', cls: 'bg-[#641E32]' },
                  { name: 'Gold', cls: 'bg-[#8B6B35]' },
                ].map((b) => (
                  <button
                    key={b.name}
                    onClick={() => handleBookTap(b.name)}
                    disabled={bookSeq.includes(b.name)}
                    className={`py-5 rounded-xl border border-[#C7A66A]/60 text-sm font-semibold text-[#F2EEE7] ${b.cls} disabled:opacity-40 cursor-pointer`}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setBookSeq([])}
                className="inline-flex items-center gap-1.5 text-xs text-[#A6A098] hover:text-[#F2EEE7] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Books</span>
              </button>
            </div>
          )}

          {/* LEVEL 5: SPOT THE LIAR */}
          {level.puzzleType === 'spot_liar' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                {[
                  {
                    id: 'marco',
                    name: 'Chef Marco',
                    story: '"I stayed inside the warm kitchen kneading pastry dough all night!"',
                  },
                  {
                    id: 'clara',
                    name: 'Aunt Clara',
                    story: '"I sat by the parlor fireplace reading my novel since 6:00 PM."',
                  },
                  {
                    id: 'leo',
                    name: 'Cousin Leo',
                    story: '"I never stepped outside in the rain—I have been right here in the dining hall!"',
                  },
                ].map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedLiar(g.id);
                    }}
                    className={`flex items-center gap-4 p-4 rounded-xl border text-left cursor-pointer ${
                      selectedLiar === g.id
                        ? 'bg-[#641E32] border-[#C7A66A]'
                        : 'bg-[#121118] border-white/12 hover:border-[#C7A66A]/50'
                    }`}
                  >
                    <div className="w-14 h-16 rounded-lg overflow-hidden shrink-0 border border-[#C7A66A]/40">
                      <CharacterPortrait characterId={g.id} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#F2EEE7]">{g.name}</div>
                      <div className="text-xs text-[#D5CFC6] italic mt-0.5">{g.story}</div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={handleCheckLiar}
                disabled={!selectedLiar}
                className="w-full py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] disabled:opacity-45 border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Accuse the Liar
              </button>
            </div>
          )}

          {/* LEVEL 6: TRAIL CHOICE */}
          {level.puzzleType === 'trail_choice' && (
            <div className="space-y-4">
              <div className="space-y-2.5">
                {[
                  { id: 'butler', label: 'Thomas the Butler — hid it in the safe' },
                  { id: 'duchess', label: 'Duchess the Manor Kitten — batted it into her wicker basket' },
                  { id: 'leo', label: 'Cousin Leo — dropped it near the umbrella stand' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => {
                      soundEngine.playClick();
                      setSelectedCulprit(opt.id);
                    }}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border text-left text-sm font-medium cursor-pointer ${
                      selectedCulprit === opt.id
                        ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                        : 'bg-[#121118] border-white/12 text-[#D5CFC6] hover:border-[#C7A66A]/50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {selectedCulprit === opt.id && <CheckCircle2 className="w-4 h-4 text-[#C7A66A]" />}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCheckTrail}
                disabled={!selectedCulprit}
                className="w-full py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] disabled:opacity-45 border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Confirm Discovery
              </button>
            </div>
          )}

          {/* LEVEL 7: PHONE PIN */}
          {level.puzzleType === 'phone_pin' && (
            <div className="max-w-xs mx-auto space-y-4">
              <div className="p-4 rounded-xl bg-[#121118] border border-[#C7A66A]/45 text-center font-mono-tabular text-2xl tracking-[0.4em] text-[#F2EEE7]">
                {pin.padEnd(4, '•')}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'Del'].map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      if (key === 'Clear') setPin('');
                      else if (key === 'Del') setPin((p) => p.slice(0, -1));
                      else handlePinDigit(key);
                    }}
                    className="py-3.5 rounded-xl bg-[#211F2B] hover:bg-[#2E2B3B] border border-white/10 text-base font-semibold text-[#F2EEE7] cursor-pointer"
                  >
                    {key}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* LEVEL 8: FINAL TRUTH */}
          {level.puzzleType === 'final_truth' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#C7A66A]">
                  1. Who threatened the heirloom behind the scenes? (Level 3 & 8)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'auctioneer', label: 'The Dishonest Auctioneer' },
                    { id: 'marco', label: 'Chef Marco' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setQ1(o.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                        q1 === o.id
                          ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                          : 'bg-[#121118] border-white/12 text-[#CFC8BE]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#C7A66A]">
                  2. How did Lord Arthur move unseen to the Attic Vault? (Level 4)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'staircase', label: 'Secret Bookcase Staircase' },
                    { id: 'window', label: 'Climbed the Roof' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setQ2(o.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                        q2 === o.id
                          ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                          : 'bg-[#121118] border-white/12 text-[#CFC8BE]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#C7A66A]">
                  3. What does the Golden Locket reveal about Lord Arthur? (Level 8)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'mentor', label: 'He is Maya’s Grandfather & Mentor' },
                    { id: 'stranger', label: 'He is a Stranger' },
                  ].map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setQ3(o.id)}
                      className={`p-3 rounded-xl border text-xs font-semibold cursor-pointer ${
                        q3 === o.id
                          ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                          : 'bg-[#121118] border-white/12 text-[#CFC8BE]'
                      }`}
                    >
                      {o.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={handleCheckFinalTruth}
                disabled={!q1 || !q2 || !q3}
                className="w-full py-3.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] disabled:opacity-45 border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
              >
                Reveal the Final Secret
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

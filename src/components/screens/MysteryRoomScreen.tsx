import React, { useState } from 'react';
import {
  ArrowLeft,
  Backpack,
  Lightbulb,
  Search,
  Sparkles,
  CheckCircle2,
  X,
  Key,
  FileText,
  Gem,
  Clock,
  CircleDot,
  DoorOpen,
} from 'lucide-react';
import { GameState, InventoryItem, LevelConfig, LevelRunState, RoomHotspot } from '../../types/game';
import { UI_LABELS } from '../../data/levelsData';
import { MysteryRoomScene } from '../room/MysteryRoomScene';
import { soundEngine } from '../../audio/soundEngine';

interface MysteryRoomScreenProps {
  gameState: GameState;
  level: LevelConfig;
  run: LevelRunState;
  highlightedHotspotId: string | null;
  onBackToChapters: () => void;
  onSwitchSubRoom: (sub: 'main' | 'side') => void;
  onCollectHotspot: (hotspot: RoomHotspot) => void;
  onOpenPuzzle: () => void;
  onOpenHint: () => void;
}

export const MysteryRoomScreen: React.FC<MysteryRoomScreenProps> = ({
  gameState,
  level,
  run,
  highlightedHotspotId,
  onBackToChapters,
  onSwitchSubRoom,
  onCollectHotspot,
  onOpenPuzzle,
  onOpenHint,
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [inspectedSpot, setInspectedSpot] = useState<RoomHotspot | null>(null);
  const [showInventoryModal, setShowInventoryModal] = useState(false);
  const [zoomScale, setZoomScale] = useState(1);
  const [roomMessage, setRoomMessage] = useState<string | null>(null);

  const t = UI_LABELS[gameState.settings.language];
  const totalSpots = level.hotspots.length;
  const foundCount = run.foundHotspots.length;

  const renderItemIcon = (icon: InventoryItem['icon']) => {
    switch (icon) {
      case 'key':
        return <Key className="w-5 h-5 text-[#E8C67B]" />;
      case 'sketch':
      case 'note':
        return <FileText className="w-5 h-5 text-[#F2EEE7]" />;
      case 'clock_hand':
        return <Clock className="w-5 h-5 text-[#C7A66A]" />;
      case 'pearl':
        return <CircleDot className="w-5 h-5 text-[#F4F0E8]" />;
      case 'locket':
        return <Gem className="w-5 h-5 text-[#E8C67B]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#C7A66A]" />;
    }
  };

  const handleTapHotspot = (spot: RoomHotspot) => {
    soundEngine.playClick();
    setZoomScale(1);

    // Check if hotspot requires an inventory item to unlock
    if (spot.requiresItemId && !run.unlockedDoors.includes(spot.id)) {
      const hasItem = run.collectedItems.some((i) => i.id === spot.requiresItemId);
      if (!hasItem) {
        soundEngine.playLocked();
        setRoomMessage(spot.requiresMessage || 'Find a helpful item in the room first!');
        return;
      }

      if (selectedItemId !== spot.requiresItemId) {
        const needed = run.collectedItems.find((i) => i.id === spot.requiresItemId);
        setSelectedItemId(spot.requiresItemId);
        setRoomMessage(`Selected "${needed?.name}" — tap "${spot.name}" again to use it!`);
        return;
      }

      // Item matches! Unlock and proceed
      soundEngine.playPuzzleSolved();
      setSelectedItemId(null);
      setRoomMessage(null);
      onCollectHotspot(spot);
      setInspectedSpot(spot);
      return;
    }

    onCollectHotspot(spot);
    setRoomMessage(null);
    setInspectedSpot(spot);
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#101014] p-3 sm:p-5 overflow-hidden">
      {/* Top Bar */}
      <header className="w-full max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 pb-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              soundEngine.playClick();
              onBackToChapters();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181620] border border-white/15 text-xs font-medium text-[#F2EEE7] hover:border-[#C7A66A] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#C7A66A]" />
            <span>{t.chapters}</span>
          </button>

          <div>
            <h1 className="font-display text-sm sm:text-lg text-[#F2EEE7]">{level.title}</h1>
            <p className="text-[11px] sm:text-xs text-[#A6A098]">{level.goalText}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {level.hasSideRoom && (
            <button
              onClick={() => {
                soundEngine.playClick();
                onSwitchSubRoom(run.activeSubRoom === 'main' ? 'side' : 'main');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#241E2C] border border-[#C7A66A]/50 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
            >
              <DoorOpen className="w-4 h-4 text-[#C7A66A]" />
              <span>
                {run.activeSubRoom === 'main'
                  ? `Go to ${level.sideRoomName}`
                  : `Back to ${level.locationName}`}
              </span>
            </button>
          )}

          <div className="px-3 py-2 rounded-xl bg-[#181620] border border-white/15 text-xs font-mono-tabular text-[#C7A66A]">
            Clues: {foundCount}/{totalSpots}
          </div>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenHint();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A]/65 text-xs font-semibold text-[#F2EEE7] cursor-pointer"
          >
            <Lightbulb className="w-4 h-4 text-[#C7A66A]" />
            <span>{t.hint} ({gameState.hints})</span>
          </button>
        </div>
      </header>

      {/* Interactive Room Canvas */}
      <main className="w-full max-w-5xl mx-auto flex-1 min-h-0 relative flex flex-col items-center justify-center">
        <MysteryRoomScene
          level={level}
          activeSubRoom={run.activeSubRoom}
          foundHotspots={run.foundHotspots}
          highlightedHotspotId={highlightedHotspotId}
          highContrastClues={gameState.settings.highContrastClues}
          onTapHotspot={handleTapHotspot}
        />

        {roomMessage && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-[#181620]/95 border border-[#C7A66A] text-xs sm:text-sm text-[#F2DFB8] shadow-xl text-center max-w-md">
            {roomMessage}
          </div>
        )}
      </main>

      {/* Simple Bottom Inventory Strip */}
      <footer className="w-full max-w-5xl mx-auto pt-3 shrink-0 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-0 overflow-x-auto pb-1">
          <button
            onClick={() => {
              soundEngine.playClick();
              setShowInventoryModal(true);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#181620] border border-[#C7A66A]/40 text-xs font-semibold text-[#C7A66A] shrink-0 cursor-pointer"
          >
            <Backpack className="w-4 h-4" />
            <span>{t.inventory} ({run.collectedItems.length})</span>
          </button>

          {run.collectedItems.length === 0 ? (
            <span className="text-xs text-[#A6A098] px-2">
              Tap glowing objects in the room to collect items & clues.
            </span>
          ) : (
            run.collectedItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setSelectedItemId((prev) => (prev === item.id ? null : item.id));
                    setRoomMessage(
                      isSelected
                        ? null
                        : `Using "${item.name}" — now tap an object in the room!`
                    );
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#641E32] border-[#C7A66A] text-[#F2EEE7]'
                      : 'bg-[#1A1822] border-white/15 text-[#E5DFD6] hover:border-[#C7A66A]/50'
                  }`}
                >
                  {renderItemIcon(item.icon)}
                  <span>{item.name}</span>
                </button>
              );
            })
          )}
        </div>

        {/* Direct Solve / Mini Puzzle Shortcut once puzzle door is unlocked or ready */}
        {run.foundHotspots.length >= 2 && (
          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenPuzzle();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-xs sm:text-sm font-semibold text-[#F2EEE7] shrink-0 cursor-pointer shadow-lg"
          >
            <Sparkles className="w-4 h-4 text-[#C7A66A]" />
            <span>Open Final Puzzle</span>
          </button>
        )}
      </footer>

      {/* Screen 6: Object Inspection Zoom Modal */}
      {inspectedSpot && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-w-md w-full bg-[#181620] border border-[#C7A66A]/50 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="text-xs text-[#C7A66A] font-semibold">OBJECT INSPECTION</p>
                <h2 className="font-display text-xl text-[#F2EEE7] mt-0.5">
                  {inspectedSpot.inspectTitle}
                </h2>
              </div>
              <button
                onClick={() => setInspectedSpot(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#A6A098] cursor-pointer"
                aria-label="Close Inspection"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Zoomable Visual Preview */}
            <div className="relative h-36 rounded-xl bg-[#111016] border border-white/10 overflow-hidden flex flex-col items-center justify-center mb-4">
              <div
                className="transition-transform duration-200 flex flex-col items-center"
                style={{ transform: `scale(${zoomScale})` }}
              >
                <div className="w-14 h-14 rounded-full bg-[#641E32]/40 border border-[#C7A66A] flex items-center justify-center mb-1.5">
                  <Search className="w-7 h-7 text-[#C7A66A]" />
                </div>
                <span className="text-xs font-medium text-[#E5DFD6]">
                  {inspectedSpot.name}
                </span>
              </div>
              <div className="absolute bottom-2 right-2 flex items-center gap-1">
                <button
                  onClick={() => setZoomScale((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  className="px-2.5 py-1 rounded bg-[#211F2B] text-xs text-[#F2EEE7] cursor-pointer"
                >
                  -
                </button>
                <span className="text-xs font-mono-tabular px-1.5 text-[#C7A66A]">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  onClick={() => setZoomScale((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
                  className="px-2.5 py-1 rounded bg-[#211F2B] text-xs text-[#F2EEE7] cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            <p className="text-sm text-[#E5DFD6] leading-relaxed mb-5">
              {inspectedSpot.inspectDetail}
            </p>

            <div className="flex items-center justify-end gap-3">
              {inspectedSpot.kind === 'puzzle_door' ? (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setInspectedSpot(null);
                    onOpenPuzzle();
                  }}
                  className="w-full py-3 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
                >
                  Solve Puzzle
                </button>
              ) : (
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setInspectedSpot(null);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#641E32] hover:bg-[#7D263F] border border-[#C7A66A] text-sm font-semibold text-[#F2EEE7] cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C7A66A]" />
                  <span>Clue Saved!</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Screen 7: Expandable Inventory & Clues Bag Modal */}
      {showInventoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-w-lg w-full bg-[#181620] border border-[#C7A66A]/50 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <h2 className="font-display text-xl text-[#C7A66A]">Inventory & Clues</h2>
              <button
                onClick={() => setShowInventoryModal(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-[#A6A098] cursor-pointer"
                aria-label="Close Inventory"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              <div>
                <h3 className="text-xs font-semibold text-[#C7A66A] mb-2">COLLECTED ITEMS</h3>
                {run.collectedItems.length === 0 ? (
                  <p className="text-xs text-[#A6A098]">No items picked up yet.</p>
                ) : (
                  <div className="space-y-2">
                    {run.collectedItems.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#121118] border border-white/10"
                      >
                        <div className="flex items-center gap-3">
                          {renderItemIcon(item.icon)}
                          <div>
                            <div className="text-sm font-semibold text-[#F2EEE7]">{item.name}</div>
                            <div className="text-xs text-[#A6A098]">{item.description}</div>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            soundEngine.playClick();
                            setSelectedItemId(item.id);
                            setShowInventoryModal(false);
                            setRoomMessage(`Using "${item.name}" — tap a target in the room!`);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#641E32] text-xs font-semibold text-[#F2EEE7] cursor-pointer shrink-0"
                        >
                          Use
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xs font-semibold text-[#C7A66A] mb-2">DISCOVERED CLUES</h3>
                {run.cluesCollected.length === 0 ? (
                  <p className="text-xs text-[#A6A098]">Tap objects in the room to record clues.</p>
                ) : (
                  <ul className="space-y-1.5">
                    {run.cluesCollected.map((c, idx) => (
                      <li
                        key={idx}
                        className="p-2.5 rounded-lg bg-[#121118] border border-white/10 text-xs text-[#E5DFD6]"
                      >
                        • {c}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

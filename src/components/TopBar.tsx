import {
  Bookmark,
  Camera,
  RotateCcw,
  Scan,
  Trash2,
  Undo2,
  Redo2,
} from 'lucide-react';
import { ARTrackingMode } from '../types/ar';

interface TopBarProps {
  canUndo: boolean;
  canRedo: boolean;
  hasObjects: boolean;
  webXRSupported: boolean;
  trackingMode: ARTrackingMode;
  onUndo: () => void;
  onRedo: () => void;
  onToggleWebXR: () => void;
  onOpenRooms: () => void;
  onResetScene: () => void;
  onCaptureScreenshot: () => void;
}

export function TopBar({
  canUndo,
  canRedo,
  hasObjects,
  webXRSupported,
  trackingMode,
  onUndo,
  onRedo,
  onToggleWebXR,
  onOpenRooms,
  onResetScene,
  onCaptureScreenshot,
}: TopBarProps) {
  const isWebXR = trackingMode === 'webxr-ar';

  return (
    <header className="pt-safe px-4 pointer-events-none flex items-center justify-between gap-4">
      {/* Brand Wordmark */}
      <div className="pointer-events-auto flex items-center h-11 px-3.5 rounded-xl bg-neutral-950/80 border border-white/15">
        <span className="font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap">
          PLACEIT AR
        </span>
      </div>

      {/* Compact Utility Actions */}
      <div className="pointer-events-auto flex items-center gap-1.5">
        {webXRSupported && (
          <button
            type="button"
            onClick={onToggleWebXR}
            className={`h-11 px-3 rounded-xl border text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isWebXR
                ? 'bg-emerald-500 text-neutral-950 border-emerald-400'
                : 'bg-neutral-950/80 text-white border-white/15 hover:bg-neutral-900'
            }`}
          >
            <Scan className="w-4 h-4" />
            <span>{isWebXR ? 'Exit AR' : 'WebXR AR'}</span>
          </button>
        )}

        <div className="flex items-center bg-neutral-950/80 border border-white/15 rounded-xl p-0.5">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            aria-label="Undo"
            title="Undo"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-default"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            aria-label="Redo"
            title="Redo"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white disabled:opacity-30 hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-default"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenRooms}
          aria-label="Saved Rooms"
          title="Saved Room Arrangements"
          className="w-11 h-11 rounded-xl bg-neutral-950/80 border border-white/15 flex items-center justify-center text-white hover:bg-neutral-900 active:scale-95 transition-all cursor-pointer"
        >
          <Bookmark className="w-4 h-4" />
        </button>

        {hasObjects && (
          <button
            type="button"
            onClick={onResetScene}
            aria-label="Reset Scene"
            title="Reset Scene"
            className="w-11 h-11 rounded-xl bg-neutral-950/80 border border-white/15 flex items-center justify-center text-white hover:bg-red-950/80 hover:border-red-400/40 active:scale-95 transition-all cursor-pointer"
          >
            {hasObjects ? (
              <Trash2 className="w-4 h-4" />
            ) : (
              <RotateCcw className="w-4 h-4" />
            )}
          </button>
        )}

        <button
          type="button"
          onClick={onCaptureScreenshot}
          aria-label="Save Screenshot"
          title="Save Screenshot"
          className="h-11 px-3.5 rounded-xl bg-white text-neutral-950 font-medium text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 hover:bg-neutral-200 active:scale-95 transition-all cursor-pointer shadow-lg"
        >
          <Camera className="w-4 h-4" />
          <span className="hidden sm:inline">Capture</span>
        </button>
      </div>
    </header>
  );
}

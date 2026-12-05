import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Maximize2,
  Move,
  Palette,
  RotateCw,
  Ruler,
  Trash2,
} from 'lucide-react';
import { PlacedObjectData, TransformTool } from '../types/ar';
import { getCatalogItem, getMaterialOption } from '../ar/models';

interface SelectedObjectPanelProps {
  object: PlacedObjectData;
  activeTool: TransformTool;
  showDimensions: boolean;
  onChangeTool: (tool: TransformTool) => void;
  onToggleDimensions: () => void;
  onUpdate: (patch: Partial<PlacedObjectData>, commitHistory?: boolean) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onDeselect: () => void;
}

export function SelectedObjectPanel({
  object,
  activeTool,
  showDimensions,
  onChangeTool,
  onToggleDimensions,
  onUpdate,
  onDuplicate,
  onDelete,
  onDeselect,
}: SelectedObjectPanelProps) {
  const catalogItem = getCatalogItem(object.modelId);
  const currentMaterial = getMaterialOption(catalogItem, object.materialId);

  const wCm = Math.round(catalogItem.baseDimensions[0] * object.scale * 100);
  const hCm = Math.round(catalogItem.baseDimensions[1] * object.scale * 100);
  const dCm = Math.round(catalogItem.baseDimensions[2] * object.scale * 100);
  const deg = Math.round(
    (((object.rotationY * 180) / Math.PI) % 360 + 360) % 360,
  );

  const nudge = (dx: number, dz: number) => {
    onUpdate(
      {
        position: [
          object.position[0] + dx,
          object.position[1],
          object.position[2] + dz,
        ],
      },
      true,
    );
  };

  return (
    <div className="pointer-events-auto w-full max-w-xl mx-auto rounded-2xl bg-neutral-950/92 border border-white/15 p-3.5 shadow-2xl">
      {/* Header Row: Name, Live Dimensions, Quick Actions */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-sm font-semibold text-white truncate">
              {catalogItem.name}
            </h3>
          </div>
          <div className="text-[11px] font-mono-tabular text-sky-300 mt-0.5">
            {wCm} × {hCm} × {dCm} cm · {Math.round(object.scale * 100)}%
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleDimensions}
            title="Toggle 3D Dimension Guides"
            aria-label="Toggle 3D Dimension Guides"
            className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
              showDimensions
                ? 'bg-sky-500/20 border-sky-400/50 text-sky-300'
                : 'bg-white/5 border-white/10 text-neutral-300 hover:bg-white/10'
            }`}
          >
            <Ruler className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate Object"
            aria-label="Duplicate Object"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/15 active:scale-95 transition-all cursor-pointer"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onDelete}
            title="Delete Object"
            aria-label="Delete Object"
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-red-400 hover:bg-red-500/20 hover:border-red-400/40 active:scale-95 transition-all cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onDeselect}
            title="Done Editing"
            aria-label="Done Editing"
            className="h-10 px-3 rounded-xl bg-white text-neutral-950 text-xs font-semibold flex items-center gap-1 hover:bg-neutral-200 active:scale-95 transition-all cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Done</span>
          </button>
        </div>
      </div>

      {/* Mode Tabs: Move / Rotate / Scale / Finish */}
      <div className="grid grid-cols-4 gap-1.5 my-2.5">
        {(
          [
            { id: 'move', label: 'Move', icon: Move },
            { id: 'rotate', label: 'Rotate', icon: RotateCw },
            { id: 'scale', label: 'Scale', icon: Maximize2 },
            { id: 'finish', label: 'Finish', icon: Palette },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = activeTool === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTool(id)}
              className={`h-10 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                active
                  ? 'bg-white text-neutral-950'
                  : 'bg-white/6 text-neutral-300 hover:bg-white/12 hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tool Controls */}
      <div className="pt-1">
        {activeTool === 'move' && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-neutral-300">
              Drag object directly on the surface or nudge:
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => nudge(-0.1, 0)}
                aria-label="Nudge Left"
                className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, -0.1)}
                aria-label="Nudge Forward"
                className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0, 0.1)}
                aria-label="Nudge Backward"
                className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => nudge(0.1, 0)}
                aria-label="Nudge Right"
                className="w-10 h-10 rounded-lg bg-white/8 hover:bg-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {activeTool === 'rotate' && (
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs text-neutral-200 w-10 shrink-0">
              {deg}°
            </span>
            <input
              type="range"
              min={0}
              max={360}
              step={1}
              value={deg}
              onChange={(e) => {
                const rad = (Number(e.target.value) * Math.PI) / 180;
                onUpdate({ rotationY: rad }, false);
              }}
              onPointerUp={() =>
                onUpdate({ rotationY: object.rotationY }, true)
              }
              className="ar-slider flex-1"
              aria-label="Rotation Angle"
            />
            <button
              type="button"
              onClick={() =>
                onUpdate(
                  { rotationY: object.rotationY + Math.PI / 4 },
                  true,
                )
              }
              className="h-9 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white shrink-0 cursor-pointer"
            >
              +45°
            </button>
          </div>
        )}

        {activeTool === 'scale' && (
          <div className="flex items-center gap-3">
            <span className="font-mono-tabular text-xs text-neutral-200 w-11 shrink-0">
              {object.scale.toFixed(2)}×
            </span>
            <input
              type="range"
              min={0.4}
              max={2.2}
              step={0.02}
              value={object.scale}
              onChange={(e) =>
                onUpdate({ scale: Number(e.target.value) }, false)
              }
              onPointerUp={() => onUpdate({ scale: object.scale }, true)}
              className="ar-slider flex-1"
              aria-label="Object Scale"
            />
            <button
              type="button"
              onClick={() => onUpdate({ scale: 1 }, true)}
              className="h-9 px-3 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white shrink-0 cursor-pointer"
            >
              1:1 Real
            </button>
          </div>
        )}

        {activeTool === 'finish' && (
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto py-0.5">
              {catalogItem.materials.map((mat) => {
                const active = mat.id === currentMaterial.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => onUpdate({ materialId: mat.id }, true)}
                    title={mat.label}
                    aria-label={mat.label}
                    className={`w-10 h-10 rounded-full border-2 shrink-0 flex items-center justify-center transition-transform cursor-pointer ${
                      active
                        ? 'border-white scale-105'
                        : 'border-white/25 hover:border-white/60'
                    }`}
                    style={{ backgroundColor: mat.swatchHex }}
                  >
                    {active && (
                      <Check className="w-4 h-4 text-neutral-950 drop-shadow-[0_0_2px_rgba(255,255,255,0.9)]" />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="text-xs text-neutral-300 truncate">
              {currentMaterial.label}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

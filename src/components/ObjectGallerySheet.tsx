import { useMemo, useState } from 'react';
import { X, Box } from 'lucide-react';
import { CatalogItem, ObjectCategory } from '../types/ar';
import { CATALOG_ITEMS, generateAllThumbnails } from '../ar/models';

const CATEGORIES: ObjectCategory[] = [
  'All',
  'Furniture',
  'Plants',
  'Lighting',
  'Decorations',
  'Appliances',
];

interface ObjectGallerySheetProps {
  open: boolean;
  activeModelId: string | null;
  onSelectModel: (item: CatalogItem) => void;
  onClose: () => void;
}

export function ObjectGallerySheet({
  open,
  activeModelId,
  onSelectModel,
  onClose,
}: ObjectGallerySheetProps) {
  const [category, setCategory] = useState<ObjectCategory>('All');

  // Render real 3D studio thumbnails once on first open
  const thumbnails = useMemo(() => {
    if (!open) return {};
    return generateAllThumbnails();
  }, [open]);

  const filteredItems = useMemo(() => {
    if (category === 'All') return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === category);
  }, [category]);

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex flex-col justify-end pointer-events-none">
      {/* Tap scrim above sheet to dismiss without stopping camera */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/30 pointer-events-auto"
        aria-hidden="true"
      />

      <section
        aria-label="3D Object Gallery"
        className="relative z-10 pointer-events-auto w-full max-w-5xl mx-auto rounded-t-3xl bg-neutral-950/95 border-t border-x border-white/15 shadow-2xl flex flex-col max-h-[62dvh]"
      >
        {/* Drag Handle & Header */}
        <div className="px-5 pt-3 pb-3 border-b border-white/10">
          <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3" />
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-base font-semibold text-white">
                3D Object Gallery
              </h2>
              <p className="text-xs text-neutral-400">
                Select a model to load into your AR surroundings
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Gallery"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Category Filter Tabs */}
          <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`h-9 px-3.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-neutral-950'
                      : 'bg-white/8 text-neutral-300 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable 3D Thumbnails Grid */}
        <div className="overflow-y-auto p-4 pb-safe grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {filteredItems.map((item) => {
            const thumb = thumbnails[item.id];
            const isSelected = activeModelId === item.id;
            const wCm = Math.round(item.baseDimensions[0] * 100);
            const hCm = Math.round(item.baseDimensions[1] * 100);
            const dCm = Math.round(item.baseDimensions[2] * 100);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectModel(item)}
                className={`group text-left rounded-2xl p-2.5 border transition-all cursor-pointer flex flex-col ${
                  isSelected
                    ? 'bg-white/15 border-emerald-400'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                }`}
              >
                <div className="w-full aspect-square rounded-xl bg-neutral-900/90 border border-white/8 flex items-center justify-center overflow-hidden mb-2.5">
                  {thumb ? (
                    <img
                      src={thumb}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1.5 group-hover:scale-105 transition-transform duration-200"
                    />
                  ) : (
                    <Box className="w-8 h-8 text-neutral-500" />
                  )}
                </div>

                <div className="min-w-0 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs font-medium text-white truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-neutral-400 truncate mt-0.5">
                      {item.category} · {item.subtitle}
                    </div>
                  </div>
                  <div className="mt-1.5 text-[11px] font-mono-tabular text-neutral-300">
                    {wCm} × {hCm} × {dCm} cm
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}

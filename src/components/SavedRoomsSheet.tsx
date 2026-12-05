import React, { useState } from 'react';
import { FolderOpen, Plus, Trash2, X } from 'lucide-react';
import { RoomArrangement } from '../types/ar';

interface SavedRoomsSheetProps {
  open: boolean;
  rooms: RoomArrangement[];
  currentObjectCount: number;
  onSaveRoom: (name: string) => void;
  onLoadRoom: (room: RoomArrangement) => void;
  onDeleteRoom: (id: string) => void;
  onClose: () => void;
}

export function SavedRoomsSheet({
  open,
  rooms,
  currentObjectCount,
  onSaveRoom,
  onLoadRoom,
  onDeleteRoom,
  onClose,
}: SavedRoomsSheetProps) {
  const [roomName, setRoomName] = useState('');

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = roomName.trim();
    if (!trimmed || currentObjectCount === 0) return;
    onSaveRoom(trimmed);
    setRoomName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/50"
        aria-hidden="true"
      />

      <section
        aria-label="Saved Room Arrangements"
        className="relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-neutral-950/95 border border-white/15 shadow-2xl flex flex-col max-h-[75dvh]"
      >
        <div className="px-5 pt-4 pb-3 border-b border-white/10 flex items-center justify-between">
          <div>
            <h2 className="font-display text-base font-semibold text-white">
              Room Arrangements
            </h2>
            <p className="text-xs text-neutral-400">
              Save or restore your placed 3D room layouts
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Room Arrangements"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Save Current Arrangement Form */}
        <form
          onSubmit={handleSave}
          className="p-4 border-b border-white/10 flex items-center gap-2"
        >
          <input
            type="text"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            placeholder={
              currentObjectCount > 0
                ? 'Name this arrangement (e.g. Living Room)'
                : 'Place at least 1 object to save'
            }
            disabled={currentObjectCount === 0}
            className="flex-1 h-11 px-3.5 rounded-xl bg-white/8 border border-white/15 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:border-white/40 disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={!roomName.trim() || currentObjectCount === 0}
            className="h-11 px-4 rounded-xl bg-white text-neutral-950 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40 hover:bg-neutral-200 transition-colors cursor-pointer disabled:cursor-default shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Save</span>
          </button>
        </form>

        {/* Saved Layouts List */}
        <div className="overflow-y-auto p-4 pb-safe space-y-2.5">
          {rooms.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-neutral-400">
                No saved room arrangements yet.
              </p>
              <p className="text-xs text-neutral-500 mt-1">
                Place objects in your room and save the layout above.
              </p>
            </div>
          ) : (
            rooms.map((room) => (
              <div
                key={room.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/6 border border-white/10"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-white truncate">
                    {room.name}
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5 font-mono-tabular">
                    {room.objects.length}{' '}
                    {room.objects.length === 1 ? 'object' : 'objects'} ·{' '}
                    {new Date(room.savedAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadRoom(room)}
                    className="h-10 px-3 rounded-lg bg-white text-neutral-950 text-xs font-semibold flex items-center gap-1.5 hover:bg-neutral-200 cursor-pointer"
                  >
                    <FolderOpen className="w-3.5 h-3.5" />
                    <span>Load</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteRoom(room.id)}
                    aria-label={`Delete ${room.name}`}
                    className="w-10 h-10 rounded-lg bg-white/8 hover:bg-red-500/20 text-neutral-300 hover:text-red-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

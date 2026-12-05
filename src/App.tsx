import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Box, Check, Download, Plus, X } from 'lucide-react';
import {
  ARTrackingMode,
  CameraStatus,
  CatalogItem,
  PlacedObjectData,
  RoomArrangement,
  TransformTool,
} from './types/ar';
import { ARViewport, ARViewportHandle } from './ar/ARViewport';
import { getCatalogItem } from './ar/models';
import { TopBar } from './components/TopBar';
import { ObjectGallerySheet } from './components/ObjectGallerySheet';
import { SelectedObjectPanel } from './components/SelectedObjectPanel';
import { SavedRoomsSheet } from './components/SavedRoomsSheet';

const ROOMS_STORAGE_KEY = 'placeit-ar-rooms-v1';

function createUid(): string {
  return `obj_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export default function App() {
  const arRef = useRef<ARViewportHandle | null>(null);
  const overlayRootRef = useRef<HTMLDivElement | null>(null);

  const [cameraStatus, setCameraStatus] =
    useState<CameraStatus>('initializing');
  const [trackingMode, setTrackingMode] =
    useState<ARTrackingMode>('camera-surface');
  const [webXRSupported, setWebXRSupported] = useState(false);
  const [surfaceDetected, setSurfaceDetected] = useState(false);

  // Placed objects & undo/redo history stacks
  const [placedObjects, setPlacedObjects] = useState<PlacedObjectData[]>([]);
  const [undoStack, setUndoStack] = useState<PlacedObjectData[][]>([]);
  const [redoStack, setRedoStack] = useState<PlacedObjectData[][]>([]);

  // Selection & armed placement model
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [pendingModelId, setPendingModelId] = useState<string | null>(null);
  const [pendingMaterialId, setPendingMaterialId] = useState<string | null>(
    null,
  );
  const [activeTool, setActiveTool] = useState<TransformTool>('move');
  const [showDimensions, setShowDimensions] = useState(true);

  // Drawers & Modals
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [roomsOpen, setRoomsOpen] = useState(false);
  const [savedRooms, setSavedRooms] = useState<RoomArrangement[]>(() => {
    try {
      const raw = localStorage.getItem(ROOMS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as RoomArrangement[]) : [];
    } catch {
      return [];
    }
  });

  // Screenshot toast preview
  const [capturePreview, setCapturePreview] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const dragSnapshotRef = useRef<PlacedObjectData[] | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(null), 2400);
    return () => window.clearTimeout(t);
  }, [toastMsg]);

  useEffect(() => {
    try {
      localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(savedRooms));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedRooms]);

  const commitHistory = useCallback((previousState: PlacedObjectData[]) => {
    setUndoStack((prev) => [...prev.slice(-29), previousState]);
    setRedoStack([]);
  }, []);

  const handlePlaceObject = useCallback(
    (
      modelId: string,
      materialId: string,
      position: [number, number, number],
      rotationY: number,
    ) => {
      const newObj: PlacedObjectData = {
        uid: createUid(),
        modelId,
        materialId,
        position,
        rotationY,
        scale: 1,
      };
      setPlacedObjects((prev) => {
        commitHistory(prev);
        return [...prev, newObj];
      });
      setSelectedUid(newObj.uid);
      setPendingModelId(null);
      setPendingMaterialId(null);
      setActiveTool('move');
    },
    [commitHistory],
  );

  const handleUpdateObject = useCallback(
    (
      uid: string,
      patch: Partial<PlacedObjectData>,
      commitToHistory = false,
    ) => {
      setPlacedObjects((prev) => {
        if (!commitToHistory && !dragSnapshotRef.current) {
          dragSnapshotRef.current = prev;
        }
        const next = prev.map((obj) =>
          obj.uid === uid ? { ...obj, ...patch } : obj,
        );
        if (commitToHistory) {
          const base = dragSnapshotRef.current ?? prev;
          dragSnapshotRef.current = null;
          commitHistory(base);
        }
        return next;
      });
    },
    [commitHistory],
  );

  const handleDuplicateSelected = useCallback(() => {
    if (!selectedUid) return;
    const source = placedObjects.find((o) => o.uid === selectedUid);
    if (!source) return;
    const clone: PlacedObjectData = {
      ...source,
      uid: createUid(),
      position: [
        source.position[0] + 0.45,
        source.position[1],
        source.position[2] + 0.25,
      ],
    };
    setPlacedObjects((prev) => {
      commitHistory(prev);
      return [...prev, clone];
    });
    setSelectedUid(clone.uid);
    showToast('Object duplicated');
  }, [selectedUid, placedObjects, commitHistory, showToast]);

  const handleDeleteSelected = useCallback(() => {
    if (!selectedUid) return;
    setPlacedObjects((prev) => {
      commitHistory(prev);
      return prev.filter((o) => o.uid !== selectedUid);
    });
    setSelectedUid(null);
    showToast('Object removed');
  }, [selectedUid, commitHistory, showToast]);

  const handleResetScene = useCallback(() => {
    if (placedObjects.length === 0) return;
    commitHistory(placedObjects);
    setPlacedObjects([]);
    setSelectedUid(null);
    setPendingModelId(null);
    showToast('Scene cleared');
  }, [placedObjects, commitHistory, showToast]);

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const previous = prev[prev.length - 1];
      setRedoStack((r) => [...r, placedObjects]);
      setPlacedObjects(previous);
      setSelectedUid((curr) =>
        curr && previous.some((o) => o.uid === curr) ? curr : null,
      );
      return prev.slice(0, -1);
    });
  }, [placedObjects]);

  const handleRedo = useCallback(() => {
    setRedoStack((prev) => {
      if (prev.length === 0) return prev;
      const nextState = prev[prev.length - 1];
      setUndoStack((u) => [...u, placedObjects]);
      setPlacedObjects(nextState);
      setSelectedUid((curr) =>
        curr && nextState.some((o) => o.uid === curr) ? curr : null,
      );
      return prev.slice(0, -1);
    });
  }, [placedObjects]);

  const handleSelectGalleryModel = useCallback((item: CatalogItem) => {
    setPendingModelId(item.id);
    setPendingMaterialId(item.defaultMaterialId);
    setSelectedUid(null);
    setGalleryOpen(false);
  }, []);

  const handleCaptureScreenshot = useCallback(async () => {
    const dataUrl = await arRef.current?.captureScreenshot();
    if (!dataUrl) {
      showToast('Unable to capture screenshot');
      return;
    }
    setCapturePreview(dataUrl);

    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `placeit-ar-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast('Screenshot saved');
  }, [showToast]);

  const handleToggleWebXR = useCallback(async () => {
    if (trackingMode === 'webxr-ar') {
      await arRef.current?.exitWebXR();
    } else {
      const ok = await arRef.current?.enterWebXR();
      if (!ok) {
        showToast('WebXR AR session unavailable on this browser');
      }
    }
  }, [trackingMode, showToast]);

  const handleSaveRoom = useCallback(
    (name: string) => {
      const room: RoomArrangement = {
        id: `room_${Date.now().toString(36)}`,
        name,
        savedAt: new Date().toISOString(),
        objects: placedObjects,
      };
      setSavedRooms((prev) => [room, ...prev]);
      showToast(`Saved "${name}"`);
    },
    [placedObjects, showToast],
  );

  const handleLoadRoom = useCallback(
    (room: RoomArrangement) => {
      commitHistory(placedObjects);
      setPlacedObjects(
        room.objects.map((o) => ({
          ...o,
          uid: createUid(),
        })),
      );
      setSelectedUid(null);
      setPendingModelId(null);
      setRoomsOpen(false);
      showToast(`Loaded "${room.name}"`);
    },
    [commitHistory, placedObjects, showToast],
  );

  const handleDeleteRoom = useCallback((id: string) => {
    setSavedRooms((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const selectedObject = useMemo(
    () => placedObjects.find((o) => o.uid === selectedUid) ?? null,
    [placedObjects, selectedUid],
  );

  const pendingItem = useMemo(
    () => (pendingModelId ? getCatalogItem(pendingModelId) : null),
    [pendingModelId],
  );

  return (
    <div
      ref={overlayRootRef}
      className="relative w-full h-[100dvh] overflow-hidden bg-black text-white select-none"
    >
      {/* Full-Viewport Camera-First AR Engine */}
      <ARViewport
        ref={arRef}
        placedObjects={placedObjects}
        selectedUid={selectedUid}
        pendingModelId={pendingModelId}
        pendingMaterialId={pendingMaterialId}
        activeTool={activeTool}
        showDimensions={showDimensions}
        overlayRootRef={overlayRootRef}
        onCameraStatusChange={setCameraStatus}
        onTrackingModeChange={setTrackingMode}
        onWebXRSupportChange={setWebXRSupported}
        onSurfaceDetectedChange={setSurfaceDetected}
        onPlaceObject={handlePlaceObject}
        onSelectObject={setSelectedUid}
        onUpdateObject={handleUpdateObject}
      />

      {/* Top AR Controls Overlay */}
      <div className="relative z-20 pointer-events-none flex flex-col justify-between h-full">
        <TopBar
          canUndo={undoStack.length > 0}
          canRedo={redoStack.length > 0}
          hasObjects={placedObjects.length > 0}
          webXRSupported={webXRSupported}
          trackingMode={trackingMode}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onToggleWebXR={handleToggleWebXR}
          onOpenRooms={() => setRoomsOpen(true)}
          onResetScene={handleResetScene}
          onCaptureScreenshot={handleCaptureScreenshot}
        />

        {/* Subtle Center Scanning / Placement Guidance */}
        <div className="px-4 flex flex-col items-center gap-2 pointer-events-none">
          {cameraStatus === 'active' &&
            !selectedObject &&
            !galleryOpen &&
            (pendingItem ? (
              <div className="pointer-events-auto flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-950/80 border border-emerald-400/40 text-xs text-white shadow-lg">
                <span>
                  Tap a detected surface to place{' '}
                  <strong className="font-medium">{pendingItem.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => arRef.current?.placePendingAtReticle()}
                  className="ml-1 px-2.5 py-1 rounded-full bg-emerald-400 text-neutral-950 font-semibold text-[11px] hover:bg-emerald-300 cursor-pointer flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" />
                  <span>Place</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPendingModelId(null)}
                  aria-label="Cancel placement"
                  className="p-1 text-neutral-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              (!surfaceDetected || placedObjects.length === 0) && (
                <div className="px-4 py-2 rounded-full bg-neutral-950/70 border border-white/12 text-xs text-neutral-100 text-center max-w-xs">
                  Move your phone slowly to scan your surroundings.
                </div>
              )
            ))}

          {/* Transient Feedback Toast */}
          {toastMsg && (
            <div className="px-3.5 py-1.5 rounded-full bg-white text-neutral-950 text-xs font-medium flex items-center gap-1.5 shadow-lg">
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>{toastMsg}</span>
            </div>
          )}
        </div>

        {/* Bottom Thumb Zone: Selected Object Inspector OR Primary Objects Button */}
        <div className="px-4 pb-safe flex flex-col items-center gap-3 pointer-events-none">
          {selectedObject ? (
            <SelectedObjectPanel
              object={selectedObject}
              activeTool={activeTool}
              showDimensions={showDimensions}
              onChangeTool={setActiveTool}
              onToggleDimensions={() => setShowDimensions((v) => !v)}
              onUpdate={(patch, commit) =>
                handleUpdateObject(selectedObject.uid, patch, commit)
              }
              onDuplicate={handleDuplicateSelected}
              onDelete={handleDeleteSelected}
              onDeselect={() => setSelectedUid(null)}
            />
          ) : (
            <div className="pointer-events-auto flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="h-13 px-7 rounded-2xl bg-white text-neutral-950 font-display font-semibold text-sm flex items-center gap-2.5 shadow-2xl hover:bg-neutral-100 active:scale-[0.97] transition-all cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>Objects</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Screenshot Thumbnail Preview Card (auto-dismissible, allows manual re-download) */}
      {capturePreview && (
        <div className="fixed bottom-24 right-4 z-30 w-28 rounded-xl overflow-hidden bg-neutral-950 border border-white/20 shadow-2xl">
          <img
            src={capturePreview}
            alt="AR Screenshot Capture"
            className="w-full h-36 object-cover"
          />
          <div className="flex items-center justify-between p-1.5 bg-neutral-950">
            <a
              href={capturePreview}
              download={`placeit-ar-${Date.now()}.png`}
              className="text-[11px] font-medium text-emerald-400 flex items-center gap-1 px-1"
            >
              <Download className="w-3 h-3" />
              <span>Save</span>
            </a>
            <button
              type="button"
              onClick={() => setCapturePreview(null)}
              aria-label="Dismiss Preview"
              className="p-1 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Bottom 3D Object Gallery (Camera stays open behind) */}
      <ObjectGallerySheet
        open={galleryOpen}
        activeModelId={pendingModelId}
        onSelectModel={handleSelectGalleryModel}
        onClose={() => setGalleryOpen(false)}
      />

      {/* Saved Room Arrangements Drawer */}
      <SavedRoomsSheet
        open={roomsOpen}
        rooms={savedRooms}
        currentObjectCount={placedObjects.length}
        onSaveRoom={handleSaveRoom}
        onLoadRoom={handleLoadRoom}
        onDeleteRoom={handleDeleteRoom}
        onClose={() => setRoomsOpen(false)}
      />
    </div>
  );
}

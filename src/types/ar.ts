export type ObjectCategory =
  | 'All'
  | 'Furniture'
  | 'Plants'
  | 'Lighting'
  | 'Decorations'
  | 'Appliances';

export interface MaterialOption {
  id: string;
  label: string;
  swatchHex: string;
  primaryColor: string;
  secondaryColor?: string;
  roughness: number;
  metalness: number;
  textureType?: 'oak' | 'walnut' | 'fabric' | 'stone' | 'metal' | 'ceramic' | 'rug' | 'none';
}

export interface CatalogItem {
  id: string;
  name: string;
  category: Exclude<ObjectCategory, 'All'>;
  subtitle: string;
  /** Real-world dimensions in meters [width, height, depth] at 1.0x scale */
  baseDimensions: [number, number, number];
  /** Default material option ID */
  defaultMaterialId: string;
  /** Supported materials and color finishes */
  materials: MaterialOption[];
  /** Preferred surface hint */
  surfaceHint: 'floor' | 'tabletop' | 'any';
}

export interface PlacedObjectData {
  uid: string;
  modelId: string;
  position: [number, number, number];
  rotationY: number; // radians
  scale: number; // uniform scale multiplier (default 1)
  materialId: string;
}

export interface RoomArrangement {
  id: string;
  name: string;
  savedAt: string;
  objects: PlacedObjectData[];
}

export type CameraStatus =
  | 'initializing'
  | 'active'
  | 'permission-needed'
  | 'denied'
  | 'unavailable';

export type ARTrackingMode =
  | 'webxr-ar'
  | 'camera-sensors'
  | 'camera-surface';

export type TransformTool = 'move' | 'rotate' | 'scale' | 'finish';

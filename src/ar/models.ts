import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { CatalogItem, MaterialOption } from '../types/ar';
import {
  getBauhausArtTexture,
  getContactShadowTexture,
  getFabricTexture,
  getPressureGaugeTexture,
  getRugTexture,
  getStoneTexture,
  getWoodTexture,
} from './textures';

export const CATALOG_ITEMS: CatalogItem[] = [
  // ── FURNITURE ──────────────────────────────────────────────
  {
    id: 'oslo-lounge-chair',
    name: 'Oslo Lounge Chair',
    category: 'Furniture',
    subtitle: 'Upholstered oak armchair',
    baseDimensions: [0.76, 0.78, 0.74],
    defaultMaterialId: 'oat-boucle',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'oat-boucle',
        label: 'Oatmeal Bouclé',
        swatchHex: '#E8E2D5',
        primaryColor: '#E8E2D5',
        secondaryColor: '#B88B58',
        roughness: 0.88,
        metalness: 0.02,
        textureType: 'fabric',
      },
      {
        id: 'sage-linen',
        label: 'Sage Linen',
        swatchHex: '#6F8272',
        primaryColor: '#6F8272',
        secondaryColor: '#A87C4F',
        roughness: 0.86,
        metalness: 0.02,
        textureType: 'fabric',
      },
      {
        id: 'cognac-leather',
        label: 'Cognac Leather',
        swatchHex: '#9C5230',
        primaryColor: '#9C5230',
        secondaryColor: '#4A3321',
        roughness: 0.42,
        metalness: 0.06,
        textureType: 'none',
      },
      {
        id: 'charcoal-wool',
        label: 'Charcoal Wool',
        swatchHex: '#31363F',
        primaryColor: '#31363F',
        secondaryColor: '#252629',
        roughness: 0.9,
        metalness: 0.03,
        textureType: 'fabric',
      },
    ],
  },
  {
    id: 'kyoto-coffee-table',
    name: 'Kyoto Coffee Table',
    category: 'Furniture',
    subtitle: 'Fluted low architectural table',
    baseDimensions: [1.10, 0.40, 0.62],
    defaultMaterialId: 'white-oak',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'white-oak',
        label: 'White Oak',
        swatchHex: '#C9A87C',
        primaryColor: '#C9A87C',
        secondaryColor: '#B49164',
        roughness: 0.56,
        metalness: 0.03,
        textureType: 'oak',
      },
      {
        id: 'smoked-walnut',
        label: 'Smoked Walnut',
        swatchHex: '#5C3D28',
        primaryColor: '#5C3D28',
        secondaryColor: '#462D1C',
        roughness: 0.48,
        metalness: 0.04,
        textureType: 'walnut',
      },
      {
        id: 'roman-travertine',
        label: 'Travertine',
        swatchHex: '#DDD3C2',
        primaryColor: '#DDD3C2',
        secondaryColor: '#C5B9A5',
        roughness: 0.62,
        metalness: 0.02,
        textureType: 'stone',
      },
      {
        id: 'matte-ash',
        label: 'Matte Black Ash',
        swatchHex: '#232529',
        primaryColor: '#232529',
        secondaryColor: '#191B1E',
        roughness: 0.64,
        metalness: 0.08,
        textureType: 'oak',
      },
    ],
  },
  {
    id: 'soho-bookshelf',
    name: 'Soho Shelving Unit',
    category: 'Furniture',
    subtitle: '4-tier steel & timber bookcase',
    baseDimensions: [0.84, 1.64, 0.34],
    defaultMaterialId: 'black-oak',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'black-oak',
        label: 'Matte Steel & Oak',
        swatchHex: '#202226',
        primaryColor: '#C4A073',
        secondaryColor: '#202226',
        roughness: 0.55,
        metalness: 0.1,
        textureType: 'oak',
      },
      {
        id: 'brass-walnut',
        label: 'Brass & Walnut',
        swatchHex: '#B68F40',
        primaryColor: '#5A3A26',
        secondaryColor: '#C69D4B',
        roughness: 0.44,
        metalness: 0.25,
        textureType: 'walnut',
      },
      {
        id: 'silver-ash',
        label: 'Brushed Steel & Ash',
        swatchHex: '#B9C0C7',
        primaryColor: '#D8CEBE',
        secondaryColor: '#AEB6BE',
        roughness: 0.5,
        metalness: 0.3,
        textureType: 'oak',
      },
    ],
  },
  {
    id: 'noma-dining-chair',
    name: 'Noma Dining Chair',
    category: 'Furniture',
    subtitle: 'Sculpted bentwood side chair',
    baseDimensions: [0.50, 0.80, 0.52],
    defaultMaterialId: 'natural-oak',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'natural-oak',
        label: 'Natural Oak',
        swatchHex: '#C59F70',
        primaryColor: '#C59F70',
        secondaryColor: '#DCD6CA',
        roughness: 0.55,
        metalness: 0.02,
        textureType: 'oak',
      },
      {
        id: 'walnut-espresso',
        label: 'Walnut & Espresso',
        swatchHex: '#593A27',
        primaryColor: '#593A27',
        secondaryColor: '#2C2623',
        roughness: 0.48,
        metalness: 0.04,
        textureType: 'walnut',
      },
      {
        id: 'nordic-black',
        label: 'Nordic Black',
        swatchHex: '#24262A',
        primaryColor: '#24262A',
        secondaryColor: '#3B3F46',
        roughness: 0.65,
        metalness: 0.05,
        textureType: 'none',
      },
    ],
  },

  // ── PLANTS ─────────────────────────────────────────────────
  {
    id: 'monstera-planter',
    name: 'Monstera Deliciosa',
    category: 'Plants',
    subtitle: 'Indoor plant in ribbed pot',
    baseDimensions: [0.58, 0.92, 0.58],
    defaultMaterialId: 'terracotta',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'terracotta',
        label: 'Terracotta Clay',
        swatchHex: '#BA6546',
        primaryColor: '#BA6546',
        secondaryColor: '#356E42',
        roughness: 0.78,
        metalness: 0.02,
        textureType: 'ceramic',
      },
      {
        id: 'chalk-ceramic',
        label: 'Matte Chalk',
        swatchHex: '#EAE6DE',
        primaryColor: '#EAE6DE',
        secondaryColor: '#356E42',
        roughness: 0.65,
        metalness: 0.02,
        textureType: 'ceramic',
      },
      {
        id: 'sage-glaze',
        label: 'Sage Glaze',
        swatchHex: '#7A9182',
        primaryColor: '#7A9182',
        secondaryColor: '#2E663B',
        roughness: 0.35,
        metalness: 0.05,
        textureType: 'ceramic',
      },
      {
        id: 'charcoal-stone',
        label: 'Charcoal Stone',
        swatchHex: '#2C3035',
        primaryColor: '#2C3035',
        secondaryColor: '#356E42',
        roughness: 0.72,
        metalness: 0.04,
        textureType: 'stone',
      },
    ],
  },
  {
    id: 'fiddle-leaf-fig',
    name: 'Fiddle Leaf Fig Tree',
    category: 'Plants',
    subtitle: 'Tall indoor statement tree',
    baseDimensions: [0.64, 1.38, 0.64],
    defaultMaterialId: 'warm-stone',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'warm-stone',
        label: 'Warm Sandstone',
        swatchHex: '#D8CFC2',
        primaryColor: '#D8CFC2',
        secondaryColor: '#2E6239',
        roughness: 0.75,
        metalness: 0.02,
        textureType: 'stone',
      },
      {
        id: 'matte-slate',
        label: 'Matte Slate',
        swatchHex: '#353A40',
        primaryColor: '#353A40',
        secondaryColor: '#2E6239',
        roughness: 0.68,
        metalness: 0.04,
        textureType: 'ceramic',
      },
      {
        id: 'raw-terracotta',
        label: 'Raw Terracotta',
        swatchHex: '#B66042',
        primaryColor: '#B66042',
        secondaryColor: '#2E6239',
        roughness: 0.82,
        metalness: 0.02,
        textureType: 'ceramic',
      },
    ],
  },
  {
    id: 'succulent-trio',
    name: 'Succulent Trough',
    category: 'Plants',
    subtitle: 'Tabletop concrete planter',
    baseDimensions: [0.34, 0.22, 0.18],
    defaultMaterialId: 'raw-concrete',
    surfaceHint: 'tabletop',
    materials: [
      {
        id: 'raw-concrete',
        label: 'Raw Concrete',
        swatchHex: '#9BA0A6',
        primaryColor: '#9BA0A6',
        secondaryColor: '#5B8E6D',
        roughness: 0.84,
        metalness: 0.02,
        textureType: 'stone',
      },
      {
        id: 'ivory-ceramic',
        label: 'Ivory Ceramic',
        swatchHex: '#ECE8E0',
        primaryColor: '#ECE8E0',
        secondaryColor: '#5B8E6D',
        roughness: 0.42,
        metalness: 0.03,
        textureType: 'ceramic',
      },
      {
        id: 'obsidian-matte',
        label: 'Matte Obsidian',
        swatchHex: '#25282D',
        primaryColor: '#25282D',
        secondaryColor: '#639473',
        roughness: 0.68,
        metalness: 0.05,
        textureType: 'ceramic',
      },
    ],
  },

  // ── LIGHTING ───────────────────────────────────────────────
  {
    id: 'arco-floor-lamp',
    name: 'Arco Floor Lamp',
    category: 'Lighting',
    subtitle: 'Marble base arched reading lamp',
    baseDimensions: [0.44, 1.76, 0.92],
    defaultMaterialId: 'brushed-brass',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'brushed-brass',
        label: 'Brushed Brass',
        swatchHex: '#C9A24E',
        primaryColor: '#C9A24E',
        secondaryColor: '#ECE8E1',
        roughness: 0.26,
        metalness: 0.88,
        textureType: 'metal',
      },
      {
        id: 'matte-black',
        label: 'Matte Black',
        swatchHex: '#212327',
        primaryColor: '#212327',
        secondaryColor: '#2D3035',
        roughness: 0.54,
        metalness: 0.45,
        textureType: 'metal',
      },
      {
        id: 'polished-chrome',
        label: 'Brushed Steel',
        swatchHex: '#CFD6DD',
        primaryColor: '#CFD6DD',
        secondaryColor: '#EAEAEA',
        roughness: 0.2,
        metalness: 0.92,
        textureType: 'metal',
      },
    ],
  },
  {
    id: 'mushroom-table-lamp',
    name: 'Bellhop Table Lamp',
    category: 'Lighting',
    subtitle: 'Warm ambient dome lamp',
    baseDimensions: [0.28, 0.36, 0.28],
    defaultMaterialId: 'opal-cream',
    surfaceHint: 'tabletop',
    materials: [
      {
        id: 'opal-cream',
        label: 'Opal Cream',
        swatchHex: '#F3EDE2',
        primaryColor: '#F3EDE2',
        secondaryColor: '#C8A458',
        roughness: 0.28,
        metalness: 0.08,
        textureType: 'none',
      },
      {
        id: 'burnt-amber',
        label: 'Amber Glaze',
        swatchHex: '#C76D3B',
        primaryColor: '#C76D3B',
        secondaryColor: '#2A2C30',
        roughness: 0.24,
        metalness: 0.12,
        textureType: 'none',
      },
      {
        id: 'smoked-chrome',
        label: 'Smoked Chrome',
        swatchHex: '#636973',
        primaryColor: '#636973',
        secondaryColor: '#3A3E44',
        roughness: 0.18,
        metalness: 0.88,
        textureType: 'metal',
      },
      {
        id: 'forest-enamel',
        label: 'Forest Enamel',
        swatchHex: '#2F4D3F',
        primaryColor: '#2F4D3F',
        secondaryColor: '#C8A458',
        roughness: 0.26,
        metalness: 0.15,
        textureType: 'none',
      },
    ],
  },
  {
    id: 'pedestal-lantern',
    name: 'Minimalist Column Lamp',
    category: 'Lighting',
    subtitle: 'Soft diffused floor lantern',
    baseDimensions: [0.24, 0.72, 0.24],
    defaultMaterialId: 'rice-paper',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'rice-paper',
        label: 'Warm Rice Paper',
        swatchHex: '#F4EFE4',
        primaryColor: '#F4EFE4',
        secondaryColor: '#232428',
        roughness: 0.85,
        metalness: 0.0,
        textureType: 'none',
      },
      {
        id: 'oak-ribbed',
        label: 'Oak & Linen',
        swatchHex: '#D8C7AF',
        primaryColor: '#EDE6DA',
        secondaryColor: '#A98256',
        roughness: 0.75,
        metalness: 0.02,
        textureType: 'oak',
      },
    ],
  },

  // ── DECORATIONS ────────────────────────────────────────────
  {
    id: 'ceramic-vase',
    name: 'Sculptural Amphora Vase',
    category: 'Decorations',
    subtitle: 'Ceramic vessel with dried stems',
    baseDimensions: [0.26, 0.46, 0.26],
    defaultMaterialId: 'raw-travertine',
    surfaceHint: 'any',
    materials: [
      {
        id: 'raw-travertine',
        label: 'Raw Travertine',
        swatchHex: '#DDD4C6',
        primaryColor: '#DDD4C6',
        secondaryColor: '#B59B78',
        roughness: 0.76,
        metalness: 0.02,
        textureType: 'stone',
      },
      {
        id: 'cobalt-glaze',
        label: 'Cobalt Glaze',
        swatchHex: '#2B4C7E',
        primaryColor: '#2B4C7E',
        secondaryColor: '#C4AF8E',
        roughness: 0.24,
        metalness: 0.08,
        textureType: 'ceramic',
      },
      {
        id: 'terracotta-matte',
        label: 'Terracotta',
        swatchHex: '#BC6647',
        primaryColor: '#BC6647',
        secondaryColor: '#C5B08F',
        roughness: 0.78,
        metalness: 0.02,
        textureType: 'ceramic',
      },
      {
        id: 'obsidian-glaze',
        label: 'Obsidian',
        swatchHex: '#1F2227',
        primaryColor: '#1F2227',
        secondaryColor: '#C9B596',
        roughness: 0.34,
        metalness: 0.1,
        textureType: 'ceramic',
      },
    ],
  },
  {
    id: 'framed-art-easel',
    name: 'Bauhaus Gallery Frame',
    category: 'Decorations',
    subtitle: 'Standing framed architectural print',
    baseDimensions: [0.56, 0.76, 0.26],
    defaultMaterialId: 'oak-frame',
    surfaceHint: 'any',
    materials: [
      {
        id: 'oak-frame',
        label: 'White Oak Frame',
        swatchHex: '#C59E6E',
        primaryColor: '#C59E6E',
        roughness: 0.56,
        metalness: 0.02,
        textureType: 'oak',
      },
      {
        id: 'walnut-frame',
        label: 'Walnut Frame',
        swatchHex: '#593A27',
        primaryColor: '#593A27',
        roughness: 0.48,
        metalness: 0.04,
        textureType: 'walnut',
      },
      {
        id: 'black-frame',
        label: 'Gallery Black',
        swatchHex: '#1F2125',
        primaryColor: '#1F2125',
        roughness: 0.5,
        metalness: 0.12,
        textureType: 'none',
      },
    ],
  },
  {
    id: 'woven-area-rug',
    name: 'Woven Round Area Rug',
    category: 'Decorations',
    subtitle: 'Low-profile bouclé floor rug',
    baseDimensions: [1.80, 0.02, 1.80],
    defaultMaterialId: 'oatmeal-weave',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'oatmeal-weave',
        label: 'Oatmeal Weave',
        swatchHex: '#DFD6C7',
        primaryColor: '#DFD6C7',
        secondaryColor: '#9C8A75',
        roughness: 0.95,
        metalness: 0.0,
        textureType: 'rug',
      },
      {
        id: 'slate-weave',
        label: 'Slate Charcoal',
        swatchHex: '#434850',
        primaryColor: '#434850',
        secondaryColor: '#CBD2D9',
        roughness: 0.94,
        metalness: 0.0,
        textureType: 'rug',
      },
      {
        id: 'sage-weave',
        label: 'Muted Sage',
        swatchHex: '#7D9082',
        primaryColor: '#7D9082',
        secondaryColor: '#EFECE6',
        roughness: 0.94,
        metalness: 0.0,
        textureType: 'rug',
      },
      {
        id: 'rust-weave',
        label: 'Warm Clay',
        swatchHex: '#AD654D',
        primaryColor: '#AD654D',
        secondaryColor: '#EFE7DC',
        roughness: 0.94,
        metalness: 0.0,
        textureType: 'rug',
      },
    ],
  },

  // ── APPLIANCES ─────────────────────────────────────────────
  {
    id: 'espresso-machine',
    name: 'Barista Espresso Station',
    category: 'Appliances',
    subtitle: 'Dual-boiler countertop machine',
    baseDimensions: [0.32, 0.38, 0.36],
    defaultMaterialId: 'brushed-steel',
    surfaceHint: 'tabletop',
    materials: [
      {
        id: 'brushed-steel',
        label: 'Brushed Steel',
        swatchHex: '#C8CFD6',
        primaryColor: '#C8CFD6',
        secondaryColor: '#1E2126',
        roughness: 0.24,
        metalness: 0.88,
        textureType: 'metal',
      },
      {
        id: 'matte-graphite',
        label: 'Matte Graphite',
        swatchHex: '#282B30',
        primaryColor: '#282B30',
        secondaryColor: '#B89456',
        roughness: 0.42,
        metalness: 0.35,
        textureType: 'metal',
      },
      {
        id: 'sage-enamel',
        label: 'Sage Enamel',
        swatchHex: '#6F887A',
        primaryColor: '#6F887A',
        secondaryColor: '#B89456',
        roughness: 0.26,
        metalness: 0.18,
        textureType: 'none',
      },
      {
        id: 'cream-enamel',
        label: 'Cream Enamel',
        swatchHex: '#EAE3D5',
        primaryColor: '#EAE3D5',
        secondaryColor: '#9C6844',
        roughness: 0.26,
        metalness: 0.14,
        textureType: 'none',
      },
    ],
  },
  {
    id: 'air-purifier',
    name: 'Aero Air Purifier',
    category: 'Appliances',
    subtitle: '360° HEPA cylindrical tower',
    baseDimensions: [0.28, 0.62, 0.28],
    defaultMaterialId: 'matte-chalk',
    surfaceHint: 'floor',
    materials: [
      {
        id: 'matte-chalk',
        label: 'Matte Chalk',
        swatchHex: '#ECEAE5',
        primaryColor: '#ECEAE5',
        secondaryColor: '#373C42',
        roughness: 0.45,
        metalness: 0.05,
        textureType: 'none',
      },
      {
        id: 'slate-graphite',
        label: 'Slate Graphite',
        swatchHex: '#33373E',
        primaryColor: '#33373E',
        secondaryColor: '#1C1E22',
        roughness: 0.46,
        metalness: 0.14,
        textureType: 'none',
      },
      {
        id: 'warm-sand',
        label: 'Warm Sand',
        swatchHex: '#D1C5B4',
        primaryColor: '#D1C5B4',
        secondaryColor: '#4A433B',
        roughness: 0.48,
        metalness: 0.04,
        textureType: 'none',
      },
    ],
  },
];

export function getCatalogItem(modelId: string): CatalogItem {
  return CATALOG_ITEMS.find((item) => item.id === modelId) ?? CATALOG_ITEMS[0];
}

export function getMaterialOption(item: CatalogItem, materialId?: string): MaterialOption {
  return (
    item.materials.find((m) => m.id === materialId) ??
    item.materials.find((m) => m.id === item.defaultMaterialId) ??
    item.materials[0]
  );
}

function makePrimaryMaterial(mat: MaterialOption): THREE.MeshStandardMaterial {
  let map: THREE.Texture | null = null;
  if (mat.textureType === 'oak' || mat.textureType === 'walnut') {
    map = getWoodTexture(mat.textureType, mat.primaryColor);
  } else if (mat.textureType === 'fabric') {
    map = getFabricTexture(mat.primaryColor);
  } else if (mat.textureType === 'stone') {
    map = getStoneTexture(mat.primaryColor);
  } else if (mat.textureType === 'rug') {
    map = getRugTexture(mat.primaryColor, mat.secondaryColor);
  }

  return new THREE.MeshStandardMaterial({
    color: map ? 0xffffff : new THREE.Color(mat.primaryColor),
    map,
    roughness: mat.roughness,
    metalness: mat.metalness,
  });
}

function addContactShadow(group: THREE.Group, radiusX: number, radiusZ: number) {
  const shadowGeo = new THREE.PlaneGeometry(radiusX * 2.1, radiusZ * 2.1);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.y = 0.002;
  shadowMesh.userData.isContactShadow = true;
  group.add(shadowMesh);
}

function enableShadows(group: THREE.Group) {
  group.traverse((obj) => {
    if ((obj as THREE.Mesh).isMesh) {
      const mesh = obj as THREE.Mesh;
      if (!mesh.userData.isContactShadow) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    }
  });
}

/**
 * Builds a realistic composite multi-part 3D model pivoted at bottom-center (y = 0).
 */
export function buildModelGroup(modelId: string, materialId?: string): THREE.Group {
  const item = getCatalogItem(modelId);
  const matOpt = getMaterialOption(item, materialId);
  const group = new THREE.Group();
  group.name = item.id;

  const primaryMat = makePrimaryMaterial(matOpt);
  const secondaryColor = matOpt.secondaryColor ?? '#8C6B48';

  switch (modelId) {
    case 'oslo-lounge-chair': {
      const woodMat = new THREE.MeshStandardMaterial({
        map: getWoodTexture('oak', secondaryColor),
        roughness: 0.52,
        metalness: 0.04,
      });
      const brassMat = new THREE.MeshStandardMaterial({
        color: 0xc8a252,
        roughness: 0.25,
        metalness: 0.88,
      });

      // Seat cushion
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.62), primaryMat);
      seat.position.set(0, 0.36, 0.03);
      group.add(seat);

      // Base frame apron
      const apron = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.58), woodMat);
      apron.position.set(0, 0.27, 0.03);
      group.add(apron);

      // Angled backrest cushion
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 0.13), primaryMat);
      backrest.position.set(0, 0.56, -0.24);
      backrest.rotation.x = -0.18;
      group.add(backrest);

      // Left & right sculpted armrests
      for (const side of [-1, 1]) {
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.56), primaryMat);
        arm.position.set(side * 0.33, 0.48, -0.01);
        group.add(arm);

        const armCap = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.03, 0.56), woodMat);
        armCap.position.set(side * 0.33, 0.575, -0.01);
        group.add(armCap);
      }

      // 4 splayed legs + brass ferrules
      const legGeo = new THREE.CylinderGeometry(0.024, 0.016, 0.27, 14);
      const ferruleGeo = new THREE.CylinderGeometry(0.017, 0.015, 0.04, 14);
      const legPositions: [number, number, number, number][] = [
        [-0.27, 0.26, 0.12, -0.12],
        [0.27, 0.26, -0.12, -0.12],
        [-0.27, -0.22, 0.12, 0.14],
        [0.27, -0.22, -0.12, 0.14],
      ];
      for (const [lx, lz, rz, rx] of legPositions) {
        const leg = new THREE.Mesh(legGeo, woodMat);
        leg.position.set(lx, 0.135, lz);
        leg.rotation.set(rx, 0, rz);
        group.add(leg);

        const ferrule = new THREE.Mesh(ferruleGeo, brassMat);
        ferrule.position.set(lx * 1.04, 0.02, lz * 1.04);
        ferrule.rotation.set(rx, 0, rz);
        group.add(ferrule);
      }

      // Accent lumbar pillow
      const pillowMat = new THREE.MeshStandardMaterial({
        color: 0xd9cbb8,
        roughness: 0.9,
        metalness: 0.0,
      });
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.24, 0.09), pillowMat);
      pillow.position.set(0, 0.50, -0.14);
      pillow.rotation.x = -0.24;
      group.add(pillow);

      addContactShadow(group, 0.45, 0.44);
      break;
    }

    case 'kyoto-coffee-table': {
      // Rounded-edge architectural tabletop using extruded stadium shape
      const shape = new THREE.Shape();
      const w = 1.10;
      const d = 0.62;
      const r = 0.22;
      shape.moveTo(-w / 2 + r, -d / 2);
      shape.lineTo(w / 2 - r, -d / 2);
      shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
      shape.lineTo(w / 2, d / 2 - r);
      shape.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
      shape.lineTo(-w / 2 + r, d / 2);
      shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
      shape.lineTo(-w / 2, -d / 2 + r);
      shape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);

      const topGeo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 3,
      });
      topGeo.rotateX(Math.PI / 2);
      const top = new THREE.Mesh(topGeo, primaryMat);
      top.position.y = 0.40;
      group.add(top);

      // Lower slatted shelf
      const shelfMat = primaryMat.clone();
      for (let i = -2; i <= 2; i++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.016, 0.055), shelfMat);
        slat.position.set(0, 0.14, i * 0.075);
        group.add(slat);
      }

      // Fluted pillar legs
      const legGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.36, 20);
      for (const lx of [-0.34, 0.34]) {
        for (const lz of [-0.15, 0.15]) {
          const leg = new THREE.Mesh(legGeo, primaryMat);
          leg.position.set(lx, 0.18, lz);
          group.add(leg);
        }
      }

      // Decorative ceramic tray on tabletop
      const trayMat = new THREE.MeshStandardMaterial({
        color: 0x2a2d32,
        roughness: 0.4,
        metalness: 0.1,
      });
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.02, 24), trayMat);
      tray.position.set(0.22, 0.415, 0.04);
      group.add(tray);

      addContactShadow(group, 0.62, 0.38);
      break;
    }

    case 'soho-bookshelf': {
      const frameMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.36,
        metalness: 0.72,
      });
      const shelfMat = primaryMat;

      // 4 vertical steel uprights
      const postGeo = new THREE.BoxGeometry(0.026, 1.64, 0.026);
      for (const px of [-0.40, 0.40]) {
        for (const pz of [-0.15, 0.15]) {
          const post = new THREE.Mesh(postGeo, frameMat);
          post.position.set(px, 0.82, pz);
          group.add(post);
        }
      }

      // Cross-brace bars at back
      const braceGeo = new THREE.CylinderGeometry(0.008, 0.008, 1.72, 8);
      for (const dir of [-1, 1]) {
        const brace = new THREE.Mesh(braceGeo, frameMat);
        brace.position.set(0, 0.84, -0.15);
        brace.rotation.z = dir * 0.45;
        group.add(brace);
      }

      // 4 timber shelves
      const heights = [0.12, 0.58, 1.06, 1.56];
      const shelfGeo = new THREE.BoxGeometry(0.82, 0.028, 0.32);
      for (const sy of heights) {
        const shelf = new THREE.Mesh(shelfGeo, shelfMat);
        shelf.position.set(0, sy, 0);
        group.add(shelf);
      }

      // Curated book stacks & ceramic accent
      const bookColors = [0x3b4d5e, 0xb96848, 0xdfd6c7, 0x4b6352, 0x26292e];
      bookColors.forEach((c, idx) => {
        const bMat = new THREE.MeshStandardMaterial({ color: c, roughness: 0.72 });
        const bh = 0.21 + (idx % 3) * 0.03;
        const book = new THREE.Mesh(new THREE.BoxGeometry(0.035, bh, 0.20), bMat);
        book.position.set(-0.26 + idx * 0.04, 0.594 + bh / 2, 0.01);
        group.add(book);
      });

      const accentOrb = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 20, 20),
        new THREE.MeshStandardMaterial({ color: 0xd9d2c5, roughness: 0.5 }),
      );
      accentOrb.position.set(0.18, 1.074 + 0.075, 0.02);
      group.add(accentOrb);

      addContactShadow(group, 0.50, 0.24);
      break;
    }

    case 'noma-dining-chair': {
      const seatPadMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.82,
        metalness: 0.02,
      });

      // Seat frame & cushion
      const seatFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.03, 24), primaryMat);
      seatFrame.position.set(0, 0.45, 0.02);
      group.add(seatFrame);

      const cushion = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.032, 24), seatPadMat);
      cushion.position.set(0, 0.475, 0.02);
      group.add(cushion);

      // 4 tapered legs
      const legGeo = new THREE.CylinderGeometry(0.018, 0.012, 0.45, 12);
      const legOffsets: [number, number, number, number][] = [
        [-0.16, 0.16, 0.06, -0.06],
        [0.16, 0.16, -0.06, -0.06],
        [-0.16, -0.15, 0.06, 0.08],
        [0.16, -0.15, -0.06, 0.08],
      ];
      for (const [lx, lz, rz, rx] of legOffsets) {
        const leg = new THREE.Mesh(legGeo, primaryMat);
        leg.position.set(lx, 0.225, lz);
        leg.rotation.set(rx, 0, rz);
        group.add(leg);
      }

      // Backrest uprights + curved top rail
      for (const side of [-1, 1]) {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.36, 12), primaryMat);
        st.position.set(side * 0.15, 0.62, -0.18);
        st.rotation.x = -0.1;
        group.add(st);
      }

      const railGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.11, 24, 1, true, Math.PI * 0.72, Math.PI * 0.56);
      const railMat = primaryMat.clone();
      railMat.side = THREE.DoubleSide;
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(0, 0.74, -0.02);
      group.add(rail);

      addContactShadow(group, 0.28, 0.28);
      break;
    }

    case 'monstera-planter': {
      const potMat = primaryMat;
      const soilMat = new THREE.MeshStandardMaterial({ color: 0x2d2219, roughness: 0.96 });
      const leafMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.42,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });

      // Lathe ceramic planter
      const potPoints = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.13, 0.0),
        new THREE.Vector2(0.165, 0.14),
        new THREE.Vector2(0.175, 0.30),
        new THREE.Vector2(0.16, 0.31),
        new THREE.Vector2(0.15, 0.27),
      ];
      const potGeo = new THREE.LatheGeometry(potPoints, 28);
      const pot = new THREE.Mesh(potGeo, potMat);
      group.add(pot);

      // Soil disc
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.03, 20), soilMat);
      soil.position.y = 0.265;
      group.add(soil);

      // Sculpted heart-shaped leaves on curved stems
      const leafShape = new THREE.Shape();
      leafShape.moveTo(0, 0);
      leafShape.bezierCurveTo(0.11, 0.04, 0.14, 0.18, 0.06, 0.26);
      leafShape.bezierCurveTo(0.02, 0.30, -0.02, 0.30, -0.06, 0.26);
      leafShape.bezierCurveTo(-0.14, 0.18, -0.11, 0.04, 0, 0);

      const leafGeo = new THREE.ShapeGeometry(leafShape, 12);

      const leafConfigs = [
        { yaw: 0.2, tilt: 0.55, h: 0.54, scale: 1.05 },
        { yaw: 1.3, tilt: 0.72, h: 0.62, scale: 1.15 },
        { yaw: 2.4, tilt: 0.48, h: 0.72, scale: 0.95 },
        { yaw: 3.3, tilt: 0.66, h: 0.58, scale: 1.1 },
        { yaw: 4.3, tilt: 0.58, h: 0.68, scale: 1.0 },
        { yaw: 5.2, tilt: 0.75, h: 0.50, scale: 0.9 },
        { yaw: 0.7, tilt: 0.32, h: 0.82, scale: 0.85 },
        { yaw: 3.8, tilt: 0.35, h: 0.78, scale: 0.88 },
      ];

      leafConfigs.forEach((cfg) => {
        const stemCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.26, 0),
          new THREE.Vector3(Math.sin(cfg.yaw) * 0.06, (0.26 + cfg.h) * 0.55, Math.cos(cfg.yaw) * 0.06),
          new THREE.Vector3(Math.sin(cfg.yaw) * 0.14, cfg.h, Math.cos(cfg.yaw) * 0.14),
        ]);
        const stemGeo = new THREE.TubeGeometry(stemCurve, 8, 0.008, 6, false);
        const stem = new THREE.Mesh(stemGeo, leafMat);
        group.add(stem);

        const leaf = new THREE.Mesh(leafGeo, leafMat);
        leaf.position.set(Math.sin(cfg.yaw) * 0.14, cfg.h, Math.cos(cfg.yaw) * 0.14);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.y = cfg.yaw;
        leaf.rotation.x = Math.PI / 2 - cfg.tilt;
        leaf.scale.setScalar(cfg.scale);
        group.add(leaf);
      });

      addContactShadow(group, 0.24, 0.24);
      break;
    }

    case 'fiddle-leaf-fig': {
      const potMat = primaryMat;
      const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.88 });
      const leafMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.38,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });

      // Cylinder planter + rim
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.34, 24), potMat);
      pot.position.y = 0.17;
      group.add(pot);

      const soil = new THREE.Mesh(
        new THREE.CylinderGeometry(0.165, 0.165, 0.02, 20),
        new THREE.MeshStandardMaterial({ color: 0x2b2017, roughness: 0.96 }),
      );
      soil.position.y = 0.33;
      group.add(soil);

      // Main trunk & 2 upper branches
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.032, 0.72, 10), trunkMat);
      trunk.position.y = 0.68;
      group.add(trunk);

      const branch1 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.42, 8), trunkMat);
      branch1.position.set(0.09, 1.02, 0.04);
      branch1.rotation.z = -0.45;
      group.add(branch1);

      const branch2 = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.38, 8), trunkMat);
      branch2.position.set(-0.08, 0.98, -0.05);
      branch2.rotation.z = 0.42;
      group.add(branch2);

      // Broad violin-shaped leaves
      const figShape = new THREE.Shape();
      figShape.moveTo(0, 0);
      figShape.bezierCurveTo(0.07, 0.05, 0.11, 0.16, 0.07, 0.24);
      figShape.bezierCurveTo(0.03, 0.28, -0.03, 0.28, -0.07, 0.24);
      figShape.bezierCurveTo(-0.11, 0.16, -0.07, 0.05, 0, 0);
      const figLeafGeo = new THREE.ShapeGeometry(figShape, 10);

      for (let i = 0; i < 14; i++) {
        const angle = (i / 14) * Math.PI * 2 + (i % 2) * 0.4;
        const height = 0.76 + (i / 14) * 0.56;
        const radius = 0.06 + (i % 3) * 0.05;
        const leaf = new THREE.Mesh(figLeafGeo, leafMat);
        leaf.position.set(Math.sin(angle) * radius, height, Math.cos(angle) * radius);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.y = angle;
        leaf.rotation.x = 0.85 + (i % 3) * 0.18;
        leaf.scale.setScalar(0.85 + (i % 4) * 0.1);
        group.add(leaf);
      }

      addContactShadow(group, 0.26, 0.26);
      break;
    }

    case 'succulent-trio': {
      // Concrete rectangular trough
      const trough = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.16), primaryMat);
      trough.position.y = 0.045;
      group.add(trough);

      const soil = new THREE.Mesh(
        new THREE.BoxGeometry(0.30, 0.02, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x3b3127, roughness: 0.95 }),
      );
      soil.position.y = 0.085;
      group.add(soil);

      const rosetteMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.52,
        metalness: 0.02,
      });

      const petalGeo = new THREE.ConeGeometry(0.022, 0.055, 6);
      [-0.095, 0, 0.095].forEach((cx, idx) => {
        const rosette = new THREE.Group();
        rosette.position.set(cx, 0.095, 0);
        for (let ring = 0; ring < 2; ring++) {
          const count = ring === 0 ? 6 : 9;
          for (let p = 0; p < count; p++) {
            const a = (p / count) * Math.PI * 2 + ring * 0.35;
            const petal = new THREE.Mesh(petalGeo, rosetteMat);
            petal.position.set(Math.sin(a) * (0.015 + ring * 0.018), 0.02, Math.cos(a) * (0.015 + ring * 0.018));
            petal.rotation.order = 'YXZ';
            petal.rotation.y = a;
            petal.rotation.x = 0.4 + ring * 0.45;
            rosette.add(petal);
          }
        }
        rosette.scale.setScalar(idx === 1 ? 1.15 : 0.92);
        group.add(rosette);
      });

      addContactShadow(group, 0.21, 0.12);
      break;
    }

    case 'arco-floor-lamp': {
      const marbleMat = new THREE.MeshStandardMaterial({
        map: getStoneTexture('#EFECE6'),
        roughness: 0.25,
        metalness: 0.04,
      });
      const metalMat = primaryMat;

      // Heavy marble plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.48, 0.24), marbleMat);
      plinth.position.set(0, 0.24, -0.32);
      group.add(plinth);

      // Sweeping arched stem
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.48, -0.32),
        new THREE.Vector3(0, 1.38, -0.26),
        new THREE.Vector3(0, 1.78, 0.06),
        new THREE.Vector3(0, 1.66, 0.34),
        new THREE.Vector3(0, 1.48, 0.40),
      ]);
      const stemGeo = new THREE.TubeGeometry(curve, 32, 0.015, 12, false);
      const stem = new THREE.Mesh(stemGeo, metalMat);
      group.add(stem);

      // Spun metal dome shade
      const shadeGeo = new THREE.SphereGeometry(0.16, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.58);
      const shadeMat = metalMat.clone();
      shadeMat.side = THREE.DoubleSide;
      const shade = new THREE.Mesh(shadeGeo, shadeMat);
      shade.position.set(0, 1.36, 0.40);
      group.add(shade);

      // Warm glowing bulb
      const bulbMat = new THREE.MeshStandardMaterial({
        color: 0xfff3d6,
        emissive: 0xffcf77,
        emissiveIntensity: 1.6,
        roughness: 0.2,
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), bulbMat);
      bulb.position.set(0, 1.36, 0.40);
      group.add(bulb);

      const lampLight = new THREE.PointLight(0xffdca3, 1.2, 3.2, 2);
      lampLight.position.set(0, 1.30, 0.40);
      group.add(lampLight);

      addContactShadow(group, 0.28, 0.52);
      break;
    }

    case 'mushroom-table-lamp': {
      const stemMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.28,
        metalness: 0.68,
      });

      // Turned base & stem
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.025, 24), stemMat);
      base.position.y = 0.0125;
      group.add(base);

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.032, 0.20, 20), stemMat);
      stem.position.y = 0.12;
      group.add(stem);

      // Glowing dome shade
      const domeGeo = new THREE.SphereGeometry(0.14, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.62);
      const domeMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(matOpt.primaryColor),
        emissive: new THREE.Color('#ffcf87'),
        emissiveIntensity: 0.42,
        roughness: matOpt.roughness,
        metalness: matOpt.metalness,
        clearcoat: 0.6,
        side: THREE.DoubleSide,
      });
      const dome = new THREE.Mesh(domeGeo, domeMat);
      dome.position.y = 0.22;
      group.add(dome);

      const diffuser = new THREE.Mesh(
        new THREE.CircleGeometry(0.13, 24),
        new THREE.MeshBasicMaterial({ color: 0xffe8bd, side: THREE.DoubleSide }),
      );
      diffuser.rotation.x = Math.PI / 2;
      diffuser.position.y = 0.21;
      group.add(diffuser);

      addContactShadow(group, 0.16, 0.16);
      break;
    }

    case 'pedestal-lantern': {
      const frameMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.55,
        metalness: 0.18,
      });

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.025, 24), frameMat);
      base.position.y = 0.0125;
      group.add(base);

      // Three slim legs
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.68, 8), frameMat);
        leg.position.set(Math.sin(a) * 0.105, 0.35, Math.cos(a) * 0.105);
        group.add(leg);
      }

      // Warm glowing paper shade
      const shadeMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(matOpt.primaryColor),
        emissive: 0xffd79e,
        emissiveIntensity: 0.55,
        roughness: 0.85,
      });
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.56, 24), shadeMat);
      shade.position.y = 0.39;
      group.add(shade);

      addContactShadow(group, 0.16, 0.16);
      break;
    }

    case 'ceramic-vase': {
      // Lathe amphora body
      const pts = [
        new THREE.Vector2(0.0, 0.0),
        new THREE.Vector2(0.075, 0.0),
        new THREE.Vector2(0.12, 0.11),
        new THREE.Vector2(0.115, 0.21),
        new THREE.Vector2(0.055, 0.29),
        new THREE.Vector2(0.062, 0.33),
        new THREE.Vector2(0.048, 0.33),
      ];
      const vase = new THREE.Mesh(new THREE.LatheGeometry(pts, 28), primaryMat);
      group.add(vase);

      // Dried botanical stems
      const stemMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.85,
      });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.3;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.004, 0.34, 6), stemMat);
        stem.position.set(Math.sin(a) * 0.025, 0.32, Math.cos(a) * 0.025);
        stem.rotation.z = Math.sin(a) * 0.22;
        stem.rotation.x = Math.cos(a) * 0.22;
        group.add(stem);

        const plume = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), stemMat);
        plume.scale.set(0.7, 1.8, 0.7);
        plume.position.set(Math.sin(a) * 0.055, 0.44, Math.cos(a) * 0.055);
        group.add(plume);
      }

      addContactShadow(group, 0.14, 0.14);
      break;
    }

    case 'framed-art-easel': {
      // Standing gallery frame with rear support leg
      const frameGroup = new THREE.Group();
      frameGroup.position.set(0, 0.02, 0.03);
      frameGroup.rotation.x = -0.14;

      const frameDepth = 0.04;
      const fw = 0.56;
      const fh = 0.74;
      const border = 0.035;

      // 4 miter-style frame bars
      const topBar = new THREE.Mesh(new THREE.BoxGeometry(fw, border, frameDepth), primaryMat);
      topBar.position.y = fh - border / 2;
      frameGroup.add(topBar);

      const botBar = new THREE.Mesh(new THREE.BoxGeometry(fw, border, frameDepth), primaryMat);
      botBar.position.y = border / 2;
      frameGroup.add(botBar);

      const leftBar = new THREE.Mesh(new THREE.BoxGeometry(border, fh - border * 2, frameDepth), primaryMat);
      leftBar.position.set(-fw / 2 + border / 2, fh / 2, 0);
      frameGroup.add(leftBar);

      const rightBar = new THREE.Mesh(new THREE.BoxGeometry(border, fh - border * 2, frameDepth), primaryMat);
      rightBar.position.set(fw / 2 - border / 2, fh / 2, 0);
      frameGroup.add(rightBar);

      // Artwork canvas
      const artMat = new THREE.MeshStandardMaterial({
        map: getBauhausArtTexture(),
        roughness: 0.75,
      });
      const artwork = new THREE.Mesh(new THREE.PlaneGeometry(fw - border * 2, fh - border * 2), artMat);
      artwork.position.set(0, fh / 2, 0.004);
      frameGroup.add(artwork);

      // Backing board
      const back = new THREE.Mesh(
        new THREE.BoxGeometry(fw - 0.02, fh - 0.02, 0.012),
        new THREE.MeshStandardMaterial({ color: 0x3b352f, roughness: 0.9 }),
      );
      back.position.set(0, fh / 2, -0.01);
      frameGroup.add(back);

      group.add(frameGroup);

      // Rear easel strut
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.58, 0.022), primaryMat);
      strut.position.set(0, 0.27, -0.12);
      strut.rotation.x = 0.34;
      group.add(strut);

      addContactShadow(group, 0.32, 0.18);
      break;
    }

    case 'woven-area-rug': {
      const rugMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.90, 0.90, 0.016, 48), primaryMat);
      rugMesh.position.y = 0.008;
      group.add(rugMesh);

      // Subtle bound edge rim
      const rim = new THREE.Mesh(
        new THREE.TorusGeometry(0.895, 0.01, 10, 48),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color(matOpt.secondaryColor ?? '#bfb6a8'),
          roughness: 0.95,
        }),
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.01;
      group.add(rim);
      break;
    }

    case 'espresso-machine': {
      const darkTrim = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.45,
        metalness: 0.35,
      });
      const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xdbe2e8,
        roughness: 0.16,
        metalness: 0.92,
      });

      // Main chassis
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.34, 0.32), primaryMat);
      body.position.set(0, 0.19, -0.02);
      group.add(body);

      // Drip tray base
      const tray = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.045, 0.14), chromeMat);
      tray.position.set(0, 0.0225, 0.14);
      group.add(tray);

      // Group head + portafilter
      const groupHead = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.06, 20), chromeMat);
      groupHead.position.set(0, 0.23, 0.15);
      group.add(groupHead);

      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.14, 14), darkTrim);
      handle.rotation.x = Math.PI / 2;
      handle.position.set(0, 0.21, 0.24);
      group.add(handle);

      // Pressure gauge dial
      const gauge = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 0.014, 24),
        new THREE.MeshStandardMaterial({ map: getPressureGaugeTexture(), roughness: 0.3 }),
      );
      gauge.rotation.x = Math.PI / 2;
      gauge.position.set(-0.08, 0.29, 0.142);
      group.add(gauge);

      // Steam wand
      const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.14, 10), chromeMat);
      wand.position.set(0.11, 0.20, 0.15);
      wand.rotation.z = -0.25;
      group.add(wand);

      // Espresso cup on drip tray
      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.022, 0.055, 18),
        new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.22 }),
      );
      cup.position.set(0, 0.072, 0.145);
      group.add(cup);

      addContactShadow(group, 0.20, 0.22);
      break;
    }

    case 'air-purifier':
    default: {
      const accentMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(secondaryColor),
        roughness: 0.55,
        metalness: 0.2,
      });

      // Lower intake cylinder with subtle perforated look
      const intake = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.138, 0.34, 32), accentMat);
      intake.position.y = 0.17;
      group.add(intake);

      // Upper clean housing
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.135, 0.27, 32), primaryMat);
      upper.position.y = 0.475;
      group.add(upper);

      // Recessed top fan grille ring
      const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 12, 32), primaryMat);
      topRim.rotation.x = Math.PI / 2;
      topRim.position.y = 0.61;
      group.add(topRim);

      const fanCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.095, 0.095, 0.02, 24),
        new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: 0.6 }),
      );
      fanCore.position.y = 0.60;
      group.add(fanCore);

      // Subtle carry handle bar
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.008, 8, 20, Math.PI), accentMat);
      handle.position.set(0, 0.60, 0);
      group.add(handle);

      addContactShadow(group, 0.18, 0.18);
      break;
    }
  }

  enableShadows(group);
  return group;
}

const thumbnailCache = new Map<string, string>();

/**
 * Generates crisp offscreen 3D studio thumbnails of every model in the catalog.
 */
export function generateAllThumbnails(): Record<string, string> {
  const result: Record<string, string> = {};
  const missing = CATALOG_ITEMS.filter((item) => !thumbnailCache.has(item.id));

  if (missing.length === 0) {
    CATALOG_ITEMS.forEach((item) => {
      result[item.id] = thumbnailCache.get(item.id)!;
    });
    return result;
  }

  try {
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
    });
    renderer.setSize(220, 220);
    renderer.setPixelRatio(1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const pmrem = new THREE.PMREMGenerator(renderer);
    const scene = new THREE.Scene();
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const key = new THREE.DirectionalLight(0xfff5e8, 2.1);
    key.position.set(3, 5, 4);
    scene.add(key);

    const fill = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.9);
    scene.add(fill);

    const camera = new THREE.PerspectiveCamera(36, 1, 0.05, 30);

    for (const item of missing) {
      const model = buildModelGroup(item.id, item.defaultMaterialId);
      scene.add(model);

      // Fit camera nicely to bounding box
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.25);
      const dist = maxDim * 2.05;
      camera.position.set(center.x + dist * 0.65, center.y + dist * 0.46, center.z + dist * 0.85);
      camera.lookAt(center.x, center.y, center.z);

      renderer.render(scene, camera);
      const url = renderer.domElement.toDataURL('image/png');
      thumbnailCache.set(item.id, url);

      scene.remove(model);
    }

    pmrem.dispose();
    renderer.dispose();
  } catch {
    // Fallback gracefully if offscreen WebGL fails
  }

  CATALOG_ITEMS.forEach((item) => {
    if (thumbnailCache.has(item.id)) {
      result[item.id] = thumbnailCache.get(item.id)!;
    }
  });
  return result;
}

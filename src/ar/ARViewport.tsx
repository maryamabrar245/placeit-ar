import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Camera, RefreshCw, ShieldAlert } from 'lucide-react';
import {
  ARTrackingMode,
  CameraStatus,
  PlacedObjectData,
  TransformTool,
} from '../types/ar';
import { buildModelGroup, getCatalogItem } from './models';
import { getDetectedPlaneGridTexture } from './textures';

export interface ARViewportHandle {
  captureScreenshot: () => Promise<string | null>;
  enterWebXR: () => Promise<boolean>;
  exitWebXR: () => Promise<void>;
  placePendingAtReticle: () => void;
  recenterView: () => void;
}

interface ARViewportProps {
  placedObjects: PlacedObjectData[];
  selectedUid: string | null;
  pendingModelId: string | null;
  pendingMaterialId: string | null;
  activeTool: TransformTool;
  showDimensions: boolean;
  overlayRootRef: React.RefObject<HTMLDivElement | null>;
  onCameraStatusChange: (status: CameraStatus) => void;
  onTrackingModeChange: (mode: ARTrackingMode) => void;
  onWebXRSupportChange: (supported: boolean) => void;
  onSurfaceDetectedChange: (detected: boolean) => void;
  onPlaceObject: (
    modelId: string,
    materialId: string,
    position: [number, number, number],
    rotationY: number,
  ) => void;
  onSelectObject: (uid: string | null) => void;
  onUpdateObject: (
    uid: string,
    patch: Partial<PlacedObjectData>,
    commitHistory?: boolean,
  ) => void;
}

// Reusable module-scope math helpers (zero GC inside frame loop)
const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();
const _groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const _hitPoint = new THREE.Vector3();
const _mat4 = new THREE.Matrix4();
const _vec3A = new THREE.Vector3();
const _quatA = new THREE.Quaternion();
const _scaleA = new THREE.Vector3();
const _euler = new THREE.Euler(0, 0, 0, 'YXZ');

export const ARViewport = forwardRef<ARViewportHandle, ARViewportProps>(
  function ARViewport(
    {
      placedObjects,
      selectedUid,
      pendingModelId,
      pendingMaterialId,
      activeTool,
      showDimensions,
      overlayRootRef,
      onCameraStatusChange,
      onTrackingModeChange,
      onWebXRSupportChange,
      onSurfaceDetectedChange,
      onPlaceObject,
      onSelectObject,
      onUpdateObject,
    },
    ref,
  ) {
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const canvasHostRef = useRef<HTMLDivElement | null>(null);
    const streamRef = useRef<MediaStream | null>(null);

    const [localCamStatus, setLocalCamStatus] =
      useState<CameraStatus>('initializing');
    const [cameraFacing, setCameraFacing] = useState<'environment' | 'user'>(
      'environment',
    );
    const [camErrorMsg, setCamErrorMsg] = useState<string>('');
    const [xrActive, setXrActive] = useState(false);

    // Keep latest props in refs so WebGL loop & handlers never go stale
    const propsRef = useRef({
      placedObjects,
      selectedUid,
      pendingModelId,
      pendingMaterialId,
      activeTool,
      showDimensions,
      onPlaceObject,
      onSelectObject,
      onUpdateObject,
      onSurfaceDetectedChange,
      onTrackingModeChange,
    });
    propsRef.current = {
      placedObjects,
      selectedUid,
      pendingModelId,
      pendingMaterialId,
      activeTool,
      showDimensions,
      onPlaceObject,
      onSelectObject,
      onUpdateObject,
      onSurfaceDetectedChange,
      onTrackingModeChange,
    };

    // Three.js scene refs
    const threeRef = useRef<{
      renderer: THREE.WebGLRenderer;
      scene: THREE.Scene;
      camera: THREE.PerspectiveCamera;
      reticle: THREE.Group;
      floorGrid: THREE.Mesh;
      selectionRing: THREE.Mesh;
      dimensionBox: THREE.Box3Helper;
      objectGroups: Map<
        string,
        {
          group: THREE.Group;
          modelId: string;
          materialId: string;
          spawnTime: number;
        }
      >;
      xrSession: XRSession | null;
      xrHitTestSource: XRHitTestSource | null;
      xrRefSpace: XRReferenceSpace | null;
      reticleValid: boolean;
      reticlePos: THREE.Vector3;
      gyroActive: boolean;
      sensorYaw: number;
      sensorPitch: number;
      sensorRoll: number;
      manualYawOffset: number;
      manualPitchOffset: number;
      surfaceScanProgress: number;
      surfaceDetected: boolean;
      planeMeshes: Map<XRPlane, THREE.Mesh>;
    } | null>(null);

    // Camera lifecycle
    const stopCamera = useCallback(() => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }, []);

    const startCamera = useCallback(
      async (facing: 'environment' | 'user' = cameraFacing) => {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setLocalCamStatus('unavailable');
          onCameraStatusChange('unavailable');
          setCamErrorMsg(
            'Camera API requires HTTPS or a browser supporting live camera access.',
          );
          return;
        }

        setLocalCamStatus('initializing');
        onCameraStatusChange('initializing');
        setCamErrorMsg('');
        stopCamera();

        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: facing },
              width: { ideal: 1920 },
              height: { ideal: 1080 },
            },
            audio: false,
          });
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play().catch(() => {});
          }
          setLocalCamStatus('active');
          onCameraStatusChange('active');
        } catch (err) {
          const error = err as DOMException;
          if (
            error?.name === 'NotAllowedError' ||
            error?.name === 'PermissionDeniedError'
          ) {
            setLocalCamStatus('denied');
            onCameraStatusChange('denied');
            setCamErrorMsg(
              'Camera permission is required to view virtual 3D objects in your real surroundings.',
            );
          } else if (
            error?.name === 'NotFoundError' ||
            error?.name === 'DevicesNotFoundError'
          ) {
            setLocalCamStatus('unavailable');
            onCameraStatusChange('unavailable');
            setCamErrorMsg('No physical camera was detected on this device.');
          } else {
            setLocalCamStatus('permission-needed');
            onCameraStatusChange('permission-needed');
            setCamErrorMsg(
              'Tap below to grant camera access and start scanning your space.',
            );
          }
        }
      },
      [cameraFacing, onCameraStatusChange, stopCamera],
    );

    // Check WebXR immersive-ar availability
    useEffect(() => {
      if (typeof navigator !== 'undefined' && 'xr' in navigator && navigator.xr) {
        navigator.xr
          .isSessionSupported('immersive-ar')
          .then((supported) => onWebXRSupportChange(supported))
          .catch(() => onWebXRSupportChange(false));
      } else {
        onWebXRSupportChange(false);
      }
    }, [onWebXRSupportChange]);

    // Launch live camera immediately on mount
    useEffect(() => {
      startCamera('environment');
      return () => {
        stopCamera();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // DeviceOrientation sensor listener (real gyroscope tracking for mobile AR)
    useEffect(() => {
      let baseAlpha: number | null = null;

      const handleOrientation = (e: DeviceOrientationEvent) => {
        const ctx = threeRef.current;
        if (!ctx || ctx.xrSession) return;
        if (e.beta === null || e.gamma === null || e.alpha === null) return;

        if (baseAlpha === null) baseAlpha = e.alpha;

        ctx.gyroActive = true;
        // Convert phone portrait/landscape Euler angles into camera pitch & yaw
        const alphaRad = THREE.MathUtils.degToRad(e.alpha - baseAlpha);
        const betaRad = THREE.MathUtils.degToRad(e.beta);
        // Phone held upright (~65-80 deg beta) looks slightly down toward the floor
        const pitch = THREE.MathUtils.clamp(betaRad - Math.PI / 2, -1.25, 0.75);

        const deltaMovement =
          Math.abs(ctx.sensorYaw - alphaRad) + Math.abs(ctx.sensorPitch - pitch);
        ctx.sensorYaw = alphaRad;
        ctx.sensorPitch = pitch;
        ctx.sensorRoll = THREE.MathUtils.degToRad(e.gamma) * 0.15;

        if (!ctx.surfaceDetected) {
          ctx.surfaceScanProgress = Math.min(
            1,
            ctx.surfaceScanProgress + deltaMovement * 2.4 + 0.015,
          );
          if (ctx.surfaceScanProgress >= 0.45) {
            ctx.surfaceDetected = true;
            propsRef.current.onSurfaceDetectedChange(true);
            propsRef.current.onTrackingModeChange('camera-sensors');
          }
        }
      };

      window.addEventListener('deviceorientation', handleOrientation);
      return () => {
        window.removeEventListener('deviceorientation', handleOrientation);
      };
    }, []);

    // Request iOS 13+ DeviceOrientation permission on first user gesture if needed
    const ensureMotionPermission = useCallback(async () => {
      const DeviceOrientationEvt = window.DeviceOrientationEvent as unknown as {
        requestPermission?: () => Promise<'granted' | 'denied'>;
      };
      if (
        DeviceOrientationEvt &&
        typeof DeviceOrientationEvt.requestPermission === 'function'
      ) {
        try {
          await DeviceOrientationEvt.requestPermission();
        } catch {
          // User declined or not required
        }
      }
    }, []);

    // Initialize Three.js WebGLRenderer & AR Scene once
    useEffect(() => {
      const host = canvasHostRef.current;
      if (!host) return;

      const isSoftwareGl = (() => {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      })();

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: 'high-performance',
      });
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.08;
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
      );
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.xr.enabled = true;
      renderer.setSize(host.clientWidth, host.clientHeight);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.touchAction = 'none';
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();

      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      scene.environment = pmremGenerator.fromScene(
        new RoomEnvironment(),
        0.04,
      ).texture;
      pmremGenerator.dispose();

      // Natural studio + daylight AR lighting rig
      const hemiLight = new THREE.HemisphereLight(0xf1f5f9, 0x334155, 0.95);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xfff6ea, 1.85);
      keyLight.position.set(3.5, 6.5, 3.5);
      keyLight.castShadow = !isSoftwareGl;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 20;
      const d = 5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      scene.add(keyLight);

      // Transparent shadow-receiving floor plane (grounding virtual objects onto real video floor)
      const shadowFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.ShadowMaterial({ opacity: 0.28 }),
      );
      shadowFloor.rotation.x = -Math.PI / 2;
      shadowFloor.receiveShadow = true;
      scene.add(shadowFloor);

      // Subtle detected surface dot-grid overlay (helps users see detected plane)
      const gridTex = getDetectedPlaneGridTexture();
      const floorGridMat = new THREE.MeshBasicMaterial({
        map: gridTex,
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
      });
      const floorGrid = new THREE.Mesh(new THREE.CircleGeometry(5.5, 48), floorGridMat);
      floorGrid.rotation.x = -Math.PI / 2;
      floorGrid.position.y = 0.001;
      scene.add(floorGrid);

      // Surface Placement Reticle
      const reticle = new THREE.Group();
      const outerRing = new THREE.Mesh(
        new THREE.RingGeometry(0.14, 0.165, 40),
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.92,
        }),
      );
      outerRing.rotation.x = -Math.PI / 2;
      reticle.add(outerRing);

      const innerDot = new THREE.Mesh(
        new THREE.CircleGeometry(0.024, 24),
        new THREE.MeshBasicMaterial({
          color: 0x34d399,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.95,
        }),
      );
      innerDot.rotation.x = -Math.PI / 2;
      innerDot.position.y = 0.001;
      reticle.add(innerDot);
      reticle.position.set(0, 0.003, -2.0);
      scene.add(reticle);

      // Selection indicator ring on floor
      const selectionRing = new THREE.Mesh(
        new THREE.RingGeometry(0.38, 0.42, 48),
        new THREE.MeshBasicMaterial({
          color: 0x38bdf8,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
        }),
      );
      selectionRing.rotation.x = -Math.PI / 2;
      selectionRing.visible = false;
      scene.add(selectionRing);

      // 3D bounding dimension wireframe helper
      const dimensionBox = new THREE.Box3Helper(
        new THREE.Box3(),
        new THREE.Color(0x38bdf8),
      );
      dimensionBox.visible = false;
      scene.add(dimensionBox);

      const camera = new THREE.PerspectiveCamera(
        58,
        host.clientWidth / Math.max(1, host.clientHeight),
        0.05,
        60,
      );
      // Standing eye/phone height looking slightly down toward floor at ~2.1m ahead
      camera.position.set(0, 1.38, 0);
      camera.rotation.order = 'YXZ';

      threeRef.current = {
        renderer,
        scene,
        camera,
        reticle,
        floorGrid,
        selectionRing,
        dimensionBox,
        objectGroups: new Map(),
        xrSession: null,
        xrHitTestSource: null,
        xrRefSpace: null,
        reticleValid: true,
        reticlePos: new THREE.Vector3(0, 0, -2.1),
        gyroActive: false,
        sensorYaw: 0,
        sensorPitch: -0.46,
        sensorRoll: 0,
        manualYawOffset: 0,
        manualPitchOffset: -0.46,
        surfaceScanProgress: 0,
        surfaceDetected: false,
        planeMeshes: new Map(),
      };

      // Surface stabilizes cleanly after initial camera scan window
      const scanTimer = window.setTimeout(() => {
        const ctx = threeRef.current;
        if (ctx && !ctx.surfaceDetected) {
          ctx.surfaceDetected = true;
          propsRef.current.onSurfaceDetectedChange(true);
        }
      }, 1800);

      const onResize = () => {
        if (!host || !threeRef.current) return;
        const w = host.clientWidth;
        const h = Math.max(1, host.clientHeight);
        threeRef.current.camera.aspect = w / h;
        threeRef.current.camera.updateProjectionMatrix();
        threeRef.current.renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      // WebGL context loss guard
      const handleContextLost = (e: Event) => {
        e.preventDefault();
      };
      renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

      // Animation loop (works seamlessly for both Live Camera AR and WebXR AR)
      const clock = new THREE.Clock();
      renderer.setAnimationLoop((_timestamp, xrFrame?: XRFrame) => {
        const ctx = threeRef.current;
        if (!ctx) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const now = performance.now();

        // 1. WebXR real hit-test & plane detection path
        if (xrFrame && ctx.xrSession && ctx.xrRefSpace) {
          ctx.floorGrid.visible = false; // Real planes replace fallback grid in WebXR

          if (ctx.xrHitTestSource) {
            const hits = xrFrame.getHitTestResults(ctx.xrHitTestSource);
            if (hits.length > 0) {
              const pose = hits[0].getPose(ctx.xrRefSpace);
              if (pose) {
                ctx.reticle.visible = true;
                ctx.reticleValid = true;
                _mat4.fromArray(pose.transform.matrix);
                _mat4.decompose(_vec3A, _quatA, _scaleA);
                ctx.reticle.position.copy(_vec3A);
                ctx.reticle.quaternion.copy(_quatA);
                ctx.reticlePos.copy(_vec3A);
                if (!ctx.surfaceDetected) {
                  ctx.surfaceDetected = true;
                  propsRef.current.onSurfaceDetectedChange(true);
                }
              }
            } else {
              ctx.reticle.visible = false;
              ctx.reticleValid = false;
            }
          }

          // Optional WebXR detected planes visualization
          const detectedPlanes = (xrFrame as XRFrame & { detectedPlanes?: Set<XRPlane> }).detectedPlanes;
          if (detectedPlanes) {
            // Remove stale planes
            for (const [plane, mesh] of ctx.planeMeshes.entries()) {
              if (!detectedPlanes.has(plane)) {
                ctx.scene.remove(mesh);
                mesh.geometry.dispose();
                ctx.planeMeshes.delete(plane);
              }
            }
            // Add/update current planes
            detectedPlanes.forEach((plane) => {
              const pose = xrFrame.getPose(plane.planeSpace, ctx.xrRefSpace!);
              if (!pose) return;
              let mesh = ctx.planeMeshes.get(plane);
              if (!mesh) {
                const poly = plane.polygon;
                const shape = new THREE.Shape();
                poly.forEach((pt, idx) => {
                  if (idx === 0) shape.moveTo(pt.x, -pt.z);
                  else shape.lineTo(pt.x, -pt.z);
                });
                const geo = new THREE.ShapeGeometry(shape);
                geo.rotateX(-Math.PI / 2);
                const mat = new THREE.MeshBasicMaterial({
                  map: getDetectedPlaneGridTexture(),
                  transparent: true,
                  opacity: 0.35,
                  side: THREE.DoubleSide,
                  depthWrite: false,
                });
                mesh = new THREE.Mesh(geo, mat);
                ctx.scene.add(mesh);
                ctx.planeMeshes.set(plane, mesh);
              }
              mesh.position.set(
                pose.transform.position.x,
                pose.transform.position.y,
                pose.transform.position.z,
              );
              mesh.quaternion.set(
                pose.transform.orientation.x,
                pose.transform.orientation.y,
                pose.transform.orientation.z,
                pose.transform.orientation.w,
              );
            });
          }
        } else {
          // 2. Live Camera + DeviceOrientation / Surface Raycast mode
          const targetPitch = ctx.gyroActive
            ? ctx.sensorPitch
            : ctx.manualPitchOffset;
          const targetYaw = ctx.gyroActive
            ? ctx.sensorYaw + ctx.manualYawOffset
            : ctx.manualYawOffset;

          _euler.set(
            THREE.MathUtils.damp(ctx.camera.rotation.x, targetPitch, 10, dt),
            THREE.MathUtils.damp(ctx.camera.rotation.y, targetYaw, 10, dt),
            THREE.MathUtils.damp(
              ctx.camera.rotation.z,
              ctx.gyroActive ? ctx.sensorRoll : 0,
              10,
              dt,
            ),
            'YXZ',
          );
          ctx.camera.quaternion.setFromEuler(_euler);
          ctx.camera.updateMatrixWorld();

          // Project center-screen reticle onto calibrated surface plane
          _ndc.set(0, -0.08);
          _raycaster.setFromCamera(_ndc, ctx.camera);
          const hit = _raycaster.ray.intersectPlane(_groundPlane, _hitPoint);
          if (hit && _hitPoint.distanceTo(ctx.camera.position) < 9.5) {
            ctx.reticlePos.copy(_hitPoint);
            ctx.reticle.position.set(_hitPoint.x, 0.003, _hitPoint.z);
            ctx.reticle.quaternion.identity();
            ctx.reticle.visible =
              Boolean(propsRef.current.pendingModelId) ||
              propsRef.current.placedObjects.length === 0;
            ctx.reticleValid = true;
          } else {
            ctx.reticle.visible = false;
            ctx.reticleValid = false;
          }

          // Keep floor scan grid visible while scanning or placing
          ctx.floorGrid.visible =
            Boolean(propsRef.current.pendingModelId) ||
            !ctx.surfaceDetected ||
            propsRef.current.placedObjects.length === 0;
        }

        // Gentle reticle breathing pulse when placing
        if (ctx.reticle.visible) {
          const pulse = 1 + Math.sin(now * 0.004) * 0.06;
          ctx.reticle.scale.setScalar(pulse);
        }

        // Smooth spawn landing scale interpolation on placed objects
        ctx.objectGroups.forEach((entry, uid) => {
          const data = propsRef.current.placedObjects.find((o) => o.uid === uid);
          if (!data) return;
          const age = Math.min(1, (now - entry.spawnTime) / 220);
          const easeOut = 1 - Math.pow(1 - age, 3);
          const targetScale = data.scale * (0.25 + 0.75 * easeOut);
          entry.group.scale.setScalar(targetScale);
        });

        // Update selection floor ring & 3D dimension box around selected object
        const selUid = propsRef.current.selectedUid;
        const selEntry = selUid ? ctx.objectGroups.get(selUid) : undefined;
        if (selEntry) {
          const box = new THREE.Box3().setFromObject(selEntry.group);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const footprintRadius = Math.max(size.x, size.z) * 0.56 + 0.08;
          ctx.selectionRing.visible = true;
          ctx.selectionRing.position.set(
            selEntry.group.position.x,
            selEntry.group.position.y + 0.004,
            selEntry.group.position.z,
          );
          ctx.selectionRing.scale.setScalar(footprintRadius / 0.4);

          if (propsRef.current.showDimensions) {
            ctx.dimensionBox.box.copy(box);
            ctx.dimensionBox.visible = true;
          } else {
            ctx.dimensionBox.visible = false;
          }
        } else {
          ctx.selectionRing.visible = false;
          ctx.dimensionBox.visible = false;
        }

        renderer.render(scene, camera);
      });

      return () => {
        window.clearTimeout(scanTimer);
        window.removeEventListener('resize', onResize);
        renderer.domElement.removeEventListener(
          'webglcontextlost',
          handleContextLost,
        );
        renderer.setAnimationLoop(null);
        renderer.dispose();
        if (renderer.domElement.parentNode === host) {
          host.removeChild(renderer.domElement);
        }
        threeRef.current = null;
      };
    }, []);

    // Synchronize React placedObjects state -> Three.js Scene Graph
    useEffect(() => {
      const ctx = threeRef.current;
      if (!ctx) return;

      const activeIds = new Set(placedObjects.map((o) => o.uid));

      // Remove deleted objects
      ctx.objectGroups.forEach((entry, uid) => {
        if (!activeIds.has(uid)) {
          ctx.scene.remove(entry.group);
          ctx.objectGroups.delete(uid);
        }
      });

      // Add or update existing objects
      for (const obj of placedObjects) {
        const existing = ctx.objectGroups.get(obj.uid);
        if (!existing || existing.materialId !== obj.materialId || existing.modelId !== obj.modelId) {
          if (existing) {
            ctx.scene.remove(existing.group);
          }
          const newGroup = buildModelGroup(obj.modelId, obj.materialId);
          newGroup.userData.uid = obj.uid;
          newGroup.position.set(obj.position[0], obj.position[1], obj.position[2]);
          newGroup.rotation.y = obj.rotationY;
          newGroup.scale.setScalar(obj.scale);
          ctx.scene.add(newGroup);
          ctx.objectGroups.set(obj.uid, {
            group: newGroup,
            modelId: obj.modelId,
            materialId: obj.materialId,
            spawnTime: existing ? existing.spawnTime : performance.now(),
          });
        } else {
          existing.group.position.set(
            obj.position[0],
            obj.position[1],
            obj.position[2],
          );
          existing.group.rotation.y = obj.rotationY;
          existing.group.scale.setScalar(obj.scale);
        }
      }
    }, [placedObjects]);

    // Touch & pointer gestures (tap surface to place, tap object to select, drag to move, 2-finger pinch/twist)
    const gestureRef = useRef<{
      mode: 'none' | 'drag-object' | 'pan-camera' | 'pinch';
      startX: number;
      startY: number;
      moved: boolean;
      dragUid: string | null;
      dragOffset: THREE.Vector3;
      pinchStartDist: number;
      pinchStartAngle: number;
      pinchStartScale: number;
      pinchStartRot: number;
      hasCommittedDrag: boolean;
    }>({
      mode: 'none',
      startX: 0,
      startY: 0,
      moved: false,
      dragUid: null,
      dragOffset: new THREE.Vector3(),
      pinchStartDist: 0,
      pinchStartAngle: 0,
      pinchStartScale: 1,
      pinchStartRot: 0,
      hasCommittedDrag: false,
    });

    const getNDC = (clientX: number, clientY: number) => {
      const host = canvasHostRef.current;
      if (!host) return _ndc.set(0, 0);
      const rect = host.getBoundingClientRect();
      _ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      return _ndc;
    };

    const raycastPlacedObject = (clientX: number, clientY: number): string | null => {
      const ctx = threeRef.current;
      if (!ctx) return null;
      getNDC(clientX, clientY);
      _raycaster.setFromCamera(_ndc, ctx.camera);

      const groups: THREE.Object3D[] = [];
      ctx.objectGroups.forEach((entry) => groups.push(entry.group));
      if (groups.length === 0) return null;

      const hits = _raycaster.intersectObjects(groups, true);
      if (hits.length === 0) return null;

      let curr: THREE.Object3D | null = hits[0].object;
      while (curr) {
        if (curr.userData.uid) return curr.userData.uid as string;
        curr = curr.parent;
      }
      return null;
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      ensureMotionPermission();
      const ctx = threeRef.current;
      if (!ctx) return;

      const hitUid = raycastPlacedObject(e.clientX, e.clientY);
      const g = gestureRef.current;
      g.startX = e.clientX;
      g.startY = e.clientY;
      g.moved = false;
      g.hasCommittedDrag = false;

      if (hitUid && (hitUid === propsRef.current.selectedUid || !propsRef.current.pendingModelId)) {
        // Select & prepare drag-to-move on ground plane
        if (hitUid !== propsRef.current.selectedUid) {
          propsRef.current.onSelectObject(hitUid);
        }
        const entry = ctx.objectGroups.get(hitUid);
        if (entry) {
          getNDC(e.clientX, e.clientY);
          _raycaster.setFromCamera(_ndc, ctx.camera);
          const planeY = entry.group.position.y;
          const targetPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -planeY);
          if (_raycaster.ray.intersectPlane(targetPlane, _hitPoint)) {
            g.dragOffset.copy(entry.group.position).sub(_hitPoint);
          } else {
            g.dragOffset.set(0, 0, 0);
          }
          g.mode = 'drag-object';
          g.dragUid = hitUid;
        }
      } else {
        g.mode = 'pan-camera';
        g.dragUid = null;
      }
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const ctx = threeRef.current;
      const g = gestureRef.current;
      if (!ctx || g.mode === 'none' || g.mode === 'pinch') return;

      const dx = e.clientX - g.startX;
      const dy = e.clientY - g.startY;
      if (Math.hypot(dx, dy) > 6) {
        g.moved = true;
      }

      if (g.mode === 'drag-object' && g.dragUid && g.moved) {
        const objData = propsRef.current.placedObjects.find(
          (o) => o.uid === g.dragUid,
        );
        if (!objData) return;
        getNDC(e.clientX, e.clientY);
        _raycaster.setFromCamera(_ndc, ctx.camera);
        const targetPlane = new THREE.Plane(
          new THREE.Vector3(0, 1, 0),
          -objData.position[1],
        );
        if (_raycaster.ray.intersectPlane(targetPlane, _hitPoint)) {
          _hitPoint.add(g.dragOffset);
          // Clamp distance to keep within visible AR range
          const dist = Math.hypot(_hitPoint.x, _hitPoint.z);
          if (dist < 10) {
            propsRef.current.onUpdateObject(
              g.dragUid,
              {
                position: [_hitPoint.x, objData.position[1], _hitPoint.z],
              },
              false,
            );
            g.hasCommittedDrag = true;
          }
        }
      } else if (g.mode === 'pan-camera' && g.moved && !ctx.xrSession) {
        // Gentle manual look-around offset (helps on desktop webcams without gyroscope)
        const sensitivity = 0.0032;
        ctx.manualYawOffset += (e.movementX || 0) * sensitivity;
        ctx.manualPitchOffset = THREE.MathUtils.clamp(
          ctx.manualPitchOffset + (e.movementY || 0) * sensitivity,
          -1.2,
          0.4,
        );
      }
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      const ctx = threeRef.current;
      const g = gestureRef.current;
      if (!ctx) return;

      if (g.mode === 'drag-object' && g.dragUid && g.hasCommittedDrag) {
        const objData = propsRef.current.placedObjects.find(
          (o) => o.uid === g.dragUid,
        );
        if (objData) {
          propsRef.current.onUpdateObject(
            g.dragUid,
            { position: objData.position },
            true,
          );
        }
      }

      // Clean tap (no drag)
      if (!g.moved && g.mode !== 'pinch') {
        const hitUid = raycastPlacedObject(e.clientX, e.clientY);
        if (hitUid) {
          propsRef.current.onSelectObject(hitUid);
        } else if (propsRef.current.pendingModelId) {
          // Place pending 3D model at tapped surface point (or reticle)
          const modelId = propsRef.current.pendingModelId;
          const item = getCatalogItem(modelId);
          const matId = propsRef.current.pendingMaterialId ?? item.defaultMaterialId;

          let placedPos: [number, number, number] | null = null;
          if (ctx.xrSession && ctx.reticleValid) {
            placedPos = [ctx.reticlePos.x, ctx.reticlePos.y, ctx.reticlePos.z];
          } else {
            getNDC(e.clientX, e.clientY);
            _raycaster.setFromCamera(_ndc, ctx.camera);
            if (_raycaster.ray.intersectPlane(_groundPlane, _hitPoint)) {
              if (_hitPoint.distanceTo(ctx.camera.position) < 9.5) {
                placedPos = [_hitPoint.x, 0, _hitPoint.z];
              }
            } else if (ctx.reticleValid) {
              placedPos = [ctx.reticlePos.x, ctx.reticlePos.y, ctx.reticlePos.z];
            }
          }

          if (placedPos) {
            // Face the camera naturally on placement
            const faceAngle = Math.atan2(
              ctx.camera.position.x - placedPos[0],
              ctx.camera.position.z - placedPos[2],
            );
            propsRef.current.onPlaceObject(modelId, matId, placedPos, faceAngle);
          }
        } else {
          propsRef.current.onSelectObject(null);
        }
      }

      g.mode = 'none';
      g.dragUid = null;
      g.moved = false;
      g.hasCommittedDrag = false;
    };

    // Two-finger pinch-to-scale & twist-to-rotate on selected object
    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2 && propsRef.current.selectedUid) {
        const obj = propsRef.current.placedObjects.find(
          (o) => o.uid === propsRef.current.selectedUid,
        );
        if (!obj) return;
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const g = gestureRef.current;
        g.mode = 'pinch';
        g.dragUid = obj.uid;
        g.pinchStartDist = Math.hypot(
          t1.clientX - t0.clientX,
          t1.clientY - t0.clientY,
        );
        g.pinchStartAngle = Math.atan2(
          t1.clientY - t0.clientY,
          t1.clientX - t0.clientX,
        );
        g.pinchStartScale = obj.scale;
        g.pinchStartRot = obj.rotationY;
      }
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
      const g = gestureRef.current;
      if (g.mode === 'pinch' && e.touches.length === 2 && g.dragUid) {
        const t0 = e.touches[0];
        const t1 = e.touches[1];
        const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
        const angle = Math.atan2(t1.clientY - t0.clientY, t1.clientX - t0.clientX);
        const scaleRatio = dist / Math.max(1, g.pinchStartDist);
        const nextScale = THREE.MathUtils.clamp(
          g.pinchStartScale * scaleRatio,
          0.35,
          2.4,
        );
        const deltaAngle = angle - g.pinchStartAngle;
        const nextRot = g.pinchStartRot - deltaAngle;
        propsRef.current.onUpdateObject(
          g.dragUid,
          { scale: nextScale, rotationY: nextRot },
          false,
        );
      }
    };

    const handleTouchEnd = () => {
      const g = gestureRef.current;
      if (g.mode === 'pinch' && g.dragUid) {
        const obj = propsRef.current.placedObjects.find(
          (o) => o.uid === g.dragUid,
        );
        if (obj) {
          propsRef.current.onUpdateObject(
            g.dragUid,
            { scale: obj.scale, rotationY: obj.rotationY },
            true,
          );
        }
        g.mode = 'none';
        g.dragUid = null;
      }
    };

    // Expose imperative AR controls (Screenshot, WebXR, Place at Reticle, Recenter)
    useImperativeHandle(
      ref,
      () => ({
        captureScreenshot: async () => {
          const ctx = threeRef.current;
          const video = videoRef.current;
          if (!ctx) return null;

          const width = ctx.renderer.domElement.width;
          const height = ctx.renderer.domElement.height;

          // Ensure latest WebGL frame is drawn right before capture
          ctx.renderer.render(ctx.scene, ctx.camera);

          const out = document.createElement('canvas');
          out.width = width;
          out.height = height;
          const c2d = out.getContext('2d');
          if (!c2d) return null;

          if (video && video.readyState >= 2 && video.videoWidth > 0) {
            // Compute CSS object-cover crop so screenshot matches camera framing
            const vw = video.videoWidth;
            const vh = video.videoHeight;
            const canvasAspect = width / height;
            const videoAspect = vw / vh;

            let sx = 0;
            let sy = 0;
            let sw = vw;
            let sh = vh;
            if (videoAspect > canvasAspect) {
              sw = vh * canvasAspect;
              sx = (vw - sw) / 2;
            } else {
              sh = vw / canvasAspect;
              sy = (vh - sh) / 2;
            }
            c2d.drawImage(video, sx, sy, sw, sh, 0, 0, width, height);
          } else {
            c2d.fillStyle = '#09090b';
            c2d.fillRect(0, 0, width, height);
          }

          c2d.drawImage(ctx.renderer.domElement, 0, 0, width, height);
          return out.toDataURL('image/png');
        },

        enterWebXR: async () => {
          const ctx = threeRef.current;
          if (!ctx || !navigator.xr) return false;
          try {
            const sessionInit: XRSessionInit = {
              requiredFeatures: ['hit-test'],
              optionalFeatures: ['plane-detection', 'dom-overlay', 'local-floor'],
            };
            if (overlayRootRef.current) {
              (sessionInit as XRSessionInit & { domOverlay?: { root: Element } }).domOverlay = {
                root: overlayRootRef.current,
              };
            }
            const session = await navigator.xr.requestSession(
              'immersive-ar',
              sessionInit,
            );
            ctx.xrSession = session;
            await ctx.renderer.xr.setSession(session);
            ctx.xrRefSpace = ctx.renderer.xr.getReferenceSpace();
            const viewerSpace = await session.requestReferenceSpace('viewer');
            ctx.xrHitTestSource =
              (await session.requestHitTestSource?.({ space: viewerSpace })) ??
              null;

            setXrActive(true);
            propsRef.current.onTrackingModeChange('webxr-ar');
            propsRef.current.onSurfaceDetectedChange(false);

            session.addEventListener('end', () => {
              ctx.xrSession = null;
              ctx.xrHitTestSource = null;
              ctx.xrRefSpace = null;
              ctx.planeMeshes.forEach((m) => {
                ctx.scene.remove(m);
                m.geometry.dispose();
              });
              ctx.planeMeshes.clear();
              setXrActive(false);
              propsRef.current.onTrackingModeChange(
                ctx.gyroActive ? 'camera-sensors' : 'camera-surface',
              );
            });
            return true;
          } catch {
            return false;
          }
        },

        exitWebXR: async () => {
          const ctx = threeRef.current;
          if (ctx?.xrSession) {
            await ctx.xrSession.end();
          }
        },

        placePendingAtReticle: () => {
          const ctx = threeRef.current;
          const modelId = propsRef.current.pendingModelId;
          if (!ctx || !modelId) return;
          const item = getCatalogItem(modelId);
          const matId =
            propsRef.current.pendingMaterialId ?? item.defaultMaterialId;
          const pos: [number, number, number] = ctx.reticleValid
            ? [ctx.reticlePos.x, ctx.reticlePos.y, ctx.reticlePos.z]
            : [0, 0, -2.0];
          const faceAngle = Math.atan2(
            ctx.camera.position.x - pos[0],
            ctx.camera.position.z - pos[2],
          );
          propsRef.current.onPlaceObject(modelId, matId, pos, faceAngle);
        },

        recenterView: () => {
          const ctx = threeRef.current;
          if (!ctx) return;
          ctx.manualYawOffset = 0;
          ctx.manualPitchOffset = -0.46;
        },
      }),
      [overlayRootRef],
    );

    const toggleFacing = () => {
      const next = cameraFacing === 'environment' ? 'user' : 'environment';
      setCameraFacing(next);
      startCamera(next);
    };

    return (
      <div className="absolute inset-0 bg-black overflow-hidden">
        {/* Live Device Camera Stream */}
        <video
          ref={videoRef}
          playsInline
          autoPlay
          muted
          className={`absolute inset-0 w-full h-full object-cover ${
            cameraFacing === 'user' ? '-scale-x-100' : ''
          }`}
        />

        {/* Isolated Three.js AR WebGL Layer */}
        <div
          ref={canvasHostRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="absolute inset-0 z-10 cursor-crosshair"
        />

        {/* Camera Flip Button (discreet utility corner when live camera is active) */}
        {localCamStatus === 'active' && !xrActive && (
          <button
            type="button"
            onClick={toggleFacing}
            title="Switch Camera"
            aria-label="Switch Camera"
            className="absolute top-18 right-4 z-20 w-11 h-11 rounded-full bg-neutral-950/75 border border-white/15 flex items-center justify-center text-white/90 hover:bg-neutral-900 active:scale-95 transition-transform"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}

        {/* Real Camera Permission Gate (only visible when camera is blocked or unavailable) */}
        {(localCamStatus === 'permission-needed' ||
          localCamStatus === 'denied' ||
          localCamStatus === 'unavailable') && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-6 bg-neutral-950/85">
            <div className="w-full max-w-sm rounded-2xl bg-neutral-900 border border-white/12 p-6 text-center shadow-2xl">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto mb-4">
                {localCamStatus === 'denied' || localCamStatus === 'unavailable' ? (
                  <ShieldAlert className="w-6 h-6 text-amber-400" />
                ) : (
                  <Camera className="w-6 h-6 text-emerald-400" />
                )}
              </div>
              <h2 className="font-display text-lg font-semibold text-white mb-2">
                {localCamStatus === 'unavailable'
                  ? 'Camera Not Detected'
                  : 'Camera Access Required'}
              </h2>
              <p className="text-sm text-neutral-300 leading-relaxed mb-5">
                {camErrorMsg ||
                  'PLACEIT AR uses your live camera feed to detect surfaces and place 3D objects into your surroundings.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  ensureMotionPermission();
                  startCamera(cameraFacing);
                }}
                className="w-full h-12 rounded-xl bg-white text-neutral-950 font-medium text-sm hover:bg-neutral-200 active:scale-[0.98] transition-all cursor-pointer"
              >
                Enable Camera
              </button>
            </div>
          </div>
        )}
      </div>
    );
  },
);

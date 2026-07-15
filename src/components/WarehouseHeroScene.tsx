"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { withAppBasePath } from "@/lib/basePath";

type WarehouseHeroSceneProps = {
  label: string;
};

const addBox = (
  parent: THREE.Object3D,
  size: [number, number, number],
  position: [number, number, number],
  material: THREE.Material,
) => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

const createRackLabel = (text: string) => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return null;

  context.fillStyle = "#2563eb";
  context.fillRect(18, 28, 220, 72);
  context.fillStyle = "#ffffff";
  context.font = "700 48px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, 128, 65);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  sprite.scale.set(1.55, 0.78, 1);
  return sprite;
};

const disposeScene = (scene: THREE.Scene) => {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Sprite)) return;

    if (object instanceof THREE.Mesh) object.geometry.dispose();
    const materials = Array.isArray(object.material) ? object.material : [object.material];
    materials.forEach((material) => {
      const materialWithMap = material as THREE.Material & { map?: THREE.Texture | null };
      materialWithMap.map?.dispose();
      material.dispose();
    });
  });
};

export default function WarehouseHeroScene({ label }: WarehouseHeroSceneProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const sceneColor = new THREE.Color("#e8edf2");
    scene.background = sceneColor;
    scene.fog = new THREE.Fog(sceneColor, 16, 31);

    const camera = new THREE.PerspectiveCamera(38, 4 / 3, 0.1, 60);
    camera.position.set(10.8, 7.8, 12.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.dataset.testid = "warehouse-hero-canvas";
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.setAttribute("aria-label", label);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.zIndex = "1";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.cursor = "grab";
    renderer.domElement.style.touchAction = "none";
    host.appendChild(renderer.domElement);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.45, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.minDistance = 10;
    controls.maxDistance = 21;
    controls.minPolarAngle = Math.PI * 0.19;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.autoRotate = !reducedMotion.matches;
    controls.autoRotateSpeed = 0.55;

    const hemisphereLight = new THREE.HemisphereLight("#f8fbff", "#708090", 2.25);
    scene.add(hemisphereLight);

    const keyLight = new THREE.DirectionalLight("#ffffff", 3.2);
    keyLight.position.set(7, 13, 9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -11;
    keyLight.shadow.camera.right = 11;
    keyLight.shadow.camera.top = 11;
    keyLight.shadow.camera.bottom = -11;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#7fb2ff", 1.1);
    fillLight.position.set(-8, 6, -7);
    scene.add(fillLight);

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: "#d9e0e6",
      roughness: 0.88,
      metalness: 0.03,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(25, 19), floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(24, 24, "#8291a3", "#b8c1cc");
    grid.position.y = 0.012;
    const gridMaterial = grid.material as THREE.Material;
    gridMaterial.transparent = true;
    gridMaterial.opacity = 0.34;
    scene.add(grid);

    const metalMaterial = new THREE.MeshStandardMaterial({
      color: "#344256",
      roughness: 0.4,
      metalness: 0.72,
    });
    const beamMaterial = new THREE.MeshStandardMaterial({
      color: "#f59e0b",
      roughness: 0.48,
      metalness: 0.25,
    });
    const shelfMaterial = new THREE.MeshStandardMaterial({
      color: "#8b98a8",
      roughness: 0.62,
      metalness: 0.35,
    });
    const boxMaterials = [
      new THREE.MeshStandardMaterial({ color: "#2563eb", roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: "#0f766e", roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: "#dc6039", roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: "#f0b13a", roughness: 0.72 }),
      new THREE.MeshStandardMaterial({ color: "#64748b", roughness: 0.72 }),
    ];

    const warehouse = new THREE.Group();
    warehouse.rotation.y = -0.08;
    scene.add(warehouse);

    const rackXs = [-4.35, 0, 4.35];
    const shelfHeights = [0.7, 1.72, 2.74];
    rackXs.forEach((rackX, rackIndex) => {
      const rack = new THREE.Group();
      rack.position.x = rackX;
      warehouse.add(rack);

      [-1, 1].forEach((sideX) => {
        [-1, 1].forEach((sideZ) => {
          addBox(rack, [0.13, 3.8, 0.13], [sideX * 1.45, 1.9, sideZ * 1.08], metalMaterial);
        });
      });

      shelfHeights.forEach((height, shelfIndex) => {
        addBox(rack, [3.15, 0.13, 0.16], [0, height, -1.08], beamMaterial);
        addBox(rack, [3.15, 0.13, 0.16], [0, height, 1.08], beamMaterial);
        addBox(rack, [2.85, 0.08, 2.05], [0, height + 0.09, 0], shelfMaterial);

        [-0.9, 0, 0.9].forEach((boxX, boxIndex) => {
          if ((rackIndex + shelfIndex + boxIndex) % 4 === 0) return;
          const material = boxMaterials[(rackIndex * 2 + shelfIndex + boxIndex) % boxMaterials.length];
          const heightOffset = 0.35 + ((rackIndex + boxIndex) % 2) * 0.08;
          addBox(
            rack,
            [0.68, heightOffset * 2, 0.72],
            [boxX, height + 0.12 + heightOffset, shelfIndex % 2 === 0 ? -0.25 : 0.3],
            material,
          );
        });
      });

      const labelSprite = createRackLabel(`R${String.fromCharCode(65 + rackIndex)}`);
      if (labelSprite) {
        labelSprite.position.set(0, 4.25, 0);
        rack.add(labelSprite);
      }
    });

    const palletMaterial = new THREE.MeshStandardMaterial({
      color: "#9a6a3a",
      roughness: 0.86,
    });
    const pallet = new THREE.Group();
    pallet.position.set(-1.8, 0, 4.15);
    warehouse.add(pallet);
    [-0.75, 0, 0.75].forEach((x) => addBox(pallet, [0.62, 0.13, 2.1], [x, 0.14, 0], palletMaterial));
    [-0.72, 0.72].forEach((z) => addBox(pallet, [2.3, 0.12, 0.16], [0, 0.04, z], palletMaterial));
    addBox(pallet, [0.95, 0.9, 0.9], [-0.58, 0.72, -0.35], boxMaterials[0]);
    addBox(pallet, [0.95, 1.18, 0.9], [0.5, 0.86, -0.35], boxMaterials[2]);
    addBox(pallet, [0.95, 0.75, 0.9], [0.1, 0.64, 0.58], boxMaterials[1]);

    const scannerMaterial = new THREE.MeshBasicMaterial({
      color: "#2563eb",
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const scannerRing = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.62, 48), scannerMaterial);
    scannerRing.rotation.x = -Math.PI / 2;
    scannerRing.position.set(-4.35, 0.04, 0.2);
    scene.add(scannerRing);

    const scannerBeamMaterial = new THREE.MeshBasicMaterial({
      color: "#60a5fa",
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });
    const scannerBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.32, 3.7, 24), scannerBeamMaterial);
    scannerBeam.position.set(-4.35, 1.9, 0.2);
    scene.add(scannerBeam);

    let resumeRotationTimer: number | undefined;
    const pauseRotation = () => {
      if (resumeRotationTimer) window.clearTimeout(resumeRotationTimer);
      controls.autoRotate = false;
      renderer.domElement.style.cursor = "grabbing";
    };
    const resumeRotation = () => {
      renderer.domElement.style.cursor = "grab";
      if (reducedMotion.matches) return;
      resumeRotationTimer = window.setTimeout(() => {
        controls.autoRotate = true;
      }, 2600);
    };
    controls.addEventListener("start", pauseRotation);
    controls.addEventListener("end", resumeRotation);

    const handleMotionPreference = () => {
      controls.autoRotate = !reducedMotion.matches;
    };
    reducedMotion.addEventListener("change", handleMotionPreference);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(host);

    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      if (!isVisible || document.hidden) return;
      const elapsed = clock.getElapsedTime();
      const markerScale = 1 + Math.sin(elapsed * 2.4) * 0.12;
      scannerRing.scale.setScalar(markerScale);
      scannerRing.rotation.z = elapsed * 0.24;
      scannerMaterial.opacity = 0.7 + Math.sin(elapsed * 2.4) * 0.18;
      scannerBeamMaterial.opacity = 0.12 + (Math.sin(elapsed * 2.4) + 1) * 0.045;
      controls.update();
      renderer.render(scene, camera);
    });

    renderer.render(scene, camera);

    return () => {
      if (resumeRotationTimer) window.clearTimeout(resumeRotationTimer);
      renderer.setAnimationLoop(null);
      controls.removeEventListener("start", pauseRotation);
      controls.removeEventListener("end", resumeRotation);
      controls.dispose();
      reducedMotion.removeEventListener("change", handleMotionPreference);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [label]);

  return (
    <div
      ref={hostRef}
      className="relative aspect-[4/3] min-h-[280px] w-full overflow-hidden bg-slate-100 dark:bg-slate-900"
    >
      <Image
        src={withAppBasePath("/icons/yowspare_3d_hero.png")}
        alt={label}
        fill
        priority
        className="object-cover"
      />
    </div>
  );
}

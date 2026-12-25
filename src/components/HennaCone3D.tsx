import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive 3D procedural model of a Bright Henna Handmade Organic Cone.
 * Supports smooth drag-to-rotate (mouse + touch), hover sheen, gold foil bands,
 * henna tip pearl drop, floating lotus/leaf dust, and subtle auto-showcase spin.
 */
export const HennaCone3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let width = container.clientWidth || 420;
    let height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 0.35, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Build custom high-res canvas texture for wrapped henna cone sleeve
    const texCanvas = document.createElement('canvas');
    texCanvas.width = 512;
    texCanvas.height = 512;
    const ctx = texCanvas.getContext('2d');
    if (ctx) {
      // Rich matte deep-espresso / royal kraft gradient
      const bg = ctx.createLinearGradient(0, 0, 512, 512);
      bg.addColorStop(0, '#1d1410');
      bg.addColorStop(0.5, '#2b1c15');
      bg.addColorStop(1, '#140e0b');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 512, 512);

      // Gold metallic foil diagonal seam bands
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 5;
      for (let y = 40; y < 512; y += 84) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y - 48);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(244,220,160,0.35)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(0, y + 10);
        ctx.lineTo(512, y - 38);
        ctx.stroke();
        ctx.strokeStyle = '#d4af37';
        ctx.lineWidth = 5;
      }

      // Delicate dotted lotus pattern band
      ctx.fillStyle = '#f4dca0';
      for (let x = 24; x < 512; x += 32) {
        ctx.beginPath();
        ctx.arc(x, 220, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, 290, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle embossed BH monogram band
      ctx.fillStyle = '#f4dca0';
      ctx.font = 'bold 42px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('BH', 256, 266);
      ctx.font = '15px sans-serif';
      ctx.fillStyle = '#d4af37';
      ctx.fillText('ORGANIC • HANDMADE', 256, 330);
    }
    const sleeveTexture = new THREE.CanvasTexture(texCanvas);
    sleeveTexture.wrapS = THREE.RepeatWrapping;
    sleeveTexture.wrapT = THREE.ClampToEdgeWrapping;
    sleeveTexture.anisotropy = 4;

    // Studio lighting
    scene.add(new THREE.AmbientLight(0xfff4df, 0.8));

    const key = new THREE.DirectionalLight(0xffe19c, 2.8);
    key.position.set(5, 6, 6);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0xb8523a, 1.4);
    fill.position.set(-5, -2, 3);
    scene.add(fill);

    const rim = new THREE.PointLight(0xf6da8d, 3.5, 18);
    rim.position.set(-3, 4, -3);
    scene.add(rim);

    // Master showcase group
    const showcase = new THREE.Group();
    scene.add(showcase);

    // Main Henna Cone Assembly
    const coneGroup = new THREE.Group();
    coneGroup.rotation.z = -0.32;
    coneGroup.rotation.x = 0.14;
    showcase.add(coneGroup);

    // Cone body (inverted so tip points down-right gracefully)
    const bodyGeo = new THREE.ConeGeometry(0.88, 3.65, 64, 1, true);
    const bodyMat = new THREE.MeshStandardMaterial({
      map: sleeveTexture,
      metalness: 0.42,
      roughness: 0.34,
      side: THREE.DoubleSide,
    });
    const coneBody = new THREE.Mesh(bodyGeo, bodyMat);
    coneBody.rotation.z = Math.PI;
    coneGroup.add(coneBody);

    // Gold foil cuff rings wrapping the cone
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdcb84e,
      metalness: 0.94,
      roughness: 0.2,
      emissive: 0x3b2a08,
      emissiveIntensity: 0.25,
    });

    const ringSpecs = [
      { y: 1.55, r: 0.78, t: 0.032 },
      { y: 1.32, r: 0.73, t: 0.018 },
      { y: -0.95, r: 0.24, t: 0.022 },
      { y: -1.36, r: 0.135, t: 0.018 },
    ];
    ringSpecs.forEach((spec) => {
      const rMesh = new THREE.Mesh(new THREE.TorusGeometry(spec.r, spec.t, 16, 64), goldMat);
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.y = spec.y;
      coneGroup.add(rMesh);
    });

    // Folded kraft/gold top closure flaps
    const capGeo = new THREE.CylinderGeometry(0.86, 0.88, 0.28, 32);
    const capMesh = new THREE.Mesh(capGeo, new THREE.MeshStandardMaterial({ color: 0x261a14, roughness: 0.5, metalness: 0.3 }));
    capMesh.position.y = 1.72;
    coneGroup.add(capMesh);

    const foldGeo = new THREE.BoxGeometry(1.52, 0.18, 0.24);
    const foldMesh = new THREE.Mesh(foldGeo, goldMat);
    foldMesh.position.y = 1.92;
    foldMesh.rotation.y = 0.2;
    coneGroup.add(foldMesh);

    // Metallic precision pin nozzle
    const nozzleGeo = new THREE.ConeGeometry(0.095, 0.42, 32);
    const nozzle = new THREE.Mesh(nozzleGeo, goldMat);
    nozzle.rotation.z = Math.PI;
    nozzle.position.y = -1.92;
    coneGroup.add(nozzle);

    // Rich glossy organic henna drop at tip
    const dropGeo = new THREE.SphereGeometry(0.068, 24, 24);
    const dropMat = new THREE.MeshStandardMaterial({
      color: 0x3b2611,
      emissive: 0x241307,
      metalness: 0.15,
      roughness: 0.12,
    });
    const drop = new THREE.Mesh(dropGeo, dropMat);
    drop.scale.set(0.9, 1.35, 0.9);
    drop.position.y = -2.18;
    coneGroup.add(drop);

    // Second miniature floating companion cone behind
    const miniCone = coneGroup.clone();
    miniCone.scale.setScalar(0.56);
    miniCone.position.set(-1.7, -0.55, -1.2);
    miniCone.rotation.set(-0.2, 0.4, 0.52);
    showcase.add(miniCone);

    // Sculptural halo rings framing the product
    const halo1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.015, 16, 128), goldMat);
    halo1.rotation.x = Math.PI * 0.38;
    halo1.rotation.y = 0.3;
    showcase.add(halo1);

    const halo2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.008, 12, 128),
      new THREE.MeshStandardMaterial({ color: 0xf4dca0, transparent: true, opacity: 0.45, metalness: 0.9, roughness: 0.25 })
    );
    halo2.rotation.x = Math.PI * 0.58;
    halo2.rotation.y = -0.35;
    showcase.add(halo2);

    // Orbiting fresh botanical leaf pearls & gold sparkles
    const orbiterCount = 65;
    const pPos = new Float32Array(orbiterCount * 3);
    for (let i = 0; i < orbiterCount; i++) {
      const a = (i / orbiterCount) * Math.PI * 2;
      const rad = 1.9 + Math.random() * 1.45;
      pPos[i * 3] = Math.cos(a) * rad;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 4.2;
      pPos[i * 3 + 2] = Math.sin(a) * rad;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xf6df9b,
      size: 0.075,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const sparkles = new THREE.Points(pGeo, pMat);
    showcase.add(sparkles);

    // Interactive drag controls
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let userRotY = 0;
    let userRotX = 0;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      setDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      userRotY += dx * 0.01;
      userRotX = Math.max(-0.85, Math.min(0.85, userRotX + dy * 0.008));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onUp = () => {
      isDragging = false;
      setDragging(false);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      width = container.clientWidth || 420;
      height = container.clientHeight || 420;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const t = clock.getElapsedTime();

      if (!isDragging) {
        userRotY += 0.0055;
      }

      showcase.rotation.y = userRotY;
      showcase.rotation.x += (userRotX - showcase.rotation.x) * 0.08;
      coneGroup.position.y = Math.sin(t * 1.4) * 0.14;
      miniCone.position.y = -0.5 + Math.cos(t * 1.1) * 0.18;
      halo1.rotation.z = t * 0.25;
      halo2.rotation.z = -t * 0.18;
      sparkles.rotation.y = -t * 0.15;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      sleeveTexture.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative h-[360px] w-full sm:h-[430px] lg:h-[480px]">
      <div
        ref={containerRef}
        className={`h-full w-full touch-none select-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        title="Drag to rotate the 3D organic henna cone"
      />
      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold/30 bg-obsidian/75 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
        Drag to Rotate 3D Cone
      </div>
    </div>
  );
};

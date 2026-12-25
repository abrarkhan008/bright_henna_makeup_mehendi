import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface HeroMandalaSceneProps {
  className?: string;
}

/**
 * Full-bleed interactive 3D WebGL hero background:
 * - Concentric sculpted golden mandala torus & lotus rings
 * - Shimmering henna-gold dust field
 * - Subtle parallax & gyroscope-style tilt reacting smoothly to mouse & scroll
 */
export const HeroMandalaScene: React.FC<HeroMandalaSceneProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 10.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting — warm royal gold studio rig
    const ambient = new THREE.AmbientLight(0xfff1d6, 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xf6da8d, 2.6);
    keyLight.position.set(6, 5, 7);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xb8523a, 4.5, 30);
    rimLight.position.set(-6, -4, 4);
    scene.add(rimLight);

    const crownLight = new THREE.PointLight(0xffdf80, 3.2, 24);
    crownLight.position.set(0, 4, 6);
    scene.add(crownLight);

    // Root mandala group
    const rootGroup = new THREE.Group();
    rootGroup.position.set(width > 960 ? 2.6 : 1.35, 0, -0.4);
    scene.add(rootGroup);

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd9b348,
      metalness: 0.92,
      roughness: 0.24,
      emissive: 0x3b2a08,
      emissiveIntensity: 0.35,
    });

    const champagneWire = new THREE.MeshStandardMaterial({
      color: 0xf6e2a8,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 0.52,
    });

    const hennaAccent = new THREE.MeshStandardMaterial({
      color: 0x993824,
      metalness: 0.55,
      roughness: 0.38,
      emissive: 0x3d1109,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.72,
    });

    // Layer 1: Outer sculpted celestial ring
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.028, 16, 128), goldMaterial);
    rootGroup.add(outerRing);

    const outerBeads = new THREE.Group();
    const beadGeo = new THREE.OctahedronGeometry(0.085, 0);
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2;
      const bead = new THREE.Mesh(beadGeo, i % 3 === 0 ? hennaAccent : goldMaterial);
      bead.position.set(Math.cos(angle) * 3.85, Math.sin(angle) * 3.85, 0);
      bead.rotation.z = angle;
      outerBeads.add(bead);
    }
    rootGroup.add(outerBeads);

    // Layer 2: Lotus Petal Crown (12 sculptural petals)
    const lotusGroup = new THREE.Group();
    const petalGeo = new THREE.TorusGeometry(0.85, 0.024, 12, 40, Math.PI * 1.15);
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const holder = new THREE.Group();
      holder.rotation.z = angle;

      const petal = new THREE.Mesh(petalGeo, i % 2 === 0 ? goldMaterial : champagneWire);
      petal.position.set(0, 2.25, 0.08);
      petal.rotation.z = -Math.PI * 0.58;
      petal.scale.set(0.65, 1.35, 1);
      holder.add(petal);

      const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 12), hennaAccent);
      jewel.position.set(0, 3.05, 0.14);
      holder.add(jewel);

      lotusGroup.add(holder);
    }
    rootGroup.add(lotusGroup);

    // Layer 3: Tilted inner geometric knot ring
    const knotRing = new THREE.Mesh(new THREE.TorusKnotGeometry(1.55, 0.022, 160, 12, 3, 5), champagneWire);
    knotRing.position.z = -0.3;
    rootGroup.add(knotRing);

    // Layer 4: Core delicate inner halo
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.018, 16, 96), goldMaterial);
    rootGroup.add(innerRing);

    const microRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.01, 10, 96), champagneWire);
    microRing.rotation.x = Math.PI * 0.25;
    microRing.rotation.y = Math.PI * 0.15;
    rootGroup.add(microRing);

    const orbitalRing = new THREE.Mesh(new THREE.TorusGeometry(4.4, 0.008, 10, 128), champagneWire);
    orbitalRing.rotation.x = Math.PI * 0.36;
    orbitalRing.rotation.y = -Math.PI * 0.18;
    rootGroup.add(orbitalRing);

    // Gold henna dust particle field
    const particleCount = 420;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const goldColor = new THREE.Color(0xf4dca0);
    const warmGold = new THREE.Color(0xd4af37);
    const hennaSpark = new THREE.Color(0xb8523a);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.5 + Math.random() * 11;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i3] = Math.cos(theta) * Math.cos(phi) * radius;
      positions[i3 + 1] = Math.sin(phi) * radius * 0.72;
      positions[i3 + 2] = (Math.random() - 0.5) * 9 - 1.5;

      const pick = Math.random();
      const c = pick > 0.85 ? hennaSpark : pick > 0.45 ? goldColor : warmGold;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Mouse & scroll tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };
    let scrollProgress = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollProgress = Math.min(window.scrollY / (window.innerHeight * 1.2), 1);
    };

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      rootGroup.position.x = width > 960 ? 2.6 : 1.35;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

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
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      // Graceful royal rotation
      rootGroup.rotation.y = currentMouse.x * 0.35 + elapsed * 0.06;
      rootGroup.rotation.x = currentMouse.y * 0.22 + Math.sin(elapsed * 0.35) * 0.08 + scrollProgress * 0.45;
      rootGroup.position.y = Math.sin(elapsed * 0.5) * 0.16 - scrollProgress * 1.3;

      lotusGroup.rotation.z = elapsed * 0.08;
      outerBeads.rotation.z = -elapsed * 0.05;
      knotRing.rotation.z = -elapsed * 0.12;
      knotRing.rotation.x = Math.sin(elapsed * 0.4) * 0.25;
      microRing.rotation.z = elapsed * 0.1;
      orbitalRing.rotation.z = -elapsed * 0.06;

      particles.rotation.y = elapsed * 0.018 + currentMouse.x * 0.08;
      particles.rotation.x = currentMouse.y * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      outerRing.geometry.dispose();
      beadGeo.dispose();
      petalGeo.dispose();
      knotRing.geometry.dispose();
      innerRing.geometry.dispose();
      microRing.geometry.dispose();
      orbitalRing.geometry.dispose();
      goldMaterial.dispose();
      champagneWire.dispose();
      hennaAccent.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    />
  );
};

import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowRight, Globe2, MapPin, Navigation } from 'lucide-react';
import { DESTINATIONS, buildWhatsAppUrl } from '../data/joyData';
import { MagneticButton } from './MotionPrimitives';

const GLOBE_LOCATIONS = [
  {
    id: 'cumbum-hq',
    name: 'Cumbum (HQ)',
    region: 'Theni District, Tamil Nadu',
    tag: 'Primary Departure Base',
    lat: 9.7366,
    lng: 77.2831,
    description: 'Origin of every Joy Holidays journey—nestled in the Western Ghats foothills.',
    isHQ: true,
  },
  ...DESTINATIONS,
];

function latLngToVector3(lat, lng, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export function TravelGlobeSection({ onPlanLocation }) {
  const mountRef = useRef(null);
  const sectionRef = useRef(null);
  const [selectedLoc, setSelectedLoc] = useState(GLOBE_LOCATIONS[0]);
  const [hoveredLoc, setHoveredLoc] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const selectedRef = useRef(selectedLoc);
  selectedRef.current = selectedLoc;

  useEffect(() => {
    const check = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const lowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2;
      setIsMobile(window.innerWidth < 768 || reduced || Boolean(lowEnd));
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container || isMobile) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.replaceChildren(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const keyLight = new THREE.DirectionalLight(0xffc629, 1.45);
    keyLight.position.set(5, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xeaf4ff, 0.9);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const RADIUS = 1.65;

    const sphereGeo = new THREE.SphereGeometry(RADIUS, 44, 44);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x092a4c,
      roughness: 0.65,
      metalness: 0.25,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    const wireGeo = new THREE.SphereGeometry(RADIUS + 0.008, 28, 20);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xeaf4ff,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    const atmosGeo = new THREE.SphereGeometry(RADIUS * 1.09, 36, 36);
    const atmosMat = new THREE.MeshBasicMaterial({
      color: 0xffc629,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(atmosGeo, atmosMat));

    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 4.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xeaf4ff,
      size: 0.032,
      transparent: true,
      opacity: 0.55,
    });
    scene.add(new THREE.Points(particleGeo, particleMat));

    const hqPos = latLngToVector3(GLOBE_LOCATIONS[0].lat, GLOBE_LOCATIONS[0].lng, RADIUS + 0.03);
    const markerMeshes = [];

    GLOBE_LOCATIONS.forEach((loc) => {
      const pos = latLngToVector3(loc.lat, loc.lng, RADIUS + 0.035);
      const markerGeo = new THREE.SphereGeometry(loc.isHQ ? 0.055 : 0.036, 16, 16);
      const markerMat = new THREE.MeshBasicMaterial({
        color: loc.isHQ ? 0x10b981 : 0xffc629,
      });
      const marker = new THREE.Mesh(markerGeo, markerMat);
      marker.position.copy(pos);
      marker.userData = { loc };
      globeGroup.add(marker);
      markerMeshes.push(marker);

      if (!loc.isHQ) {
        const mid = hqPos
          .clone()
          .add(pos)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(RADIUS + 0.24);
        const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, pos);
        const arcGeo = new THREE.TubeGeometry(curve, 22, 0.004, 6, false);
        const arcMat = new THREE.MeshBasicMaterial({
          color: 0xffc629,
          transparent: true,
          opacity: 0.55,
        });
        globeGroup.add(new THREE.Mesh(arcGeo, arcMat));
      }
    });

    let targetRotY = -((77 + 90) * (Math.PI / 180));
    let targetRotX = 10 * (Math.PI / 180);
    globeGroup.rotation.y = targetRotY;
    globeGroup.rotation.x = targetRotX;

    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDragging) {
        const dx = e.clientX - prevMouse.x;
        const dy = e.clientY - prevMouse.y;
        targetRotY += dx * 0.006;
        targetRotX = Math.max(-0.9, Math.min(0.9, targetRotX + dy * 0.006));
        prevMouse = { x: e.clientX, y: e.clientY };
      } else {
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(markerMeshes);
        if (hits.length > 0) {
          renderer.domElement.style.cursor = 'pointer';
          setHoveredLoc(hits[0].object.userData.loc);
        } else {
          renderer.domElement.style.cursor = 'grab';
          setHoveredLoc(null);
        }
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(markerMeshes);
      if (hits.length > 0) {
        setSelectedLoc(hits[0].object.userData.loc);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    let lastSelectedId = selectedRef.current.id;

    const animate = () => {
      if (!isVisible) return;

      if (selectedRef.current.id !== lastSelectedId) {
        lastSelectedId = selectedRef.current.id;
        targetRotY = -((selectedRef.current.lng + 90) * (Math.PI / 180));
        targetRotX = selectedRef.current.lat * (Math.PI / 180);
      } else if (!isDragging) {
        targetRotY += 0.0012;
      }

      globeGroup.rotation.y += (targetRotY - globeGroup.rotation.y) * 0.06;
      globeGroup.rotation.x += (targetRotX - globeGroup.rotation.x) * 0.06;

      markerMeshes.forEach((m) => {
        const isSel = m.userData.loc.id === selectedRef.current.id;
        const s = isSel ? 1.5 : 1;
        m.scale.lerp(new THREE.Vector3(s, s, s), 0.12);
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    if (isVisible) rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      sphereGeo.dispose();
      sphereMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      atmosGeo.dispose();
      atmosMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, [isMobile, isVisible]);

  const activeDisplay = useMemo(() => hoveredLoc || selectedLoc, [hoveredLoc, selectedLoc]);

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive 3D Destination Globe"
      className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-[#092A4C] text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#FFC629] font-bold">
            <Globe2 className="w-4 h-4" />
            <span>3D Destination Globe</span>
          </div>

          <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-white tracking-tight">
            Interactive <span className="italic font-normal text-[#FFC629]">South India Routes</span>
          </h2>

          <p className="text-[#EAF4FF]/80 text-sm sm:text-base leading-relaxed">
            Explore our route arcs radiating from Cumbum across Tamil Nadu, Kerala, and Karnataka.
            Click any destination pin to inspect route coordinates.
          </p>

          <div className="flex flex-wrap gap-2">
            {GLOBE_LOCATIONS.map((loc) => {
              const active = selectedLoc.id === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => setSelectedLoc(loc)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? 'bg-[#FFC629] text-[#06172D] border-[#FFC629] font-bold'
                      : 'bg-white/10 text-[#EAF4FF] border-white/15 hover:border-white/40'
                  }`}
                >
                  {loc.name}
                </button>
              );
            })}
          </div>

          <div className="p-6 rounded-3xl bg-[#06172D]/90 border border-white/15 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#FFC629] font-bold">
                <MapPin className="w-3.5 h-3.5" />
                <span>{activeDisplay.region}</span>
              </span>
              <span className="text-[11px] font-mono text-[#EAF4FF]/60">
                {activeDisplay.lat.toFixed(2)}°N, {activeDisplay.lng.toFixed(2)}°E
              </span>
            </div>

            <h3 className="font-editorial text-2xl font-bold text-white">{activeDisplay.name}</h3>
            <p className="text-sm text-[#EAF4FF]/85 leading-relaxed">
              {activeDisplay.description}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <MagneticButton
                onClick={() =>
                  onPlanLocation?.(activeDisplay.isHQ ? 'Kodaikanal' : activeDisplay.name)
                }
                className="px-5 py-2.5 rounded-full bg-[#FFC629] hover:bg-[#ffd35c] text-[#06172D] font-bold text-xs uppercase tracking-[0.15em] gap-2"
              >
                <span>Plan Route</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </MagneticButton>
              <a
                href={buildWhatsAppUrl(
                  `Hello JOY HOLIDAYS! Please share travel routes and coach options for ${activeDisplay.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold text-xs uppercase tracking-[0.15em] transition-colors"
              >
                Ask Crew
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
          {!isMobile ? (
            <div className="relative w-full h-[460px] lg:h-[550px]">
              <div
                ref={mountRef}
                data-cursor="DRAG"
                className="w-full h-full cursor-grab active:cursor-grabbing"
              />
              <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#06172D]/80 border border-white/15 text-[11px] uppercase tracking-[0.2em] text-[#EAF4FF]/80 flex items-center gap-2">
                <Navigation className="w-3 h-3 text-[#FFC629]" />
                <span>Drag Globe or Click Markers</span>
              </div>
            </div>
          ) : (
            <div className="relative w-72 h-72 rounded-full bg-[#06172D] border border-[#FFC629]/40 shadow-2xl flex flex-col items-center justify-center p-6 text-center overflow-hidden">
              <div className="absolute inset-3 rounded-full border border-dashed border-white/20 animate-[spin_28s_linear_infinite]" />
              <Globe2 className="w-12 h-12 text-[#FFC629] mb-3" />
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#FFC629] font-bold">
                {activeDisplay.lat.toFixed(2)}°N • {activeDisplay.lng.toFixed(2)}°E
              </div>
              <div className="font-editorial text-2xl font-bold text-white mt-1">
                {activeDisplay.name}
              </div>
              <div className="text-xs text-[#EAF4FF]/75 mt-1">{activeDisplay.tag}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

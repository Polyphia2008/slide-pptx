"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Component, useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
/** * Backdrop: a grey lattice (the legacy system) on the left, a red sphere (the new system) * on the right, and a stream of data points flowing between them. The camera travels from * old to new as the deck progresses. */ const OLD_X =
  -9;
const NEW_X = 9;
function makeSprite() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  g.beginPath();
  g.arc(32, 32, 28, 0, Math.PI * 2);
  g.fillStyle = "#fff";
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}
const PALETTE = {
  light: {
    old: "#8a8a94",
    fresh: "#e72023",
    stream: "#e72023",
    oldOpacity: 0.55,
  },
  dark: {
    old: "#5d5d68",
    fresh: "#f22135",
    stream: "#f22135",
    oldOpacity: 0.7,
  },
};
function Scene({
  index,
  total,
  dark,
  mouse,
}: {
  index: number;
  total: number;
  dark: boolean;
  mouse: React.RefObject<{ x: number; y: number }>;
}) {
  const sprite = useMemo(makeSprite, []);
  const oldRef = useRef<THREE.Points>(null);
  const newRef = useRef<THREE.Points>(null);
  const streamRef = useRef<THREE.Points>(null);
  const oldGeo = useMemo(() => {
    const r = rand(7);
    const pts: number[] = [];
    const n = 7;
    for (let x = 0; x < n; x++)
      for (let y = 0; y < n; y++)
        for (let z = 0; z < n; z++)
          pts.push(
            (x - (n - 1) / 2) * 0.95 + (r() - 0.5) * 0.12,
            (y - (n - 1) / 2) * 0.95 + (r() - 0.5) * 0.12,
            (z - (n - 1) / 2) * 0.95 + (r() - 0.5) * 0.12,
          );
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  const newGeo = useMemo(() => {
    const n = 760;
    const pts: number[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(1 - y * y);
      const th = golden * i;
      const R = 3;
      pts.push(Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return g;
  }, []);
  const STREAM_N = 280;
  const stream = useMemo(() => {
    const r = rand(21);
    const seeds = Array.from({ length: STREAM_N }, () => ({
      t: r(),
      speed: 0.045 + r() * 0.05,
      jx: (r() - 0.5) * 2,
      jy: (r() - 0.5) * 2,
      jz: (r() - 0.5) * 2,
    }));
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(new Float32Array(STREAM_N * 3), 3),
    );
    return { seeds, g };
  }, []);
  const p0 = useMemo(() => new THREE.Vector3(OLD_X + 2.4, 0, 0), []);
  const p1 = useMemo(() => new THREE.Vector3(0, 3.6, -3), []);
  const p2 = useMemo(() => new THREE.Vector3(NEW_X - 3.2, 0, 0), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => {
    const pal = dark ? PALETTE.dark : PALETTE.light;
    (oldRef.current?.material as THREE.PointsMaterial | undefined)?.color.set(
      pal.old,
    );
    (oldRef.current?.material as THREE.PointsMaterial | undefined) &&
      ((oldRef.current!.material as THREE.PointsMaterial).opacity =
        pal.oldOpacity);
    (newRef.current?.material as THREE.PointsMaterial | undefined)?.color.set(
      pal.fresh,
    );
    (
      streamRef.current?.material as THREE.PointsMaterial | undefined
    )?.color.set(pal.stream);
  }, [dark]);
  useFrame((state, dt) => {
    const k = total > 1 ? index / (total - 1) : 0;
    const cover = index === 0;
    const tx =
      (cover ? -1.5 : THREE.MathUtils.lerp(-4.5, 5.5, k)) +
      mouse.current.x * 0.9;
    const ty = mouse.current.y * 0.6;
    const cam = state.camera;
    cam.position.x = THREE.MathUtils.damp(cam.position.x, tx, 2.2, dt);
    cam.position.y = THREE.MathUtils.damp(cam.position.y, ty, 2.2, dt);
    cam.position.z = THREE.MathUtils.damp(
      cam.position.z,
      cover ? 19 : 13 - Math.sin(k * Math.PI) * 1.5,
      2,
      dt,
    );
    cam.lookAt(cover ? 0 : cam.position.x * 0.85, 0, 0);
    if (oldRef.current) {
      oldRef.current.rotation.y += dt * 0.07;
      oldRef.current.rotation.x += dt * 0.025;
    }
    if (newRef.current) {
      newRef.current.rotation.y -= dt * 0.12;
      newRef.current.rotation.z += dt * 0.02;
    }
    const pos = stream.g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < STREAM_N; i++) {
      const s = stream.seeds[i];
      s.t = (s.t + dt * s.speed) % 1;
      const t = s.t;
      const a = (1 - t) * (1 - t);
      const b = 2 * (1 - t) * t;
      const c = t * t;
      tmp.set(
        a * p0.x + b * p1.x + c * p2.x,
        a * p0.y + b * p1.y + c * p2.y,
        a * p0.z + b * p1.z + c * p2.z,
      );
      const spread = Math.sin(t * Math.PI) * 0.9 + 0.12;
      pos.setXYZ(
        i,
        tmp.x + s.jx * spread,
        tmp.y + s.jy * spread,
        tmp.z + s.jz * spread,
      );
    }
    pos.needsUpdate = true;
  });
  const pal = dark ? PALETTE.dark : PALETTE.light;
  return (
    <>
      <points ref={oldRef} position={[OLD_X, 0, 0]} geometry={oldGeo}>
        <pointsMaterial
          map={sprite}
          color={pal.old}
          size={0.17}
          sizeAttenuation
          transparent
          opacity={pal.oldOpacity}
          depthWrite={false}
          alphaTest={0.02}
        />
      </points>
      <points ref={newRef} position={[NEW_X, 0, 0]} geometry={newGeo}>
        <pointsMaterial
          map={sprite}
          color={pal.fresh}
          size={0.15}
          sizeAttenuation
          transparent
          opacity={0.7}
          depthWrite={false}
          alphaTest={0.02}
        />
      </points>
      <points ref={streamRef} geometry={stream.g} frustumCulled={false}>
        <pointsMaterial
          map={sprite}
          color={pal.stream}
          size={0.14}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          alphaTest={0.02}
        />
      </points>
    </>
  );
}
class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
export default function Backdrop({
  index,
  total,
  dark,
}: {
  index: number;
  total: number;
  dark: boolean;
}) {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <Guard>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [-1.5, 0, 19], fov: 50 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
        >
          <Scene index={index} total={total} dark={dark} mouse={mouse} />
        </Canvas>
      </Guard>
    </div>
  );
}

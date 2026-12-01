"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import type { HeroCase } from "@/data/heroCases";

interface Laptop3DProps {
  mode: "hero" | "case";
  currentCase: HeroCase;
  caseIndex: number;
  totalCases: number;
  reducedMotion: boolean;
  onDiveSettled?: () => void;
  onScreenClick?: () => void;
}

function buildCaseScreenTexture(heroCase: HeroCase, index: number, total: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1280;
  canvas.height = 800;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 1280, 800);
    grad.addColorStop(0, "#0b2f20");
    grad.addColorStop(0.55, "#11402c");
    grad.addColorStop(1, "#071e15");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1280, 800);

    // Subtle studio grid lines
    ctx.strokeStyle = "rgba(207, 238, 224, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1280; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 800);
      ctx.stroke();
    }
    for (let y = 0; y <= 800; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1280, y);
      ctx.stroke();
    }

    // Top status pill
    ctx.fillStyle = "rgba(207, 238, 224, 0.14)";
    ctx.strokeStyle = "rgba(207, 238, 224, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(72, 62, 540, 48, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#cfeee0";
    ctx.font = "700 20px monospace";
    ctx.fillText(heroCase.accentLabel.toUpperCase(), 98, 93);

    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.font = "700 22px monospace";
    ctx.fillText(`${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, 1105, 94);

    // Headline
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 108px sans-serif";
    ctx.fillText(heroCase.title, 72, 310);

    // Description wrapped cleanly
    ctx.fillStyle = "rgba(243, 247, 245, 0.9)";
    ctx.font = "500 32px sans-serif";
    const words = heroCase.description.split(" ");
    let line = "";
    let y = 395;
    for (const word of words) {
      const test = `${line}${word} `;
      if (ctx.measureText(test).width > 1100) {
        ctx.fillText(line.trim(), 72, y);
        line = `${word} `;
        y += 46;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line.trim(), 72, y);

    // Stack chips
    let chipX = 72;
    ctx.font = "700 20px monospace";
    for (const tech of heroCase.stack) {
      const w = ctx.measureText(tech).width + 42;
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath();
      ctx.roundRect(chipX, 620, w, 46, 8);
      ctx.fill();
      ctx.fillStyle = "#cfeee0";
      ctx.fillText(tech, chipX + 21, 650);
      chipX += w + 16;
    }

    // Prompt hint bottom right
    ctx.fillStyle = "rgba(207, 238, 224, 0.72)";
    ctx.font = "700 18px monospace";
    ctx.fillText("CLICK SCREEN FOR NEXT →", 940, 648);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function MetallicLaptop({
  mode,
  currentCase,
  caseIndex,
  totalCases,
  reducedMotion,
  onDiveSettled,
  onScreenClick,
}: Laptop3DProps) {
  const rootGroupRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  // Hero pose places the sole 3D metallic silver laptop naturally in front of Sankalp's lower torso
  const animState = useRef({
    px: 0.44,
    py: -0.92,
    pz: 0.25,
    rx: 0.2,
    ry: 2.48,
    rz: -0.06,
    scale: 0.56,
    lidAngle: 1.32, // ~15 deg open while floating at waist level
  });

  const screenTexture = useMemo(
    () => buildCaseScreenTexture(currentCase, caseIndex, totalCases),
    [currentCase, caseIndex, totalCases]
  );

  useEffect(() => {
    return () => screenTexture.dispose();
  }, [screenTexture]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

    const heroPose = isMobile
      ? {
          px: 0.2,
          py: -0.82,
          pz: 0.1,
          rx: 0.2,
          ry: 2.52,
          rz: -0.05,
          scale: 0.38,
          lidAngle: 1.32,
        }
      : {
          px: 0.44,
          py: -0.92,
          pz: 0.25,
          rx: 0.2,
          ry: 2.48,
          rz: -0.06,
          scale: 0.56,
          lidAngle: 1.32,
        };

    const casePose = isMobile
      ? {
          px: 0,
          py: 0.25,
          pz: 0.58,
          rx: 0.11,
          ry: 0,
          rz: 0,
          scale: 0.52,
          lidAngle: -0.14,
        }
      : {
          px: 0,
          py: -0.22,
          pz: 1.25,
          rx: 0.12,
          ry: 0,
          rz: 0,
          scale: 0.78,
          lidAngle: -0.14,
        };

    const target = mode === "case" ? casePose : heroPose;
    const duration = reducedMotion ? 0.01 : mode === "case" ? 1.25 : 1.05;

    const tween = gsap.to(animState.current, {
      ...target,
      duration,
      ease: "power3.inOut",
      onComplete: () => {
        if (mode === "case") onDiveSettled?.();
      },
    });

    return () => {
      tween.kill();
    };
  }, [mode, reducedMotion, onDiveSettled]);

  useFrame(({ clock }) => {
    const group = rootGroupRef.current;
    const lidPivot = lidPivotRef.current;
    const rim = rimLightRef.current;
    if (!group || !lidPivot) return;

    const t = clock.getElapsedTime();
    const s = animState.current;

    const floatY = reducedMotion ? 0 : Math.sin(t * 1.45) * (mode === "hero" ? 0.014 : 0.01);
    const parallaxX = reducedMotion ? 0 : pointerRef.current.y * (mode === "hero" ? 0.045 : 0.02);
    const parallaxY = reducedMotion ? 0 : pointerRef.current.x * (mode === "hero" ? 0.065 : 0.03);

    group.position.set(s.px, s.py + floatY, s.pz);
    group.rotation.set(s.rx + parallaxX, s.ry + parallaxY, s.rz);
    group.scale.setScalar(s.scale);

    lidPivot.rotation.x = s.lidAngle;

    if (rim && !reducedMotion) {
      rim.position.x = Math.sin(t * 0.85) * 3.4;
    }
  });

  return (
    <>
      <ambientLight intensity={1.15} color="#e7f5ee" />
      <directionalLight position={[2.5, 4.5, 5]} intensity={2.1} color="#ffffff" />
      <directionalLight position={[-3, 1.5, 3]} intensity={1.1} color="#cfeee0" />
      <spotLight
        ref={rimLightRef}
        position={[0, 3.2, 2.8]}
        angle={0.6}
        penumbra={0.85}
        intensity={2.6}
        color="#ffffff"
      />
      <Environment resolution={256}>
        {/* Broad bright studio backdrop bounce so brushed aluminum reads silver, not dark grey */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#d8ebe2"
          position={[0, 0, 6]}
          scale={[18, 12, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#ffffff"
          position={[0, 5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#cfeee0"
          position={[-5, 2, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#b7d7c8"
          position={[5, -1, 3]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[6, 6, 1]}
        />
      </Environment>

      <group ref={rootGroupRef}>
        {/* Aluminum Unibody Base */}
        <RoundedBox args={[2.38, 0.075, 1.56]} radius={0.03} smoothness={4} position={[0, 0, 0]}>
          <meshStandardMaterial color="#dce2df" metalness={0.62} roughness={0.28} />
        </RoundedBox>

        {/* Recessed Dark Keyboard Deck */}
        <RoundedBox args={[2.06, 0.015, 0.78]} radius={0.01} smoothness={2} position={[0, 0.038, -0.18]}>
          <meshStandardMaterial color="#121815" metalness={0.35} roughness={0.65} />
        </RoundedBox>

        {/* Trackpad */}
        <RoundedBox args={[0.74, 0.008, 0.44]} radius={0.01} smoothness={2} position={[0, 0.039, 0.44]}>
          <meshStandardMaterial color="#c4ceca" metalness={0.58} roughness={0.3} />
        </RoundedBox>

        {/* Metallic Hinge Cylinder */}
        <mesh position={[0, 0.035, -0.74]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 1.72, 20]} />
          <meshStandardMaterial color="#9faaa4" metalness={0.75} roughness={0.25} />
        </mesh>

        {/* Hinged 3D Display Lid */}
        <group ref={lidPivotRef} position={[0, 0.035, -0.74]}>
          {/* Aluminum Lid Shell */}
          <RoundedBox args={[2.38, 1.52, 0.045]} radius={0.025} smoothness={4} position={[0, 0.76, 0]}>
            <meshStandardMaterial color="#e3e8e5" metalness={0.62} roughness={0.24} />
          </RoundedBox>

          {/* Back-of-lid Minimal Studio Emblem */}
          <mesh position={[0, 0.76, -0.025]} rotation={[0, Math.PI, 0]}>
            <circleGeometry args={[0.1, 32]} />
            <meshStandardMaterial
              color="#cfeee0"
              emissive="#14503a"
              emissiveIntensity={0.45}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>

          {/* Front Glossy Dark Bezel */}
          <mesh position={[0, 0.76, 0.024]}>
            <planeGeometry args={[2.26, 1.42]} />
            <meshStandardMaterial color="#0b100e" metalness={0.3} roughness={0.15} />
          </mesh>

          {/* Webcam Dot */}
          <mesh position={[0, 1.43, 0.025]}>
            <circleGeometry args={[0.015, 16]} />
            <meshStandardMaterial color="#cfeee0" emissive="#cfeee0" emissiveIntensity={0.6} />
          </mesh>

          {/* Live Emissive Project Screen */}
          <mesh
            position={[0, 0.76, 0.027]}
            onClick={(e) => {
              if (mode === "case") {
                e.stopPropagation();
                onScreenClick?.();
              }
            }}
          >
            <planeGeometry args={[2.16, 1.32]} />
            <meshStandardMaterial
              map={screenTexture}
              emissiveMap={screenTexture}
              emissive="#ffffff"
              emissiveIntensity={mode === "case" ? 0.95 : 0.35}
              roughness={0.14}
              metalness={0.1}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

export default function Laptop3DScene(props: Laptop3DProps) {
  return (
    <div
      className={`absolute inset-0 ${
        props.mode === "case" ? "z-[8] pointer-events-auto" : "z-[5] pointer-events-none"
      }`}
    >
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.22, 4.85], fov: 36 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <MetallicLaptop {...props} />
      </Canvas>
    </div>
  );
}

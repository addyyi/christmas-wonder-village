import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { runtimeInput, useGameStore } from '../store';
import { WORLD_COLLIDERS, getTerrainHeight } from '../worldData';

const FP_EYE_HEIGHT = 1.68;
const TP_DIST = 6.2;
const TP_FOV = 50;
const FP_FOV = 62;
const CAM_PAD = 0.42;

function isPointBlocked(x: number, y: number, z: number, playerY: number): boolean {
  // Only test horizontal colliders when camera is within wall height band
  if (y > playerY + 6.5) return false;
  for (let i = 0; i < WORLD_COLLIDERS.length; i++) {
    const c = WORLD_COLLIDERS[i];
    if (c.type === 'circle') {
      const dx = x - c.x;
      const dz = z - c.z;
      const r = c.radius + CAM_PAD;
      if (dx * dx + dz * dz < r * r) return true;
    } else {
      if (
        x > c.minX - CAM_PAD &&
        x < c.maxX + CAM_PAD &&
        z > c.minZ - CAM_PAD &&
        z < c.maxZ + CAM_PAD
      ) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Dual-Perspective Follow Camera (Third-Person & First-Person).
 * - Both perspectives share the exact same authoritative player position, yaw, pitch, and state.
 * - Smooth spring-damped blend when switching with [V] or HUD button.
 * - Collision checks against WORLD_COLLIDERS and terrain prevent wall clipping.
 * - Subtle optional head bob in first-person (configurable in Settings).
 * - Main Menu: gentle cinematic establishing sweep framing Town Square, Tree & Clocktower.
 */
export function FollowCamera() {
  const { camera, gl } = useThree();
  const smoothPos = useRef(new THREE.Vector3(4, 8.2, 33));
  const smoothLook = useRef(new THREE.Vector3(-1.5, 4.2, -2));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const fpPos = useRef(new THREE.Vector3());
  const fpLook = useRef(new THREE.Vector3());
  const tpPos = useRef(new THREE.Vector3());
  const tpLook = useRef(new THREE.Vector3());
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);
  const bobPhase = useRef(0);
  const smoothDist = useRef(TP_DIST);

  useEffect(() => {
    const dom = gl.domElement;

    const getPitchLimits = () => {
      const isFp = useGameStore.getState().cameraMode === 'first-person';
      return isFp ? { min: -0.95, max: 0.95 } : { min: 0.08, max: 0.82 };
    };

    const onPointerLockChange = () => {
      useGameStore.getState().setPointerLocked(document.pointerLockElement === dom);
    };
    const onMouseMove = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (s.screen !== 'playing' || s.journalOpen || s.dialogueModal || s.infoModal) return;
      const limits = getPitchLimits();
      if (document.pointerLockElement === dom) {
        runtimeInput.yaw -= e.movementX * 0.0026;
        const dy = s.cameraMode === 'first-person' ? -e.movementY * 0.0022 : e.movementY * 0.0024;
        runtimeInput.pitch = Math.max(limits.min, Math.min(limits.max, runtimeInput.pitch + dy));
      } else if (dragging.current) {
        const dx = e.clientX - lastX.current;
        const dyPx = e.clientY - lastY.current;
        lastX.current = e.clientX;
        lastY.current = e.clientY;
        runtimeInput.yaw -= dx * 0.0044;
        const dy = s.cameraMode === 'first-person' ? -dyPx * 0.0032 : dyPx * 0.0035;
        runtimeInput.pitch = Math.max(limits.min, Math.min(limits.max, runtimeInput.pitch + dy));
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (s.screen !== 'playing' || s.infoModal || s.dialogueModal || s.journalOpen) return;
      if (e.button === 0) {
        dragging.current = true;
        lastX.current = e.clientX;
        lastY.current = e.clientY;
      }
    };
    const onDoubleClick = () => {
      const s = useGameStore.getState();
      if (s.screen !== 'playing' || s.infoModal || s.dialogueModal || s.journalOpen) return;
      dom.requestPointerLock?.();
    };
    const onMouseUp = () => {
      dragging.current = false;
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('mousemove', onMouseMove);
    dom.addEventListener('mousedown', onMouseDown);
    dom.addEventListener('dblclick', onDoubleClick);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('mousemove', onMouseMove);
      dom.removeEventListener('mousedown', onMouseDown);
      dom.removeEventListener('dblclick', onDoubleClick);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [gl]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const s = useGameStore.getState();
    const screen = s.screen;
    const t = state.clock.elapsedTime;
    const perspCam = camera as THREE.PerspectiveCamera;

    if (screen === 'menu' || screen === 'loading') {
      const motion = s.graphics.reducedMotion ? 0.2 : 1;
      const angle = Math.sin(t * 0.14 * motion) * 0.24 + 0.08;
      const dist = 28;
      targetPos.current.set(Math.sin(angle) * dist + 3.2, 8.2, Math.cos(angle) * dist + 3.5);
      targetLook.current.set(-0.5, 4.4, -2.5);
      smoothPos.current.lerp(targetPos.current, Math.min(1, dt * 2.5));
      smoothLook.current.lerp(targetLook.current, Math.min(1, dt * 2.5));
      camera.position.copy(smoothPos.current);
      camera.lookAt(smoothLook.current);
      if (perspCam.isPerspectiveCamera && Math.abs(perspCam.fov - TP_FOV) > 0.05) {
        perspCam.fov += (TP_FOV - perspCam.fov) * Math.min(1, dt * 4);
        perspCam.updateProjectionMatrix();
      }
      return;
    }

    // Smooth camera mode blend: 1 = third-person, 0 = first-person
    const targetBlend = s.cameraMode === 'third-person' ? 1 : 0;
    const blendSpeed = s.graphics.reducedMotion ? 20 : 8.5;
    runtimeInput.cameraBlend += (targetBlend - runtimeInput.cameraBlend) * Math.min(1, dt * blendSpeed);
    if (Math.abs(targetBlend - runtimeInput.cameraBlend) < 0.002) {
      runtimeInput.cameraBlend = targetBlend;
    }
    const blend = runtimeInput.cameraBlend;

    const px = runtimeInput.playerX;
    const py = runtimeInput.playerY;
    const pz = runtimeInput.playerZ;
    const yaw = runtimeInput.yaw;
    const pitch = runtimeInput.pitch;

    // ---------- THIRD-PERSON CAMERA (with collision pull-in) ----------
    const clampedTpPitch = Math.max(0.08, Math.min(0.82, pitch));
    const anchorY = py + 1.55;
    const dirX = Math.sin(yaw) * Math.cos(clampedTpPitch);
    const dirY = Math.sin(clampedTpPitch);
    const dirZ = Math.cos(yaw) * Math.cos(clampedTpPitch);

    // Ray-step backwards from player shoulder to find collision-free distance
    let safeDist = TP_DIST;
    const steps = 8;
    for (let i = 1; i <= steps; i++) {
      const d = (i / steps) * TP_DIST;
      const sx = px + dirX * d;
      const sy = anchorY + dirY * d + 0.55;
      const sz = pz + dirZ * d;
      if (isPointBlocked(sx, sy, sz, py)) {
        safeDist = Math.max(1.35, ((i - 1) / steps) * TP_DIST);
        break;
      }
    }
    smoothDist.current += (safeDist - smoothDist.current) * Math.min(1, dt * (safeDist < smoothDist.current ? 18 : 7));

    const tpX = px + dirX * smoothDist.current;
    let tpY = anchorY + dirY * smoothDist.current + 0.55;
    const tpZ = pz + dirZ * smoothDist.current;
    const groundAtCam = getTerrainHeight(tpX, tpZ) + 0.78;
    if (tpY < groundAtCam) tpY = groundAtCam;

    tpPos.current.set(tpX, tpY, tpZ);
    tpLook.current.set(px, py + 1.55, pz);

    // ---------- FIRST-PERSON CAMERA (eye level + optional subtle head bob) ----------
    const useBob = s.graphics.headBobEnabled && !s.graphics.reducedMotion && runtimeInput.isMoving && runtimeInput.isGrounded;
    if (useBob) {
      bobPhase.current += dt * (runtimeInput.isRunning ? 11.5 : 7.8);
    }
    const bobAmp = useBob ? (runtimeInput.isRunning ? 0.055 : 0.032) : 0;
    const bobY = Math.sin(bobPhase.current * 2) * bobAmp;
    const bobSide = Math.cos(bobPhase.current) * bobAmp * 0.65;

    // Right vector for gentle lateral sway
    const rightX = Math.cos(yaw);
    const rightZ = -Math.sin(yaw);

    const fpX = px + rightX * bobSide;
    const fpY = py + FP_EYE_HEIGHT + bobY;
    const fpZ = pz + rightZ * bobSide;

    const clampedFpPitch = Math.max(-0.95, Math.min(0.95, pitch));
    const lookDirX = -Math.sin(yaw) * Math.cos(clampedFpPitch);
    const lookDirY = Math.sin(clampedFpPitch);
    const lookDirZ = -Math.cos(yaw) * Math.cos(clampedFpPitch);

    fpPos.current.set(fpX, fpY, fpZ);
    fpLook.current.set(fpX + lookDirX * 8, fpY + lookDirY * 8, fpZ + lookDirZ * 8);

    // Blend seamlessly between First-Person (0) and Third-Person (1)
    targetPos.current.lerpVectors(fpPos.current, tpPos.current, blend);
    targetLook.current.lerpVectors(fpLook.current, tpLook.current, blend);

    // Keep blended position above terrain at all times
    const minGround = getTerrainHeight(targetPos.current.x, targetPos.current.z) + 0.55;
    if (targetPos.current.y < minGround) targetPos.current.y = minGround;

    if (runtimeInput.snapCameraFlag) {
      runtimeInput.snapCameraFlag = false;
      smoothPos.current.copy(targetPos.current);
      smoothLook.current.copy(targetLook.current);
    } else {
      const followRate = blend < 0.15 ? 24 : 11;
      const k = Math.min(1, dt * followRate);
      smoothPos.current.lerp(targetPos.current, k);
      smoothLook.current.lerp(targetLook.current, k);
    }

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothLook.current);

    // Smooth FOV transition between perspectives
    if (perspCam.isPerspectiveCamera) {
      const desiredFov = FP_FOV + (TP_FOV - FP_FOV) * blend;
      if (Math.abs(perspCam.fov - desiredFov) > 0.05) {
        perspCam.fov += (desiredFov - perspCam.fov) * Math.min(1, dt * 8);
        perspCam.updateProjectionMatrix();
      }
    }
  });

  return null;
}

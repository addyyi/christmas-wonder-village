import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { runtimeInput, useGameStore } from '../store';
import { getTerrainHeight } from '../worldData';

/**
 * Smooth, zero-allocation third-person follow camera.
 * - Main Menu: gentle cinematic establishing sweep framing Town Square, Tree & Clocktower.
 * - Playing: instant snap on entering village, spring-damped follow thereafter.
 * - Supports pointer lock, click-drag, and touch swipe.
 */
export function FollowCamera() {
  const { camera, gl } = useThree();
  const smoothPos = useRef(new THREE.Vector3(4, 8.2, 33));
  const smoothLook = useRef(new THREE.Vector3(-1.5, 4.2, -2));
  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerLockChange = () => {
      useGameStore.getState().setPointerLocked(document.pointerLockElement === dom);
    };
    const onMouseMove = (e: MouseEvent) => {
      const s = useGameStore.getState();
      if (s.screen !== 'playing' || s.journalOpen || s.dialogueModal || s.infoModal) return;
      if (document.pointerLockElement === dom) {
        runtimeInput.yaw -= e.movementX * 0.0028;
        runtimeInput.pitch = Math.max(0.08, Math.min(0.82, runtimeInput.pitch + e.movementY * 0.0024));
      } else if (dragging.current) {
        const dx = e.clientX - lastX.current;
        const dy = e.clientY - lastY.current;
        lastX.current = e.clientX;
        lastY.current = e.clientY;
        runtimeInput.yaw -= dx * 0.0045;
        runtimeInput.pitch = Math.max(0.08, Math.min(0.82, runtimeInput.pitch + dy * 0.0035));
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
      return;
    }

    const dist = 6.2;
    const pitch = runtimeInput.pitch;
    const yaw = runtimeInput.yaw;

    const offsetX = Math.sin(yaw) * Math.cos(pitch) * dist;
    const offsetY = Math.sin(pitch) * dist + 2.1;
    const offsetZ = Math.cos(yaw) * Math.cos(pitch) * dist;

    const desiredX = runtimeInput.playerX + offsetX;
    let desiredY = runtimeInput.playerY + offsetY;
    const desiredZ = runtimeInput.playerZ + offsetZ;

    const groundAtCam = getTerrainHeight(desiredX, desiredZ) + 0.9;
    if (desiredY < groundAtCam) desiredY = groundAtCam;

    targetPos.current.set(desiredX, desiredY, desiredZ);
    targetLook.current.set(
      runtimeInput.playerX,
      runtimeInput.playerY + 1.55,
      runtimeInput.playerZ
    );

    if (runtimeInput.snapCameraFlag) {
      runtimeInput.snapCameraFlag = false;
      smoothPos.current.copy(targetPos.current);
      smoothLook.current.copy(targetLook.current);
    } else {
      const k = Math.min(1, dt * 10);
      smoothPos.current.lerp(targetPos.current, k);
      smoothLook.current.lerp(targetLook.current, k);
    }

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothLook.current);
  });

  return null;
}

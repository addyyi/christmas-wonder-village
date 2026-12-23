import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { runtimeInput, useGameStore } from '../store';
import { getTerrainHeight, resolveCameraPosition } from '../worldData';

/**
 * Custom smooth third-person follow camera (Reference 14).
 * - On Main Menu: gentle cinematic establishing sweep showcasing the village & glowing tree.
 * - While Playing: smooth spring-damped third-person framing with mouse pointer lock
 *   OR click-drag rotation + touch swipe support.
 * - Keeps camera safely above snow terrain.
 */
export function FollowCamera() {
  const { camera, gl } = useThree();
  const smoothPos = useRef(new THREE.Vector3(0, 6, 42));
  const smoothLook = useRef(new THREE.Vector3(0, 2, 0));
  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastY = useRef(0);

  useEffect(() => {
    const dom = gl.domElement;

    const onPointerLockChange = () => {
      useGameStore.getState().setPointerLocked(document.pointerLockElement === dom);
    };
    const onMouseMove = (e: MouseEvent) => {
      if (useGameStore.getState().screen !== 'playing') return;
      if (document.pointerLockElement === dom) {
        runtimeInput.yaw -= e.movementX * 0.0028;
        runtimeInput.pitch = Math.max(0.08, Math.min(0.85, runtimeInput.pitch + e.movementY * 0.0024));
      } else if (dragging.current) {
        const dx = e.clientX - lastX.current;
        const dy = e.clientY - lastY.current;
        lastX.current = e.clientX;
        lastY.current = e.clientY;
        runtimeInput.yaw -= dx * 0.0045;
        runtimeInput.pitch = Math.max(0.08, Math.min(0.85, runtimeInput.pitch + dy * 0.0035));
      }
    };
    const onMouseDown = (e: MouseEvent) => {
      if (useGameStore.getState().screen !== 'playing' || useGameStore.getState().infoModal) return;
      if (e.button === 0) {
        dragging.current = true;
        lastX.current = e.clientX;
        lastY.current = e.clientY;
      }
    };
    const onDoubleClick = () => {
      if (useGameStore.getState().screen !== 'playing') return;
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
    const screen = useGameStore.getState().screen;
    const t = state.clock.elapsedTime;

    if (screen === 'menu' || screen === 'loading') {
      // Hero cinematic establishing shot matching Reference 16
      const angle = Math.sin(t * 0.14) * 0.28 + 0.12;
      const dist = 29;
      const targetPos = new THREE.Vector3(Math.sin(angle) * dist + 4, 8.2, Math.cos(angle) * dist + 4);
      const targetLook = new THREE.Vector3(-1.5, 4.2, -2);
      smoothPos.current.lerp(targetPos, Math.min(1, dt * 2.5));
      smoothLook.current.lerp(targetLook, Math.min(1, dt * 2.5));
      camera.position.copy(smoothPos.current);
      camera.lookAt(smoothLook.current);
      return;
    }

    // Third-person adventure camera framing
    const dist = 6.2;
    const pitch = runtimeInput.pitch;
    const yaw = runtimeInput.yaw;

    const offsetX = Math.sin(yaw) * Math.cos(pitch) * dist;
    const offsetY = Math.sin(pitch) * dist + 2.2;
    const offsetZ = Math.cos(yaw) * Math.cos(pitch) * dist;

    const rawDesiredX = runtimeInput.playerX + offsetX;
    const rawDesiredZ = runtimeInput.playerZ + offsetZ;
    const [desiredX, desiredZ] = resolveCameraPosition(
      runtimeInput.playerX,
      runtimeInput.playerZ,
      rawDesiredX,
      rawDesiredZ,
      useGameStore.getState().workshopDoorOpen,
      0.5
    );
    let desiredY = runtimeInput.playerY + offsetY;

    // Prevent camera from dipping below snow terrain
    const groundAtCam = getTerrainHeight(desiredX, desiredZ) + 0.85;
    if (desiredY < groundAtCam) desiredY = groundAtCam;

    const targetPos = new THREE.Vector3(desiredX, desiredY, desiredZ);
    const targetLook = new THREE.Vector3(
      runtimeInput.playerX,
      runtimeInput.playerY + 1.58,
      runtimeInput.playerZ
    );

    const k = Math.min(1, dt * 9);
    smoothPos.current.lerp(targetPos, k);
    smoothLook.current.lerp(targetLook, k);

    camera.position.copy(smoothPos.current);
    camera.lookAt(smoothLook.current);
  });

  return null;
}

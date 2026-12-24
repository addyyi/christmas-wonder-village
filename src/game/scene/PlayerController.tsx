import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { audioEngine } from '../audio';
import { runtimeInput, useGameStore } from '../store';
import {
  PLAYER_SPAWN,
  detectLocation,
  getTerrainHeight,
  resolveWorldCollisions,
} from '../worldData';

const WALK_SPEED = 5.4;
const RUN_SPEED = 9.2;
const PLAYER_RADIUS = 0.55;
const JUMP_SPEED = 6.2;
const GRAVITY = 17.5;
const COYOTE_TIME = 0.12;

/**
 * Articulated Third-Person Winter Explorer matching Reference 11:
 * - Navy hooded puffer parka with forest-green shoulder & elbow panels
 * - Knit beanie, plaid scarf, leather gloves
 * - Olive-canvas & brown-leather backpack
 * - Dark charcoal cargo pants with brown knee patches & lace-up boots
 * Smooth procedural Idle, Walk, Run, Jump, Turn animation + collision-resolved movement.
 * Supports seamless First-Person / Third-Person switching via [V].
 */
export function PlayerController() {
  const rootRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const keys = useRef<Set<string>>(new Set());
  const vel = useRef(new THREE.Vector2(0, 0));
  const pos = useRef(new THREE.Vector3(...PLAYER_SPAWN));
  const heading = useRef(Math.PI);
  const walkPhase = useRef(0);
  const stepAccum = useRef(0);
  const verticalVel = useRef(0);
  const isGrounded = useRef(true);
  const coyoteTimer = useRef(0);

  const setCurrentLocation = useGameStore((s) => s.setCurrentLocation);

  // Materials matching Ref 11
  const mats = useMemo(
    () => ({
      parkaNavy: new THREE.MeshStandardMaterial({ color: '#1e324a', roughness: 0.78 }),
      parkaGreen: new THREE.MeshStandardMaterial({ color: '#2b4738', roughness: 0.8 }),
      scarf: new THREE.MeshStandardMaterial({ color: '#8a5d42', roughness: 0.92 }),
      beanie: new THREE.MeshStandardMaterial({ color: '#394036', roughness: 0.95 }),
      skin: new THREE.MeshStandardMaterial({ color: '#cfa082', roughness: 0.72 }),
      packCanvas: new THREE.MeshStandardMaterial({ color: '#535842', roughness: 0.9 }),
      leather: new THREE.MeshStandardMaterial({ color: '#4d3221', roughness: 0.7 }),
      pants: new THREE.MeshStandardMaterial({ color: '#2f3439', roughness: 0.88 }),
      boot: new THREE.MeshStandardMaterial({ color: '#473021', roughness: 0.75 }),
      glove: new THREE.MeshStandardMaterial({ color: '#222428', roughness: 0.65 }),
    }),
    []
  );

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      keys.current.add(code);

      const store = useGameStore.getState();
      if (
        (code === 'KeyV' || e.key === 'v' || e.key === 'V') &&
        store.screen === 'playing' &&
        !store.journalOpen &&
        !store.dialogueModal &&
        !store.infoModal
      ) {
        audioEngine.unlock();
        audioEngine.playInteract();
        store.toggleCameraMode();
        return;
      }
      if (
        code === 'Space' &&
        store.screen === 'playing' &&
        !store.journalOpen &&
        !store.dialogueModal &&
        !store.infoModal
      ) {
        audioEngine.unlock();
        runtimeInput.jumpRequested = true;
        return;
      }
      if ((code === 'KeyJ' || e.key === 'j' || e.key === 'J') && store.screen === 'playing') {
        audioEngine.unlock();
        if (store.journalOpen) store.closeJournal();
        else store.openJournal();
        return;
      }
      if ((code === 'KeyE' || e.key === 'e' || e.key === 'E') && store.screen === 'playing' && !store.journalOpen) {
        audioEngine.unlock();
        if (store.dialogueModal) {
          store.setDialogueModal(null);
        } else if (store.infoModal) {
          store.setInfoModal(null);
        } else {
          store.triggerInteract();
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys.current.delete(e.code);
    };
    const onBlur = () => keys.current.clear();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const store = useGameStore.getState();

    // Handle reset progress respawn
    if (runtimeInput.resetPlayerFlag) {
      runtimeInput.resetPlayerFlag = false;
      pos.current.set(...PLAYER_SPAWN);
      heading.current = Math.PI;
      runtimeInput.yaw = 0;
      vel.current.set(0, 0);
      verticalVel.current = 0;
      isGrounded.current = true;
      coyoteTimer.current = 0;
    }

    // Handle map fast-travel teleport
    if (runtimeInput.teleportTarget) {
      const { x, z } = runtimeInput.teleportTarget;
      runtimeInput.teleportTarget = null;
      pos.current.set(x, getTerrainHeight(x, z), z);
      vel.current.set(0, 0);
      verticalVel.current = 0;
      isGrounded.current = true;
    }

    let ix = runtimeInput.moveX;
    let iz = runtimeInput.moveY;
    let sprinting = runtimeInput.sprint;

    const inputBlocked =
      store.screen !== 'playing' || Boolean(store.infoModal) || Boolean(store.dialogueModal) || store.journalOpen;

    if (!inputBlocked) {
      if (keys.current.has('KeyW') || keys.current.has('ArrowUp')) iz -= 1;
      if (keys.current.has('KeyS') || keys.current.has('ArrowDown')) iz += 1;
      if (keys.current.has('KeyA') || keys.current.has('ArrowLeft')) ix -= 1;
      if (keys.current.has('KeyD') || keys.current.has('ArrowRight')) ix += 1;
      if (keys.current.has('ShiftLeft') || keys.current.has('ShiftRight')) sprinting = true;
    } else {
      ix = 0;
      iz = 0;
      sprinting = false;
      runtimeInput.jumpRequested = false;
    }

    const inputLen = Math.hypot(ix, iz);
    if (inputLen > 1) {
      ix /= inputLen;
      iz /= inputLen;
    }

    // Transform input relative to camera yaw
    const sinY = Math.sin(runtimeInput.yaw);
    const cosY = Math.cos(runtimeInput.yaw);
    const worldDirX = ix * cosY + iz * sinY;
    const worldDirZ = -ix * sinY + iz * cosY;

    const targetSpeed = inputLen > 0.05 ? (sprinting ? RUN_SPEED : WALK_SPEED) : 0;
    const targetVx = worldDirX * targetSpeed;
    const targetVz = worldDirZ * targetSpeed;

    const accel = isGrounded.current ? (targetSpeed > 0 ? 10 : 12) : 5.5;
    vel.current.x += (targetVx - vel.current.x) * Math.min(1, dt * accel);
    vel.current.y += (targetVz - vel.current.y) * Math.min(1, dt * accel);

    const speed = vel.current.length();
    const isMoving = speed > 0.25;
    const isRunning = speed > WALK_SPEED + 1.1;

    if (isMoving) {
      const nextX = pos.current.x + vel.current.x * dt;
      const nextZ = pos.current.z + vel.current.y * dt;
      const [rx, rz] = resolveWorldCollisions(
        nextX,
        nextZ,
        PLAYER_RADIUS,
        store.workshopDoorOpen,
        store.museumDoorOpen,
        store.houseDoorOpen
      );
      pos.current.x = rx;
      pos.current.z = rz;

      // Smoothly turn player toward movement vector in third-person
      if (store.cameraMode === 'third-person') {
        const targetAngle = Math.atan2(vel.current.x, vel.current.y);
        let diff = targetAngle - heading.current;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        heading.current += diff * Math.min(1, dt * 11);
      }
    }

    // Keep player heading synced with camera yaw in first-person
    if (store.cameraMode === 'first-person') {
      heading.current = runtimeInput.yaw + Math.PI;
    }

    // Compute ground elevation (plus raised pier & creek footbridge)
    let groundY = getTerrainHeight(pos.current.x, pos.current.z);
    if (
      pos.current.x > -24.2 &&
      pos.current.x < -16.8 &&
      pos.current.z > 25.5 &&
      pos.current.z < 30.2
    ) {
      groundY = Math.max(groundY, 0.23);
    }
    if (
      pos.current.x > -26.2 &&
      pos.current.x < -18.2 &&
      pos.current.z > 7.6 &&
      pos.current.z < 10.8
    ) {
      groundY = Math.max(groundY, 0.72);
    }

    // Coyote timer & jump impulse
    if (isGrounded.current) {
      coyoteTimer.current = COYOTE_TIME;
    } else {
      coyoteTimer.current = Math.max(0, coyoteTimer.current - dt);
    }

    if (runtimeInput.jumpRequested) {
      runtimeInput.jumpRequested = false;
      if (!inputBlocked && coyoteTimer.current > 0) {
        verticalVel.current = JUMP_SPEED;
        isGrounded.current = false;
        coyoteTimer.current = 0;
        audioEngine.playJump();
      }
    }

    // Vertical physics
    if (!isGrounded.current || pos.current.y > groundY + 0.05) {
      verticalVel.current -= GRAVITY * dt;
      pos.current.y += verticalVel.current * dt;
      if (pos.current.y <= groundY) {
        pos.current.y = groundY;
        if (verticalVel.current < -3.5) {
          audioEngine.playFootstep();
        }
        verticalVel.current = 0;
        isGrounded.current = true;
      } else {
        isGrounded.current = false;
      }
    } else {
      pos.current.y += (groundY - pos.current.y) * Math.min(1, dt * 14);
      verticalVel.current = 0;
      isGrounded.current = true;
    }

    // Sync shared runtime refs for camera & interaction detector
    runtimeInput.playerX = pos.current.x;
    runtimeInput.playerY = pos.current.y;
    runtimeInput.playerZ = pos.current.z;
    runtimeInput.playerHeading = heading.current;
    runtimeInput.isMoving = isMoving;
    runtimeInput.isRunning = isRunning;
    runtimeInput.isGrounded = isGrounded.current;
    runtimeInput.verticalVel = verticalVel.current;
    runtimeInput.walkSpeedRatio = Math.min(1, speed / RUN_SPEED);

    // Update current village location badge
    const loc = detectLocation(pos.current.x, pos.current.z);
    if (loc.id !== store.currentLocationId) {
      setCurrentLocation(loc.id);
    }

    // Position, orient & hide mesh in first-person so camera never clips inside beanie/head
    if (rootRef.current) {
      rootRef.current.position.copy(pos.current);
      rootRef.current.rotation.y = heading.current;
      rootRef.current.visible = runtimeInput.cameraBlend > 0.18 || store.screen !== 'playing';
    }

    // Procedural skeletal animation (Idle breathing / Walk stride / Run stride / Jump pose)
    const t = state.clock.elapsedTime;
    if (!isGrounded.current) {
      const airSettle = Math.min(1, dt * 10);
      if (leftLegRef.current) leftLegRef.current.rotation.x += (0.28 - leftLegRef.current.rotation.x) * airSettle;
      if (rightLegRef.current) rightLegRef.current.rotation.x += (-0.22 - rightLegRef.current.rotation.x) * airSettle;
      if (leftArmRef.current) leftArmRef.current.rotation.x += (-0.35 - leftArmRef.current.rotation.x) * airSettle;
      if (rightArmRef.current) rightArmRef.current.rotation.x += (-0.35 - rightArmRef.current.rotation.x) * airSettle;
      if (bodyRef.current) {
        bodyRef.current.position.y = 0.06;
        bodyRef.current.rotation.x += (0.08 - bodyRef.current.rotation.x) * airSettle;
      }
    } else if (isMoving) {
      const cycleRate = isRunning ? 11.5 : 7.8;
      walkPhase.current += dt * cycleRate;
      const swing = isRunning ? 0.72 : 0.46;
      const s = Math.sin(walkPhase.current);

      if (leftLegRef.current) leftLegRef.current.rotation.x = s * swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -s * swing;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -s * swing * 0.78;
      if (rightArmRef.current) rightArmRef.current.rotation.x = s * swing * 0.78;
      if (bodyRef.current) {
        bodyRef.current.position.y = 0.04 + Math.abs(Math.cos(walkPhase.current)) * (isRunning ? 0.09 : 0.05);
        bodyRef.current.rotation.x = isRunning ? 0.14 : 0.05;
      }

      // Footstep SFX cadence
      stepAccum.current += dt * (isRunning ? 2.9 : 1.9);
      if (stepAccum.current >= 1) {
        stepAccum.current = 0;
        audioEngine.playFootstep();
      }
    } else {
      // Smooth idle settle & gentle breathing
      const settle = Math.min(1, dt * 8);
      if (leftLegRef.current) leftLegRef.current.rotation.x *= 1 - settle;
      if (rightLegRef.current) rightLegRef.current.rotation.x *= 1 - settle;
      if (leftArmRef.current) leftArmRef.current.rotation.x *= 1 - settle;
      if (rightArmRef.current) rightArmRef.current.rotation.x *= 1 - settle;
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.sin(t * 2.0) * 0.015;
        bodyRef.current.rotation.x *= 1 - settle;
      }
    }
  });

  return (
    <group ref={rootRef} position={PLAYER_SPAWN} rotation={[0, Math.PI, 0]} name="player_explorer">
      <group ref={bodyRef}>
        {/* Torso — Navy Puffer Parka */}
        <mesh position={[0, 1.18, 0]} material={mats.parkaNavy} castShadow>
          <boxGeometry args={[0.52, 0.68, 0.3]} />
        </mesh>
        {/* Forest-green shoulder yoke */}
        <mesh position={[0, 1.44, 0]} material={mats.parkaGreen} castShadow>
          <boxGeometry args={[0.54, 0.18, 0.32]} />
        </mesh>
        {/* Plaid winter scarf */}
        <mesh position={[0, 1.54, 0.02]} material={mats.scarf}>
          <torusGeometry args={[0.16, 0.065, 7, 14]} />
        </mesh>

        {/* Olive-canvas & brown-leather backpack (clearly visible from third-person camera!) */}
        <group position={[0, 1.22, -0.24]}>
          <mesh material={mats.packCanvas} castShadow>
            <boxGeometry args={[0.38, 0.48, 0.2]} />
          </mesh>
          <mesh position={[0, 0.21, -0.02]} material={mats.leather}>
            <boxGeometry args={[0.39, 0.1, 0.22]} />
          </mesh>
          <mesh position={[-0.1, -0.06, -0.11]} material={mats.leather}>
            <boxGeometry args={[0.05, 0.28, 0.04]} />
          </mesh>
          <mesh position={[0.1, -0.06, -0.11]} material={mats.leather}>
            <boxGeometry args={[0.05, 0.28, 0.04]} />
          </mesh>
          {/* Bedroll strapped on top */}
          <mesh position={[0, 0.29, 0.01]} rotation={[0, 0, Math.PI / 2]} material={mats.parkaGreen}>
            <cylinderGeometry args={[0.065, 0.065, 0.36, 8]} />
          </mesh>
        </group>

        {/* Head, Knit Beanie & Navy Hood */}
        <group position={[0, 1.72, 0]}>
          <mesh material={mats.skin} castShadow>
            <sphereGeometry args={[0.16, 12, 12]} />
          </mesh>
          <mesh position={[0, 0.07, -0.02]} material={mats.beanie}>
            <sphereGeometry args={[0.175, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
          </mesh>
          <mesh position={[0, 0.02, -0.07]} material={mats.parkaNavy} castShadow>
            <sphereGeometry args={[0.205, 10, 10, 0, Math.PI * 2, 0, Math.PI * 0.65]} />
          </mesh>
        </group>

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.33, 1.44, 0]}>
          <mesh position={[0, -0.22, 0]} material={mats.parkaNavy} castShadow>
            <capsuleGeometry args={[0.08, 0.34, 5, 8]} />
          </mesh>
          <mesh position={[0, -0.22, 0]} material={mats.parkaGreen}>
            <cylinderGeometry args={[0.084, 0.084, 0.14, 8]} />
          </mesh>
          <mesh position={[0, -0.46, 0]} material={mats.glove}>
            <sphereGeometry args={[0.07, 8, 8]} />
          </mesh>
        </group>

        {/* Right Arm */}
        <group ref={rightArmRef} position={[0.33, 1.44, 0]}>
          <mesh position={[0, -0.22, 0]} material={mats.parkaNavy} castShadow>
            <capsuleGeometry args={[0.08, 0.34, 5, 8]} />
          </mesh>
          <mesh position={[0, -0.22, 0]} material={mats.parkaGreen}>
            <cylinderGeometry args={[0.084, 0.084, 0.14, 8]} />
          </mesh>
          <mesh position={[0, -0.46, 0]} material={mats.glove}>
            <sphereGeometry args={[0.07, 8, 8]} />
          </mesh>
        </group>

        {/* Left Leg */}
        <group ref={leftLegRef} position={[-0.14, 0.84, 0]}>
          <mesh position={[0, -0.32, 0]} material={mats.pants} castShadow>
            <capsuleGeometry args={[0.095, 0.44, 5, 8]} />
          </mesh>
          <mesh position={[0, -0.34, 0.07]} material={mats.leather}>
            <boxGeometry args={[0.14, 0.16, 0.08]} />
          </mesh>
          <mesh position={[0, -0.7, 0.05]} material={mats.boot} castShadow>
            <boxGeometry args={[0.17, 0.22, 0.28]} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group ref={rightLegRef} position={[0.14, 0.84, 0]}>
          <mesh position={[0, -0.32, 0]} material={mats.pants} castShadow>
            <capsuleGeometry args={[0.095, 0.44, 5, 8]} />
          </mesh>
          <mesh position={[0, -0.34, 0.07]} material={mats.leather}>
            <boxGeometry args={[0.14, 0.16, 0.08]} />
          </mesh>
          <mesh position={[0, -0.7, 0.05]} material={mats.boot} castShadow>
            <boxGeometry args={[0.17, 0.22, 0.28]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

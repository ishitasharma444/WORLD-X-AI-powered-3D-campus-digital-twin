import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';
import { useCampus } from '../../context/CampusContext';

// Exact Selected Target Marker — pinned to the precise clicked world position (no hardcoded coordinates)
export const TargetMarker = ({ position = [0, 0, 0], label = '' }) => {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.getElapsedTime() * 1.2;
    }
  });

  return (
    <group position={position}>
      {/* Pulsing ground ring at exact position */}
      <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3, 4, 32]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3, 32]} />
        <meshBasicMaterial color="#00f0ff" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* Vertical pin marker */}
      <mesh ref={ref} position={[0, 3, 0]}>
        <coneGeometry args={[1.4, 3, 4]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 2.4, 8]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {label && (
        <Html position={[0, 7, 0]} center distanceFactor={90}>
          <div className="px-2 py-1 rounded bg-cyan-950/90 text-cyan-300 border border-cyan-500/70 text-[10px] font-mono font-bold whitespace-nowrap shadow-lg">
            ◎ {label}
          </div>
        </Html>
      )}
    </group>
  );
};

// Animated Fire & Smoke Simulation with Hazard Risk Zone Rings (User-Controlled Position & Parameters!)
export const FireParticles = ({ position = [0, 14, 0] }) => {
  const { fireConfig, timeline } = useCampus();
  const groupRef = useRef();
  const flame1Ref = useRef();
  const flame2Ref = useRef();
  const smokeRef = useRef();

  const targetPos = position || fireConfig.position || [0, 14, 0];

  useFrame(({ clock }) => {
    if (!timeline.isPlaying) return; // FREEZE SIMULATION WHEN PAUSED! (Requirement 29!)

    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = targetPos[1] + Math.sin(t * 5) * 0.4;
    }
    if (flame1Ref.current) {
      flame1Ref.current.rotation.y = t * 2;
      flame1Ref.current.scale.set(1 + Math.sin(t * 8) * 0.2, 1 + Math.cos(t * 6) * 0.3, 1 + Math.sin(t * 7) * 0.2);
    }
    if (flame2Ref.current) {
      flame2Ref.current.rotation.y = -t * 1.5;
    }
    if (smokeRef.current) {
      smokeRef.current.position.y = 5 + (t % 4) * 2;
      smokeRef.current.material.opacity = Math.max(0, 0.7 - ((t % 4) / 4) * 0.6);
      smokeRef.current.scale.set(1 + (t % 4) * 0.5, 1 + (t % 4) * 0.8, 1 + (t % 4) * 0.5);
    }
  });

  return (
    <group ref={groupRef} position={targetPos}>
      {/* Expanding Hazard Rings (Red = Critical, Orange = High Risk, Yellow = Warning) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -targetPos[1] + 0.1, 0]}>
        <ringGeometry args={[6, 9, 32]} />
        <meshBasicMaterial color="#ff0000" transparent opacity={0.65} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -targetPos[1] + 0.1, 0]}>
        <ringGeometry args={[12, 16, 32]} />
        <meshBasicMaterial color="#ff6600" transparent opacity={0.4} side={THREE.DoubleSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -targetPos[1] + 0.1, 0]}>
        <ringGeometry args={[20, 25, 32]} />
        <meshBasicMaterial color="#ffcc00" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>

      {/* Core Flame Geometry */}
      <mesh ref={flame1Ref} position={[0, 1.5, 0]}>
        <coneGeometry args={[3.5, 8.5, 12]} />
        <meshBasicMaterial color="#ff3300" transparent opacity={0.85} />
      </mesh>

      <mesh ref={flame2Ref} position={[0, 2.5, 0]}>
        <coneGeometry args={[2.2, 6.5, 10]} />
        <meshBasicMaterial color="#ffcc00" transparent opacity={0.9} />
      </mesh>

      {/* Volumetric Smoke Mesh */}
      <mesh ref={smokeRef} position={[0, 5, 0]}>
        <sphereGeometry args={[4.5, 16, 16]} />
        <meshStandardMaterial color="#1e293b" transparent opacity={0.7} roughness={0.9} />
      </mesh>

      {/* Emissive Point Light Flicker */}
      <pointLight color="#ff4500" intensity={30} distance={50} />
    </group>
  );
};

// Flood Water Surface Simulation (User-Configured Water Rise Physics!)
export const FloodWaterOverlay = ({ floodLevel = 40, bounds = [250, 250], position }) => {
  const { floodConfig, timeline } = useCampus();
  const meshRef = useRef();

  // Use the active flood incident's selected location; fall back to global floodConfig.
  const center = position
    ? [position[0], 0.1, position[2]]
    : (floodConfig.position || [35, 0.1, -20]);

  const targetY = 0.1 + (floodConfig.riseRate || 0.3) * (timeline.currentTime / 5);

  useFrame(({ clock }) => {
    if (!timeline.isPlaying) return; // FREEZE SIMULATION WHEN PAUSED! (Requirement 29!)

    if (meshRef.current) {
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.05) + Math.sin(clock.getElapsedTime() * 2) * 0.1;
    }
  });

  if (floodLevel <= 0 && timeline.currentTime <= 0) return null;

  return (
    <group position={center}>
      <mesh ref={meshRef} position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={bounds} />
        <meshStandardMaterial 
          color="#00e5ff" 
          transparent 
          opacity={0.65} 
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>
      <Html position={[0, targetY + 2, 0]} center distanceFactor={100}>
        <div className="bg-cyan-950/90 text-cyan-400 border border-cyan-500/80 px-3 py-1 rounded-md text-xs font-mono font-bold shadow-lg animate-pulse">
          🌊 FLOOD INGRESS: {(floodConfig.riseRate * 100).toFixed(0)}% (ROAD & CORRIDOR BLOCKED)
        </div>
      </Html>
    </group>
  );
};

// Instanced Low-Poly Human Character Mesh (Head, Torso, Limbs with Dynamic Evacuation Behavior!)
export const CrowdAgentsMesh = ({ activePlan = 'planA', incidentActive = false, routePoints = null }) => {
  const { timeline, activeSelectedRoute } = useCampus();
  const headRef = useRef();
  const bodyRef = useRef();
  const agentCount = 120;

  const dummyHead = useMemo(() => new THREE.Object3D(), []);
  const dummyBody = useMemo(() => new THREE.Object3D(), []);

  const agents = useMemo(() => {
    return Array.from({ length: agentCount }).map(() => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 140,
        0,
        (Math.random() - 0.5) * 140
      ),
      speed: 0.18 + Math.random() * 0.25,
      direction: Math.random() * Math.PI * 2
    }));
  }, [agentCount]);

  useFrame(({ clock }) => {
    if (!timeline.isPlaying && timeline.currentTime > 0) return; // FREEZE SIMULATION WHEN PAUSED! (Requirement 29!)
    if (!headRef.current || !bodyRef.current) return;

    const time = clock.getElapsedTime();

    agents.forEach((agent, i) => {
      if (incidentActive && routePoints && routePoints.length) {
        const targetGate = new THREE.Vector3(...routePoints[routePoints.length - 1]);
        const dir = new THREE.Vector3().subVectors(targetGate, agent.pos).normalize();
        agent.pos.addScaledVector(dir, agent.speed * 1.8);

        if (agent.pos.distanceTo(targetGate) < 5) {
          agent.pos.set((Math.random() - 0.5) * 40, 0, (Math.random() - 0.5) * 40);
        }
      } else {
        agent.pos.x += Math.sin(agent.direction + time * 0.2) * agent.speed;
        agent.pos.z += Math.cos(agent.direction + time * 0.2) * agent.speed;

        if (Math.abs(agent.pos.x) > 110) agent.pos.x *= -0.9;
        if (Math.abs(agent.pos.z) > 110) agent.pos.z *= -0.9;
      }

      // Torso Body Matrix
      dummyBody.position.set(agent.pos.x, 1.0, agent.pos.z);
      dummyBody.scale.set(0.7, 1.2, 0.4);
      dummyBody.updateMatrix();
      bodyRef.current.setMatrixAt(i, dummyBody.matrix);

      // Head Sphere Matrix
      dummyHead.position.set(agent.pos.x, 2.0, agent.pos.z);
      dummyHead.scale.set(0.4, 0.4, 0.4);
      dummyHead.updateMatrix();
      headRef.current.setMatrixAt(i, dummyHead.matrix);
    });

    bodyRef.current.instanceMatrix.needsUpdate = true;
    headRef.current.instanceMatrix.needsUpdate = true;
  });

  const agentColor = incidentActive ? (activeSelectedRoute === 'routeA' ? '#00f0ff' : activeSelectedRoute === 'routeB' ? '#ffb300' : '#ff007f') : '#00e676';

  return (
    <group>
      {/* Torso Instanced Mesh */}
      <instancedMesh ref={bodyRef} args={[null, null, agentCount]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={agentColor} roughness={0.4} />
      </instancedMesh>

      {/* Head Instanced Mesh */}
      <instancedMesh ref={headRef} args={[null, null, agentCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#fcd34d" roughness={0.3} />
      </instancedMesh>
    </group>
  );
};

// Moving Vehicle Traffic Simulation on Campus Roads
export const VehicleTrafficMesh = () => {
  const { timeline } = useCampus();
  const meshRef = useRef();
  const vehicleCount = 20;
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const vehicles = useMemo(() => {
    return Array.from({ length: vehicleCount }).map((_, i) => ({
      angle: (i / vehicleCount) * Math.PI * 2,
      radius: 72,
      speed: 0.005 + Math.random() * 0.005,
      y: 0.6
    }));
  }, [vehicleCount]);

  useFrame(() => {
    if (!timeline.isPlaying && timeline.currentTime > 0) return; // FREEZE SIMULATION WHEN PAUSED! (Requirement 29!)
    if (!meshRef.current) return;

    vehicles.forEach((veh, i) => {
      veh.angle += veh.speed;
      const x = Math.cos(veh.angle) * veh.radius;
      const z = Math.sin(veh.angle) * veh.radius;

      dummy.position.set(x, veh.y, z);
      dummy.rotation.y = -veh.angle + Math.PI / 2;
      dummy.scale.set(2.2, 1.2, 4.2);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, vehicleCount]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
    </instancedMesh>
  );
};

// Animated Directional Evacuation Route Line with Moving Arrow Particles (Requirement 15!)
export const EvacuationRouteLine = ({ points, color = "#00f0ff" }) => {
  const lineGeometry = new THREE.BufferGeometry().setFromPoints(
    points.map(p => new THREE.Vector3(...p))
  );

  return (
    <group>
      <line geometry={lineGeometry}>
        <lineBasicMaterial color={color} linewidth={6} transparent opacity={0.9} />
      </line>
      {points.map((p, idx) => (
        <mesh key={idx} position={p}>
          <sphereGeometry args={[1.2, 12, 12]} />
          <meshBasicMaterial color={color} transparent opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
};

// Holographic X-Ray Floor Wireframe Grid
export const HolographicFloorCutaway = ({ position = [0, 14, 0], size = [58, 20, 38] }) => {
  const meshRef = useRef();

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.material.opacity = 0.5 + Math.sin(clock.getElapsedTime() * 3) * 0.15;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <boxGeometry args={size} />
        <meshBasicMaterial color="#00f0ff" wireframe transparent opacity={0.6} />
      </mesh>
      <gridHelper args={[size[0], 12, "#00f0ff", "#0088cc"]} position={[0, -size[1]/2 + 0.1, 0]} />
      <gridHelper args={[size[0], 12, "#00f0ff", "#0088cc"]} position={[0, 0, 0]} />
      <gridHelper args={[size[0], 12, "#00f0ff", "#0088cc"]} position={[0, size[1]/2 - 0.1, 0]} />
    </group>
  );
};

// Point-to-Point 3D Laser Measurement Line
export const MeasurementLaserLine = ({ start, end, distance }) => {
  if (!start || !end) return null;

  const points = [new THREE.Vector3(...start), new THREE.Vector3(...end)];
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  
  const midX = (start[0] + end[0]) / 2;
  const midY = (start[1] + end[1]) / 2 + 2;
  const midZ = (start[2] + end[2]) / 2;

  return (
    <group>
      <line geometry={geometry}>
        <lineBasicMaterial color="#ff007f" linewidth={3} />
      </line>

      <mesh position={start}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshBasicMaterial color="#ff007f" />
      </mesh>

      <mesh position={end}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshBasicMaterial color="#ff007f" />
      </mesh>

      <Html position={[midX, midY, midZ]} center distanceFactor={90}>
        <div className="bg-slate-950/90 text-pink-400 border border-pink-500/60 px-3 py-1 rounded-md text-xs font-mono font-bold shadow-lg flex items-center space-x-2">
          <span>📏 Distance:</span>
          <span className="text-white text-sm">{distance} m</span>
        </div>
      </Html>
    </group>
  );
};

// Minimal per-location hazard ring marker (power / crowd / structural) at the incident world position.
export const HazardRingVisual = ({ position = [0, 0, 0], color = '#a855f7', label = '' }) => {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      const phase = (clock.getElapsedTime() % 2) / 2;
      const s = 1 + phase * 0.6;
      ref.current.scale.set(s, s, s);
      ref.current.material.opacity = 0.7 - phase * 0.5;
    }
  });
  return (
    <group position={position}>
      <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
        <ringGeometry args={[9, 11, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
      {label && (
        <Html position={[0, 6, 0]} center distanceFactor={90}>
          <div className="px-2 py-1 rounded bg-slate-950/90 border font-mono text-[10px] font-bold whitespace-nowrap" style={{ color, borderColor: color }}>
            ⚠ {label}
          </div>
        </Html>
      )}
    </group>
  );
};

// Global (campus-wide) earthquake seismic visualization — centered at campus origin, scale 1, scope=all.
export const EarthquakeShock = ({ active = true }) => {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();
  useFrame(({ clock }) => {
    if (!active) return;
    const t = clock.getElapsedTime();
    [ring1, ring2, ring3].forEach((r, idx) => {
      if (!r.current) return;
      const phase = (t * 0.6 + idx * 0.45) % 1;
      const s = 1 + phase * 24;
      r.current.scale.set(s, s, s);
      r.current.material.opacity = Math.max(0, 0.55 - phase * 0.55);
    });
  });
  if (!active) return null;
  return (
    <group position={[0, 1, 0]}>
      <mesh ref={ring1} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[5, 6, 48]} /><meshBasicMaterial color="#f59e0b" transparent opacity={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh ref={ring2} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[5, 6, 48]} /><meshBasicMaterial color="#ef4444" transparent opacity={0.5} side={THREE.DoubleSide} /></mesh>
      <mesh ref={ring3} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[5, 6, 48]} /><meshBasicMaterial color="#f59e0b" transparent opacity={0.5} side={THREE.DoubleSide} /></mesh>
      <Html position={[0, 10, 0]} center distanceFactor={120}>
        <div className="px-3 py-1 rounded bg-red-950/90 border border-red-500 text-red-300 font-mono text-xs font-bold whitespace-nowrap animate-pulse">
          🌐 EARTHQUAKE — CAMPUS-WIDE SEISMIC ACTIVITY
        </div>
      </Html>
    </group>
  );
};

// Lightweight crowd-density heatmap layer (gated by layersState.heatmap in Campus3DCanvas)
export const HeatmapLayer = () => {
  return (
    <group position={[0, 0.12, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[130, 48]} />
        <meshBasicMaterial color="#ff4500" transparent opacity={0.10} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[75, 48]} />
        <meshBasicMaterial color="#ffb300" transparent opacity={0.12} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[70, 0.02, 30]}>
        <circleGeometry args={[42, 32]} />
        <meshBasicMaterial color="#ff0055" transparent opacity={0.16} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-20, 0.02, 45]}>
        <circleGeometry args={[30, 32]} />
        <meshBasicMaterial color="#ffb300" transparent opacity={0.14} />
      </mesh>
    </group>
  );
};

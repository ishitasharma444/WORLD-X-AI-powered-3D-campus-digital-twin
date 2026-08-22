import React, { useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { BUILDINGS_DATA, PARKING_LOTS } from '../../data/nsutCampusData';
import { SpatialTextMarker } from './SpatialTextMarker';
import { HolographicFloorCutaway } from './SpatialEffects';

// Phase 1 feature flag: render the new NSUT environment GLBs (ground / roads /
// walkways / green / plaza / trees / assembly) instead of the procedural ones.
// Set to false to INSTANTLY restore the old procedural environment (rollback).
const USE_NSUT_ENV = true;

// Phase 2 feature flag: render the 4 verified NSUT building GLBs instead of the
// procedural boxes. Set to false to INSTANTLY restore procedural buildings.
const USE_NSUT_BUILDING_GLB = true;

// Phase: render the NSUT Campus Gate GLB at the existing Main Gate 1 position.
// Set to false to restore the procedural gate pillars. Does NOT touch gate IDs,
// gatesState, gate coordinates, routeValidity, or routing.
const USE_NSUT_GATE_GLB = true;

// Phase: render mapped interior GLBs, but ONLY when the corresponding building is
// selected (existing selection state). Not permanently visible. Set false to disable.
// DISABLED: interior GLB asset files are missing from public/NSUT_3D_ASSETS/buildings/,
// causing a load failure (black screen) on building click. Re-enable after copying assets.
const USE_NSUT_INTERIOR_GLB = false;

// Building id -> interior GLB (only buildings with a verified interior asset).
const BUILDING_INTERIOR_FILE = {
  central_library: 'NSUT_Library_Interior.glb',
  sac_auditorium: 'NSUT_Auditorium_Interior.glb',
  main_academic: 'NSUT_Classroom_Interior.glb',
};

const BUILD_BASE = '/NSUT_3D_ASSETS/buildings';
const BUILDING_GLB_FILE = {
  academic_block: 'NSUT_AcademicBlock.glb',
  admin_block: 'NSUT_AdminBlock.glb',
  central_library: 'NSUT_CentralLibrary.glb',
  auditorium: 'NSUT_Auditorium.glb',
};

// Reusable GLB building renderer. Positioned at the EXISTING WORLD-X
// BUILDINGS_DATA coordinate (source of truth). Reuses the existing selection
// architecture (selectBuilding / selectRoom / setSelectedTarget) — no new
// selection state is introduced. Room interaction overlays are kept as
// invisible-but-clickable meshes so room/floor selection keeps working.
const NsutBuildingGLB = ({
  buildingData, assetId, labelY, subtitle,
  selectedBuilding, selectedRoom, hoveredRoom,
  xrayMode, activeFloorLevel, wireframeOnly,
  selectBuilding, selectRoom, setHoveredRoom,
}) => {
  const { scene } = useGLTF(`${BUILD_BASE}/${BUILDING_GLB_FILE[assetId]}`);
  const isSel = selectedBuilding?.id === buildingData.id;
  const originalMaterials = useRef(new Map());

  useEffect(() => {
    if (!scene) return;
    if (xrayMode) {
      scene.traverse((child) => {
        if (child.isMesh) {
          if (!originalMaterials.current.has(child.uuid)) {
            originalMaterials.current.set(child.uuid, {
              material: child.material,
              transparent: child.material.transparent,
              opacity: child.material.opacity,
              wireframe: child.material.wireframe,
            });
          }
          const mat = child.material.clone ? child.material.clone() : child.material;
          mat.transparent = true;
          mat.opacity = 0.18;
          mat.wireframe = true;
          child.material = mat;
        }
      });
    } else {
      scene.traverse((child) => {
        if (child.isMesh && originalMaterials.current.has(child.uuid)) {
          const orig = originalMaterials.current.get(child.uuid);
          child.material = orig.material;
        }
      });
      originalMaterials.current.clear();
    }
  }, [xrayMode, scene]);

  return (
    <group
      position={buildingData.position}
      onClick={(e) => { e.stopPropagation(); selectBuilding(buildingData); }}
    >
      <primitive object={scene} />

      {/* Interior GLB: shown only when this building is selected (existing selection state).
          Never permanently visible; gated by USE_NSUT_INTERIOR_GLB. No new selection/camera mode. */}
      {USE_NSUT_INTERIOR_GLB && BUILDING_INTERIOR_FILE[buildingData.id] && isSel && (
        <InteriorGLB file={`${BUILD_BASE}/${BUILDING_INTERIOR_FILE[buildingData.id]}`} />
      )}

      {/* Room interaction overlays (invisible, still clickable) — preserves room selection */}
      {(buildingData.rooms || []).map((room) => {
        const isRoomSel = selectedRoom?.id === room.id;
        const isRoomHov = hoveredRoom?.id === room.id;
        return (
          <mesh
            key={room.id}
            position={room.pos}
            onClick={(e) => { e.stopPropagation(); selectRoom(room, buildingData); }}
            onPointerOver={(e) => { e.stopPropagation(); setHoveredRoom(room); }}
            onPointerOut={() => setHoveredRoom(null)}
          >
            <boxGeometry args={[12, 3.5, 10]} />
            <meshStandardMaterial
              color={isRoomSel ? '#00f0ff' : isRoomHov ? '#ff007f' : '#1e293b'}
              emissive={isRoomSel ? '#00f0ff' : isRoomHov ? '#ff007f' : '#000000'}
              emissiveIntensity={0.6}
              transparent
              opacity={isRoomSel ? 0.5 : isRoomHov ? 0.35 : 0.0}
              depthWrite={false}
            />
          </mesh>
        );
      })}

      {/* Main Academic Block: preserve floor slabs, interior props, holographic cutaway */}
      {buildingData.id === 'main_academic' && (
        <>
          {[4.8, 9.6, 14.4, 19.2].map((yHeight, idx) => (
            <mesh key={idx} position={[0, yHeight, 0]}>
              <boxGeometry args={[60.6, 0.4, 40.6]} />
              <meshBasicMaterial color={activeFloorLevel === (idx + 1) ? '#00f0ff' : '#c8102e'} transparent opacity={0.8} />
            </mesh>
          ))}

          {(xrayMode || isSel || activeFloorLevel !== null) && (
            <group>
              <group position={[12, 9, -8]}>
                <mesh position={[0, 1.5, -4]}><boxGeometry args={[8, 2, 0.2]} /><meshStandardMaterial color="#ffffff" /></mesh>
                {[-2, 0, 2].map((z, i) => (
                  <mesh key={i} position={[0, 0.5, z]}><boxGeometry args={[6, 0.8, 1.2]} /><meshStandardMaterial color="#78350f" /></mesh>
                ))}
              </group>
              <group position={[0, 14, 0]}>
                <mesh position={[-3, 0.6, 0]}><boxGeometry args={[2, 1.2, 8]} /><meshStandardMaterial color="#334155" /></mesh>
                <mesh position={[3, 0.6, 0]}><boxGeometry args={[2, 1.2, 8]} /><meshStandardMaterial color="#334155" /></mesh>
                <mesh position={[0, 1.5, 0]}><boxGeometry args={[1.5, 2.5, 1.5]} /><meshStandardMaterial color="#00f0ff" wireframe /></mesh>
              </group>
            </group>
          )}

          {(xrayMode || isSel) && (
            <HolographicFloorCutaway position={[0, 14, 0]} size={[62, 26, 42]} />
          )}
        </>
      )}

      <SpatialTextMarker
        position={[0, labelY, 0]}
        title={buildingData.name}
        subtitle={subtitle}
        status="Operational"
        selected={isSel}
      />
    </group>
  );
};

Object.values(BUILDING_GLB_FILE).forEach((f) => useGLTF.preload(`${BUILD_BASE}/${f}`));

// NSUT Campus Gate GLB — placed at the existing Main Gate 1 world position.
const NsutGateGLB = () => {
  const { scene } = useGLTF(`${BUILD_BASE}/NSUT_CampusGate.glb`);
  return <primitive object={scene} />;
};
useGLTF.preload(`${BUILD_BASE}/NSUT_CampusGate.glb`);

// NSUT interior GLB — rendered as a child of the selected building group (at the building's
// existing BUILDINGS_DATA position). Visibility is controlled by the parent condition.
const InteriorGLB = ({ file }) => {
  const { scene } = useGLTF(file);
  return <primitive object={scene} />;
};
Object.values(BUILDING_INTERIOR_FILE).forEach((f) => useGLTF.preload(`${BUILD_BASE}/${f}`));

const ENV_BASE = '/NSUT_3D_ASSETS/environment';
const ENV_GLBS = [
  'NSUT_CampusGround.glb',
  'NSUT_Roads.glb',
  'NSUT_Walkways.glb',
  'NSUT_GreenAreas.glb',
  'NSUT_Plaza.glb',
  'NSUT_Trees.glb',
  'NSUT_AssemblyArea.glb',
];

// All environment GLBs use origin [0,0,0], recommendedScale 1.0, rotation [0,0,0]
// (per ASSET_MANIFEST.json), so they drop in at the current world origin.
// NOTE: NSUT_Trees.glb is a SINGLE reusable prototype tree (manifest: "for GPU
// instancing"), so it must be cloned across campus groves rather than placed once.
const TREE_GROVES = [
  [-40, 0, 40], [40, 0, -40],
  [-90, 0, 40], [90, 0, -40],
  [-20, 0, 40], [20, 0, -40],
];

const TreeField = () => {
  const { scene } = useGLTF(`${ENV_BASE}/NSUT_Trees.glb`);
  return (
    <group>
      {TREE_GROVES.map((p, i) => (
        <primitive key={i} object={scene.clone()} position={p} />
      ))}
    </group>
  );
};

const EnvironmentGLB = ({ file }) => {
  const { scene } = useGLTF(file);
  return <primitive object={scene} />;
};

const NsutEnvironmentGLB = () => (
  <group>
    {ENV_GLBS.map((f) => (
      f === 'NSUT_Trees.glb'
        ? <TreeField key={f} />
        : <EnvironmentGLB key={f} file={`${ENV_BASE}/${f}`} />
    ))}
  </group>
);

ENV_GLBS.forEach((f) => useGLTF.preload(`${ENV_BASE}/${f}`));

const selectGround = (setSelectedTarget, e) => {
  e.stopPropagation();
  if (setSelectedTarget) {
    setSelectedTarget({
      entityId: 'campus_ground',
      buildingId: null,
      floorId: null,
      roomId: null,
      semanticName: 'Campus Ground',
      worldPosition: [e.point.x, e.point.y, e.point.z],
      source: '3d_click'
    });
  }
};

export const NSUTBuildings = ({
  selectedBuilding,
  selectBuilding,
  selectedRoom,
  selectRoom,
  hoveredRoom,
  setHoveredRoom,
  xrayMode,
  wireframeOnly,
  activeFloorLevel,
  gatesState,
  toggleGateStatus,
  parkingState,
  roadState,
  setSelectedTarget,
  onContextMenu
}) => {
  return (
    <group onContextMenu={onContextMenu}>
      {USE_NSUT_ENV ? (
        <NsutEnvironmentGLB />
      ) : (
        <>
          {/* GROUND PLANE & NSUT RADIAL ROAD NETWORK (procedural fallback) */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow
            onClick={(e) => selectGround(setSelectedTarget, e)}
          >
            <planeGeometry args={[450, 450]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>

          {/* Campus Radial Ring Road 1 */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
            <ringGeometry args={[65, 80, 48]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} wireframe={wireframeOnly} />
          </mesh>

          {/* Main Entrance Radial Avenue (to Main Gate 1) */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 55]}>
            <planeGeometry args={[18, 110]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} wireframe={wireframeOnly} />
          </mesh>

          {/* East Access Road (to Gate 2) */}
          <mesh rotation={[-Math.PI / 2, 0, Math.PI / 4]} position={[50, 0.02, 20]}>
            <planeGeometry args={[14, 120]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} wireframe={wireframeOnly} />
          </mesh>

          {/* Radial Road 2 (Library Access Road) */}
          <mesh rotation={[-Math.PI / 2, 0, -Math.PI / 6]} position={[30, 0.02, -20]}>
            <planeGeometry args={[12, 60]} />
            <meshStandardMaterial color={roadState[2]?.status === 'BLOCKED' ? '#451a03' : '#1e293b'} roughness={0.6} />
          </mesh>

          {/* Central Lawn & Water Fountain Pond */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
            <circleGeometry args={[22, 32]} />
            <meshStandardMaterial color="#064e3b" roughness={0.8} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
            <circleGeometry args={[10, 32]} />
            <meshStandardMaterial color="#00f0ff" transparent opacity={0.6} roughness={0.1} />
          </mesh>
        </>
      )}

      {/* Physical Road Barrier on Radial Road 2 (dynamic, preserved in both modes) */}
      <group position={[35, 1, -20]}>
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[12, 0.8, 0.8]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[-5, 0.5, 0]}><cylinderGeometry args={[0.3, 0.3, 1.5, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[5, 0.5, 0]}><cylinderGeometry args={[0.3, 0.3, 1.5, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
      </group>

      {/* Invisible pick plane so campus-ground selection works over the GLB ground */}
      {USE_NSUT_ENV && (
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0, 0]}
          onClick={(e) => selectGround(setSelectedTarget, e)}
        >
          <planeGeometry args={[450, 450]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}

      {/* ---------------- 3D PARKING LOTS (PARKING A & PARKING B) ---------------- */}
      {(parkingState || PARKING_LOTS).map((lot) => {
        const isOverflow = lot.status === 'OVERFLOW';
        const isHigh = lot.status === 'HIGH';

        return (
          <group key={lot.id} position={lot.position}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
              <planeGeometry args={lot.size} />
              <meshStandardMaterial 
                color={isOverflow ? '#450a0a' : isHigh ? '#422006' : '#0f172a'} 
                roughness={0.7} 
              />
            </mesh>

            <mesh position={[0, 0.4, 0]}>
              <boxGeometry args={[lot.size[0] + 0.6, 0.6, lot.size[1] + 0.6]} />
              <meshBasicMaterial 
                color={isOverflow ? '#ff0055' : isHigh ? '#ffb300' : '#00e676'} 
                wireframe 
              />
            </mesh>

            {lot.slots.map((slot, idx) => (
              <group key={slot.id} position={[slot.pos[0] - lot.position[0], 0.4, slot.pos[2] - lot.position[2]]}>
                <mesh rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[2.8, 5.5]} />
                  <meshBasicMaterial color="#ffffff" transparent opacity={0.3} wireframe />
                </mesh>
                {(slot.occupied || isOverflow) && (
                  <mesh position={[0, 0.8, 0]}>
                    <boxGeometry args={[2.2, 1.4, 4.4]} />
                    <meshStandardMaterial 
                      color={idx % 3 === 0 ? '#38bdf8' : idx % 3 === 1 ? '#f43f5e' : '#94a3b8'} 
                      metalness={0.7}
                    />
                  </mesh>
                )}
              </group>
            ))}

            <SpatialTextMarker 
              position={[0, 6, 0]} 
              title={lot.name} 
              subtitle={`Occupancy: ${lot.occupied}/${lot.capacity} (${lot.status})`} 
              status={isOverflow ? 'Overflow' : 'Operational'}
            />
          </group>
        );
      })}

      {/* ---------------- 3D BUILDINGS & INTERIOR RECOGNIZABLE PROPS ---------------- */}

      {/* PHASE 2: 4 buildings with verified NSUT GLBs (flagged). Procedural fallback preserved below. */}
      {USE_NSUT_BUILDING_GLB ? (
        <>
          <NsutBuildingGLB buildingData={BUILDINGS_DATA[0]} assetId="academic_block" labelY={28} subtitle="G+4 | CS, EC, EE Labs | Occupancy 78%" selectedBuilding={selectedBuilding} selectedRoom={selectedRoom} hoveredRoom={hoveredRoom} xrayMode={xrayMode} activeFloorLevel={activeFloorLevel} wireframeOnly={wireframeOnly} selectBuilding={selectBuilding} selectRoom={selectRoom} setHoveredRoom={setHoveredRoom} />
          <NsutBuildingGLB buildingData={BUILDINGS_DATA[1]} assetId="admin_block" labelY={24} subtitle="G+3 | VC Secretariat | Senate" selectedBuilding={selectedBuilding} selectedRoom={selectedRoom} hoveredRoom={hoveredRoom} xrayMode={xrayMode} activeFloorLevel={activeFloorLevel} wireframeOnly={wireframeOnly} selectBuilding={selectBuilding} selectRoom={selectRoom} setHoveredRoom={setHoveredRoom} />
          <NsutBuildingGLB buildingData={BUILDINGS_DATA[2]} assetId="central_library" labelY={24} subtitle="4 Floors | 100k+ Digital Volumes" selectedBuilding={selectedBuilding} selectedRoom={selectedRoom} hoveredRoom={hoveredRoom} xrayMode={xrayMode} activeFloorLevel={activeFloorLevel} wireframeOnly={wireframeOnly} selectBuilding={selectBuilding} selectRoom={selectRoom} setHoveredRoom={setHoveredRoom} />
          <NsutBuildingGLB buildingData={BUILDINGS_DATA[3]} assetId="auditorium" labelY={30} subtitle="2,500 Seats | Moksha Fest Venue" selectedBuilding={selectedBuilding} selectedRoom={selectedRoom} hoveredRoom={hoveredRoom} xrayMode={xrayMode} activeFloorLevel={activeFloorLevel} wireframeOnly={wireframeOnly} selectBuilding={selectBuilding} selectRoom={selectRoom} setHoveredRoom={setHoveredRoom} />
        </>
      ) : (
        <>
      {/* 1. MAIN ACADEMIC BLOCK (G+4, Multi-wing structure) */}
      <group 
        position={[0, 0, 0]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[0], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 12, 0]} castShadow receiveShadow>
          <boxGeometry args={[60, 24, 40]} />
          <meshStandardMaterial 
            color={selectedBuilding?.id === 'main_academic' ? '#1e293b' : '#0f172a'} 
            metalness={0.2}
            roughness={0.4}
            wireframe={wireframeOnly}
            transparent={activeFloorLevel !== null || xrayMode}
            opacity={activeFloorLevel !== null || xrayMode ? 0.35 : 1.0}
          />
        </mesh>

        {/* Floor Slabs Divider Lines (G, F1, F2, F3, F4) */}
        {[4.8, 9.6, 14.4, 19.2].map((yHeight, idx) => (
          <mesh key={idx} position={[0, yHeight, 0]}>
            <boxGeometry args={[60.6, 0.4, 40.6]} />
            <meshBasicMaterial color={activeFloorLevel === (idx + 1) ? "#00f0ff" : "#c8102e"} transparent opacity={0.8} />
          </mesh>
        ))}

        {/* Portico Entrance Columns */}
        {[-20, -10, 10, 20].map((xPos, idx) => (
          <mesh key={idx} position={[xPos, 12, 22]}>
            <cylinderGeometry args={[1.2, 1.2, 24, 16]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
        ))}

        {/* 3D INTERIOR RECOGNIZABLE PROPS (Classrooms & Robotics Lab 304!) */}
        {(xrayMode || selectedBuilding?.id === 'main_academic' || activeFloorLevel !== null) && (
          <group>
            {/* CLASSROOM 204 DESKS & WHITEBOARD (Floor 2) */}
            <group position={[12, 9, -8]}>
              <mesh position={[0, 1.5, -4]}><boxGeometry args={[8, 2, 0.2]} /><meshStandardMaterial color="#ffffff" /></mesh>
              {[-2, 0, 2].map((z, i) => (
                <mesh key={i} position={[0, 0.5, z]}><boxGeometry args={[6, 0.8, 1.2]} /><meshStandardMaterial color="#78350f" /></mesh>
              ))}
            </group>

            {/* ROBOTICS & AI LAB 304 LAB BENCHES & MONITORS (Floor 3) */}
            <group position={[0, 14, 0]}>
              <mesh position={[-3, 0.6, 0]}><boxGeometry args={[2, 1.2, 8]} /><meshStandardMaterial color="#334155" /></mesh>
              <mesh position={[3, 0.6, 0]}><boxGeometry args={[2, 1.2, 8]} /><meshStandardMaterial color="#334155" /></mesh>
              <mesh position={[0, 1.5, 0]}><boxGeometry args={[1.5, 2.5, 1.5]} /><meshStandardMaterial color="#00f0ff" wireframe /></mesh>
            </group>
          </group>
        )}

        {/* Interactive Rooms Inside Main Academic Block */}
        {BUILDINGS_DATA[0].rooms.map((room) => {
          const isSelected = selectedRoom?.id === room.id;
          const isHovered = hoveredRoom?.id === room.id;

          return (
            <mesh 
              key={room.id}
              position={room.pos}
              onClick={(e) => { e.stopPropagation(); selectRoom(room, BUILDINGS_DATA[0], [e.point.x, e.point.y, e.point.z]); }}
              onPointerOver={(e) => { e.stopPropagation(); setHoveredRoom(room); }}
              onPointerOut={() => setHoveredRoom(null)}
            >
              <boxGeometry args={[12, 3.5, 10]} />
              <meshStandardMaterial 
                color={isSelected ? '#00f0ff' : isHovered ? '#ff007f' : '#1e293b'} 
                emissive={isSelected ? '#00f0ff' : isHovered ? '#ff007f' : '#000000'}
                emissiveIntensity={0.6}
              />
            </mesh>
          );
        })}

        {(xrayMode || selectedBuilding?.id === 'main_academic') && (
          <HolographicFloorCutaway position={[0, 14, 0]} size={[62, 26, 42]} />
        )}

        <SpatialTextMarker 
          position={[0, 28, 0]} 
          title="Main Academic Block" 
          subtitle="G+4 | CS, EC, EE Labs | Occupancy 78%" 
          status="Operational"
          selected={selectedBuilding?.id === 'main_academic'}
        />
      </group>

      {/* 2. ADMINISTRATIVE BLOCK & CLOCK TOWER */}
      <group 
        position={[-70, 0, 10]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[1], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 9, 0]} castShadow receiveShadow>
          <boxGeometry args={[35, 18, 25]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} wireframe={wireframeOnly} />
        </mesh>
        <mesh position={[-12, 18, 0]}>
          <boxGeometry args={[6, 18, 6]} />
          <meshStandardMaterial color="#c8102e" />
        </mesh>

        <SpatialTextMarker 
          position={[0, 22, 0]} 
          title="Administrative Block" 
          subtitle="G+3 | VC Secretariat | Senate" 
          status="Operational"
          selected={selectedBuilding?.id === 'admin_block'}
        />
      </group>

      {/* 3. CENTRAL LIBRARY & LEARNING RESOURCE CENTER (BOOKSHELF INTERIOR PROPS) */}
      <group 
        position={[50, 0, -35]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[2], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 10, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[20, 22, 20, 32, 1, false, 0, Math.PI * 1.5]} />
          <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.2} wireframe={wireframeOnly} />
        </mesh>
        <mesh position={[0, 20, 0]}>
          <sphereGeometry args={[16, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#00f0ff" transparent opacity={0.5} wireframe />
        </mesh>

        {/* 3D BOOKSHELF PROPS INSIDE LIBRARY */}
        <group position={[0, 10, 0]}>
          {[-8, -2, 4, 10].map((x, i) => (
            <mesh key={i} position={[x, 2, 0]}>
              <boxGeometry args={[1.5, 4, 12]} />
              <meshStandardMaterial color="#78350f" />
            </mesh>
          ))}
        </group>

        <SpatialTextMarker 
          position={[0, 24, 0]} 
          title="Central Library & LRC" 
          subtitle="4 Floors | 100k+ Digital Volumes" 
          status="Operational"
          selected={selectedBuilding?.id === 'central_library'}
        />
      </group>

      {/* 4. STUDENT ACTIVITY CENTER (SAC) */}
      <group 
        position={[70, 0, 30]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[3], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 8, 0]} castShadow receiveShadow>
          <boxGeometry args={[50, 16, 45]} />
          <meshStandardMaterial color="#1e293b" wireframe={wireframeOnly} />
        </mesh>
        <mesh position={[0, 17, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[24, 24, 48, 16, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#ffb300" metalness={0.4} />
        </mesh>

        <SpatialTextMarker 
          position={[0, 22, 0]} 
          title="SAC & Main Auditorium" 
          subtitle="2,500 Seats | Moksha Fest Venue" 
          status="Operational"
          selected={selectedBuilding?.id === 'sac_auditorium'}
        />
      </group>
        </>
      )}

      {/* 5. BOYS HOSTEL QUAD */}
      <group 
        position={[-80, 0, -60]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[4], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 11, 0]} castShadow receiveShadow>
          <boxGeometry args={[55, 22, 50]} />
          <meshStandardMaterial color="#111827" wireframe={wireframeOnly} />
        </mesh>

        <SpatialTextMarker 
          position={[0, 25, 0]} 
          title="Boys Hostel Quad" 
          subtitle="APJ & Ramanujan | 92% Occupancy" 
          status="Operational"
          selected={selectedBuilding?.id === 'hostel_boys_quad'}
        />
      </group>

      {/* 6. GIRLS HOSTEL BLOCK */}
      <group 
        position={[-30, 0, -80]} 
        onClick={(e) => { e.stopPropagation(); selectBuilding(BUILDINGS_DATA[5], [e.point.x, e.point.y, e.point.z]); }}
      >
        <mesh position={[0, 11, 0]} castShadow receiveShadow>
          <boxGeometry args={[45, 22, 35]} />
          <meshStandardMaterial color="#111827" wireframe={wireframeOnly} />
        </mesh>

        <SpatialTextMarker 
          position={[0, 25, 0]} 
          title="Girls Hostel Block" 
          subtitle="Sarojini Block | 89% Occupancy" 
          status="Operational"
          selected={selectedBuilding?.id === 'hostel_girls'}
        />
      </group>

      {/* 7. SPORTS COMPLEX */}
      <group position={[100, 0, -70]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
          <planeGeometry args={[90, 60]} />
          <meshStandardMaterial color="#8b0000" roughness={0.7} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
          <planeGeometry args={[70, 40]} />
          <meshStandardMaterial color="#064e3b" roughness={0.8} />
        </mesh>

        <SpatialTextMarker 
          position={[0, 10, 0]} 
          title="Sports Complex" 
          subtitle="Athletic Track & Stadium Field" 
          status="Operational"
        />
      </group>

      {/* 8. CAMPUS GATES WITH PHYSICAL BARRIERS */}
      <group position={[0, 0, 110]}>
        {USE_NSUT_GATE_GLB ? (
          <NsutGateGLB />
        ) : (
          <>
            <mesh position={[-8, 4, 0]}><boxGeometry args={[3, 8, 3]} /><meshStandardMaterial color="#c8102e" /></mesh>
            <mesh position={[8, 4, 0]}><boxGeometry args={[3, 8, 3]} /><meshStandardMaterial color="#c8102e" /></mesh>
          </>
        )}
        <mesh position={[0, 3, 0]} rotation={[0, 0, gatesState[0]?.status === 'CLOSED' ? 0 : Math.PI / 4]} onClick={() => toggleGateStatus?.('gate_1')}>
          <boxGeometry args={[14, 0.6, 0.6]} />
          <meshBasicMaterial color={gatesState[0]?.status === 'CLOSED' ? '#ff3b5c' : '#00e676'} />
        </mesh>
        <SpatialTextMarker 
          position={[0, 9, 0]} 
          title="Main Gate 1" 
          subtitle={`Status: ${gatesState[0]?.status || 'OPEN'}`}
          status={gatesState[0]?.status === 'CLOSED' ? 'Closed' : 'Operational'}
        />
      </group>

      <group position={[-110, 0, -20]}>
        <mesh position={[-6, 3, 0]}><boxGeometry args={[2, 6, 2]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[6, 3, 0]}><boxGeometry args={[2, 6, 2]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[0, 3, 0]} rotation={[0, 0, gatesState[2]?.status === 'CLOSED' ? 0 : Math.PI / 4]} onClick={() => toggleGateStatus?.('gate_3')}>
          <boxGeometry args={[10, 0.6, 0.6]} />
          <meshBasicMaterial color={gatesState[2]?.status === 'CLOSED' ? '#ff3b5c' : '#00e676'} />
        </mesh>
        <SpatialTextMarker 
          position={[0, 8, 0]} 
          title="Emergency Gate 3" 
          subtitle={`Status: ${gatesState[2]?.status || 'STANDBY'}`}
          status={gatesState[2]?.status === 'CLOSED' ? 'Closed' : 'Operational'}
        />
      </group>

      <group position={[110, 0, 40]}>
        <mesh position={[-6, 3, 0]}><boxGeometry args={[2, 6, 2]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[6, 3, 0]}><boxGeometry args={[2, 6, 2]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[0, 3, 0]} rotation={[0, 0, gatesState[1]?.status === 'CLOSED' ? 0 : Math.PI / 4]} onClick={() => toggleGateStatus?.('gate_2')}>
          <boxGeometry args={[12, 0.6, 0.6]} />
          <meshBasicMaterial color={gatesState[1]?.status === 'CLOSED' ? '#ff3b5c' : '#00e676'} />
        </mesh>
        <SpatialTextMarker 
          position={[0, 8, 0]} 
          title="Gate 2" 
          subtitle={`Status: ${gatesState[1]?.status || 'OPEN'}`}
          status={gatesState[1]?.status === 'CLOSED' ? 'Closed' : 'Operational'}
        />
      </group>

      {/* TREES GROVES (procedural fallback; hidden when NSUT Trees GLB is active) */}
      {!USE_NSUT_ENV && [-40, 40, -90, 90, -20, 20].map((x, idx) => (
        <group key={idx} position={[x, 0, (idx % 2 === 0 ? 40 : -40)]}>
          <mesh position={[0, 3, 0]}><cylinderGeometry args={[0.4, 0.6, 6, 8]} /><meshStandardMaterial color="#78350f" /></mesh>
          <mesh position={[0, 7, 0]}><coneGeometry args={[4, 8, 8]} /><meshStandardMaterial color="#064e3b" /></mesh>
        </group>
      ))}
    </group>
  );
};

import React from 'react';
import { BUILDINGS_DATA, PARKING_LOTS } from '../../data/nsutCampusData';
import { SpatialTextMarker } from './SpatialTextMarker';
import { HolographicFloorCutaway } from './SpatialEffects';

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
  parkingState,
  roadState,
  setSelectedTarget,
  onContextMenu
}) => {
  return (
    <group onContextMenu={onContextMenu}>
      {/* GROUND PLANE & NSUT RADIAL ROAD NETWORK */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow
        onClick={(e) => {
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
        }}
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

      {/* Radial Road 2 (Library Access Road) with Physical Barrier if Blocked */}
      <mesh rotation={[-Math.PI / 2, 0, -Math.PI / 6]} position={[30, 0.02, -20]}>
        <planeGeometry args={[12, 60]} />
        <meshStandardMaterial color={roadState[2]?.status === 'BLOCKED' ? '#451a03' : '#1e293b'} roughness={0.6} />
      </mesh>

      {/* Physical Road Barrier on Radial Road 2 */}
      <group position={[35, 1, -20]}>
        <mesh position={[0, 1, 0]}>
          <boxGeometry args={[12, 0.8, 0.8]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[-5, 0.5, 0]}><cylinderGeometry args={[0.3, 0.3, 1.5, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
        <mesh position={[5, 0.5, 0]}><cylinderGeometry args={[0.3, 0.3, 1.5, 8]} /><meshStandardMaterial color="#1e293b" /></mesh>
      </group>

      {/* Central Lawn & Water Fountain Pond */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <circleGeometry args={[22, 32]} />
        <meshStandardMaterial color="#064e3b" roughness={0.8} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <circleGeometry args={[10, 32]} />
        <meshStandardMaterial color="#00f0ff" transparent opacity={0.6} roughness={0.1} />
      </mesh>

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
        <mesh position={[-8, 4, 0]}><boxGeometry args={[3, 8, 3]} /><meshStandardMaterial color="#c8102e" /></mesh>
        <mesh position={[8, 4, 0]}><boxGeometry args={[3, 8, 3]} /><meshStandardMaterial color="#c8102e" /></mesh>
        <mesh position={[0, 3, 0]} rotation={[0, 0, gatesState[0]?.status === 'CLOSED' ? 0 : Math.PI / 4]}>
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
        <SpatialTextMarker 
          position={[0, 8, 0]} 
          title="Emergency Gate 3" 
          subtitle="Standby Egress Gate" 
          status="Operational"
        />
      </group>

      {/* TREES GROVES */}
      {[-40, 40, -90, 90, -20, 20].map((x, idx) => (
        <group key={idx} position={[x, 0, (idx % 2 === 0 ? 40 : -40)]}>
          <mesh position={[0, 3, 0]}><cylinderGeometry args={[0.4, 0.6, 6, 8]} /><meshStandardMaterial color="#78350f" /></mesh>
          <mesh position={[0, 7, 0]}><coneGeometry args={[4, 8, 8]} /><meshStandardMaterial color="#064e3b" /></mesh>
        </group>
      ))}
    </group>
  );
};

import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { useCampus } from '../../context/CampusContext';
import { NSUTBuildings } from './NSUTBuildings';
import { FireParticles, FloodWaterOverlay, CrowdAgentsMesh, 
  VehicleTrafficMesh, EvacuationRouteLine, MeasurementLaserLine, TargetMarker, HazardRingVisual, EarthquakeShock, HeatmapLayer } from 
  './SpatialEffects';
import { SpatialIncidentCallout } from './SpatialIncidentCallout';
import { EventMarker } from './EventMarker';

// Camera rig: OrbitControls has full control at all times.
// An explicit camera-target change (Focus / View / Navigate / Reset / Map fly-to / preset)
// triggers a ONE-SHOT transition; once it finishes, control is handed back to OrbitControls.
// There is NO continuous per-frame lerp toward cameraTarget.
const CameraRig = ({ target }) => {
  const { camera } = useThree();
  const controlsRef = useRef();

  const animatingRef = useRef(false);
  const destRef = useRef(null);
  const prevTargetRef = useRef(target); // initial target: do NOT animate on mount

  useEffect(() => {
    if (target === prevTargetRef.current) return; // no change → no automatic move
    prevTargetRef.current = target;
    if (!target || !target.position) return;
    destRef.current = {
      position: new THREE.Vector3(...target.position),
      lookAt: new THREE.Vector3(...(target.lookAt || [0, 0, 0]))
    };
    animatingRef.current = true;
    if (controlsRef.current) controlsRef.current.enabled = false;
  }, [target]);

  useFrame(() => {
    if (!animatingRef.current || !destRef.current) return;
    const controls = controlsRef.current;
    if (!controls) return;

    camera.position.lerp(destRef.current.position, 0.1);
    controls.target.lerp(destRef.current.lookAt, 0.1);
    controls.update();

    if (camera.position.distanceTo(destRef.current.position) < 0.5) {
      camera.position.copy(destRef.current.position);
      controls.target.copy(destRef.current.lookAt);
      controls.update();
      animatingRef.current = false;
      destRef.current = null;
      controls.enabled = true; // hand full control back to the user
    }
  });

  return (
    <OrbitControls 
      ref={controlsRef} 
      maxPolarAngle={Math.PI / 2.1} 
      minDistance={15} 
      maxDistance={300}
      enableDamping={true}
      dampingFactor={0.05}
      zoomSpeed={1.2}
      rotateSpeed={0.6}
    />
  );
};

export const Campus3DCanvas = () => {
  const { 
    selectedBuilding, selectBuilding, 
    selectedRoom, selectRoom,
    hoveredRoom, setHoveredRoom,
    xrayMode, wireframeOnly, activeFloorLevel, 
    incident, incidents, floodLevel, gatesState, routeValidity, 
    parkingState, roadState,
    fireConfig, floodConfig,
    routesState, activeSelectedRoute,
    maintenanceItems, 
    cameraTarget,
    timeOfDay,
    measureActive, measurePoints, setMeasurePoints, setMeasuredDistance,
    theme,
    setContextMenu,
    selectedTarget, setSelectedTarget,
    selectedEvent,
    layersState,
    toggleGateStatus
  } = useCampus();

  const handleCanvasClick = (e) => {
    setContextMenu({ active: false, x: 0, y: 0, target: null });

    if (measureActive && e.point) {
      const p = [Math.round(e.point.x * 10) / 10, Math.round(e.point.y * 10) / 10, Math.round(e.point.z * 10) / 10];
      if (measurePoints.length === 0) {
        setMeasurePoints([p]);
      } else if (measurePoints.length === 1) {
        const p1 = measurePoints[0];
        const p2 = p;
        setMeasurePoints([p1, p2]);
        const dist = Math.sqrt(
          Math.pow(p2[0] - p1[0], 2) + 
          Math.pow(p2[1] - p1[1], 2) + 
          Math.pow(p2[2] - p1[2], 2)
        );
        setMeasuredDistance(dist.toFixed(1));
      } else {
        setMeasurePoints([p]);
        setMeasuredDistance(null);
      }
    }
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    setContextMenu({
      active: true,
      x: e.clientX || 200,
      y: e.clientY || 200,
      target: selectedBuilding?.name || selectedRoom?.name || 'Selected 3D Asset'
    });
  };

  const isNight = timeOfDay > 18 || timeOfDay < 6 || theme === 'dark';

  return (
    <div 
      className="w-full h-full relative cursor-crosshair"
      onContextMenu={handleRightClick}
    >
      <Canvas
        camera={{ position: [120, 90, 140], fov: 45 }}
        shadows
        onClick={handleCanvasClick}
      >
        <ambientLight intensity={isNight ? 0.35 : 0.9} />
        <directionalLight 
          position={[100, 120, 80]} 
          intensity={isNight ? 0.4 : 1.4} 
          castShadow 
          shadow-mapSize-width={2048} 
          shadow-mapSize-height={2048} 
        />
        <pointLight position={[0, 40, 0]} intensity={isNight ? 10 : 2} color="#00f0ff" distance={150} />

        <CameraRig target={cameraTarget} />

        <Grid 
          infiniteGrid 
          fadeDistance={250} 
          fadeStrength={1.5} 
          cellSize={10} 
          sectionSize={40} 
          cellColor={theme === 'dark' ? "#00f0ff" : "#94a3b8"} 
          sectionColor={theme === 'dark' ? "#c8102e" : "#8b0000"} 
          position={[0, 0.001, 0]} 
        />

        <Suspense fallback={null}>
          <NSUTBuildings 
            selectedBuilding={selectedBuilding}
            selectBuilding={selectBuilding}
            selectedRoom={selectedRoom}
            selectRoom={selectRoom}
            hoveredRoom={hoveredRoom}
            setHoveredRoom={setHoveredRoom}
            xrayMode={xrayMode}
            wireframeOnly={wireframeOnly}
            activeFloorLevel={activeFloorLevel}
            gatesState={gatesState}
            toggleGateStatus={toggleGateStatus}
            parkingState={parkingState}
            roadState={roadState}
            setSelectedTarget={setSelectedTarget}
            maintenanceItems={maintenanceItems}
          />
        </Suspense>

        {/* EXACT SELECTED TARGET MARKER (moves to the precise clicked world position) */}
        {selectedTarget && selectedTarget.worldPosition && (
          <TargetMarker position={selectedTarget.worldPosition} label={selectedTarget.semanticName} />
        )}

        {/* SELECTED CAMPUS EVENT MARKER ON 3D MAP */}
        <EventMarker />

        {/* 3D Human Character Crowd Simulation (gated by Layers -> People) */}
        {layersState.people && (
          <CrowdAgentsMesh 
            activePlan={incident.currentPlan} 
            incidentActive={incident.active} 
            routePoints={routeValidity[activeSelectedRoute] ? (routesState[activeSelectedRoute]?.points || incident.pathPointsPlanA) : null}
          />
        )}

        {/* 3D Moving Vehicle Traffic Simulation (gated by Layers -> Vehicles) */}
        {layersState.vehicles && (
          <VehicleTrafficMesh />
        )}

        {/* Crowd-Density Heatmap Layer (gated by Layers -> Heatmap) */}
        {layersState.heatmap && (
          <HeatmapLayer />
        )}

        {/* Incident Simulations AT EXACT SELECTED WORLD POSITIONS (independent per incident) */}
        {incidents.filter(i => i.active).map((inc) => (
          <group key={inc.incidentId}>
            {inc.type === 'fire' && (
              <>
                <FireParticles position={inc.worldPosition || [0, 14, 0]} />
                <SpatialIncidentCallout incident={inc} />
              </>
            )}
            {inc.type === 'flood' && (
              <FloodWaterOverlay
                floodLevel={floodLevel > 0 ? floodLevel : 40}
                bounds={[250, 250]}
                position={inc.worldPosition}
              />
            )}
            {inc.type === 'earthquake' && (
              <EarthquakeShock active={inc.scope === 'all'} />
            )}
            {inc.type === 'power' && (
              <HazardRingVisual position={inc.worldPosition || [0, 0, 0]} color="#eab308" label="POWER FAILURE" />
            )}
            {inc.type === 'crowd' && (
              <HazardRingVisual position={inc.worldPosition || [0, 0, 0]} color="#a855f7" label="CROWD SURGE" />
            )}
            {inc.type === 'structural' && (
              <HazardRingVisual position={inc.worldPosition || [0, 0, 0]} color="#ec4899" label="STRUCTURAL ANOMALY" />
            )}
          </group>
        ))}

        {/* Dynamic Evacuation Route Lines (Requirements 15 & 16!) */}
        {incident.active && routeValidity[activeSelectedRoute] && (
          <EvacuationRouteLine 
            points={routesState[activeSelectedRoute]?.points || incident.pathPointsPlanA} 
            color={
              activeSelectedRoute === 'routeA' 
                ? "#00f0ff" 
                : activeSelectedRoute === 'routeB' 
                ? "#ffb300" 
                : "#ff007f"
            }
          />
        )}

        {/* Laser Measurement Tool */}
        {measurePoints.length === 2 && (
          <MeasurementLaserLine 
            start={measurePoints[0]} 
            end={measurePoints[1]} 
            distance={Math.sqrt(
              Math.pow(measurePoints[1][0] - measurePoints[0][0], 2) + 
              Math.pow(measurePoints[1][1] - measurePoints[0][1], 2) + 
              Math.pow(measurePoints[1][2] - measurePoints[0][2], 2)
            ).toFixed(1)} 
          />
        )}
      </Canvas>
    </div>
  );
};

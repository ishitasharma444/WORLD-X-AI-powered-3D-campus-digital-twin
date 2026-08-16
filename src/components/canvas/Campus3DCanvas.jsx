import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { useCampus } from '../../context/CampusContext';
import { NSUTBuildings } from './NSUTBuildings';
import { FireParticles, FloodWaterOverlay, CrowdAgentsMesh, VehicleTrafficMesh, EvacuationRouteLine, MeasurementLaserLine } from './SpatialEffects';
import { SpatialIncidentCallout } from './SpatialIncidentCallout';

const CameraRig = ({ target }) => {
  const { camera } = useThree();
  const controlsRef = useRef();

  useFrame(() => {
    if (target && target.position) {
      camera.position.lerp(new THREE.Vector3(...target.position), 0.05);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(new THREE.Vector3(...(target.lookAt || [0, 0, 0])), 0.05);
        controlsRef.current.update();
      }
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
    incident, floodLevel, gatesState, 
    parkingState, roadState,
    fireConfig, floodConfig,
    routesState, activeSelectedRoute,
    maintenanceItems, 
    cameraTarget,
    timeOfDay,
    measureActive, measurePoints, setMeasurePoints, setMeasuredDistance,
    theme,
    setContextMenu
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
          parkingState={parkingState}
          roadState={roadState}
          maintenanceItems={maintenanceItems}
        />

        {/* 3D Human Character Crowd Simulation */}
        <CrowdAgentsMesh 
          activePlan={incident.currentPlan} 
          incidentActive={incident.active} 
        />

        {/* 3D Moving Vehicle Traffic Simulation */}
        <VehicleTrafficMesh />

        {/* Fire Incident Simulation AT CONFIRMED TARGET LOCATION */}
        {incident.active && incident.type === 'fire' && (
          <>
            <FireParticles position={incident.position || [0, 14, 0]} />
            <SpatialIncidentCallout />
          </>
        )}

        {/* Flood Ingress Simulation (Rising Water Level) */}
        {(incident.type === 'flood' || floodLevel > 0) && (
          <FloodWaterOverlay floodLevel={floodLevel > 0 ? floodLevel : 40} bounds={[250, 250]} />
        )}

        {/* Dynamic Evacuation Route Lines (Requirements 15 & 16!) */}
        {incident.active && (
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

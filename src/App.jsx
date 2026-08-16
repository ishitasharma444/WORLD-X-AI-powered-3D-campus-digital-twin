import React from 'react';
import { CampusProvider, useCampus } from './context/CampusContext';
import { LandingPage } from './components/ui/LandingPage';
import { InitializationScreen } from './components/ui/InitializationScreen';
import { TopNavbar } from './components/ui/TopNavbar';
import { LeftDock } from './components/ui/LeftDock';
import { RightAIPanel } from './components/ui/RightAIPanel';
import { SpatialInspector } from './components/ui/SpatialInspector';
import { EmergencyPanel } from './components/ui/EmergencyPanel';
import { EventsPanel } from './components/ui/EventsPanel';
import { MaintenancePanel } from './components/ui/MaintenancePanel';
import { MeasurementOverlay } from './components/ui/MeasurementOverlay';
import { AnalyticsPanel } from './components/ui/AnalyticsPanel';
import { Campus3DCanvas } from './components/canvas/Campus3DCanvas';
import { TimelineBar } from './components/ui/TimelineBar';
import { ContextMenu3D } from './components/ui/ContextMenu3D';
import { RoomTooltipOverlay } from './components/ui/RoomTooltipOverlay';
import { MiniCampusMap } from './components/ui/MiniCampusMap';
import { BottomSpatialBar } from './components/ui/BottomSpatialBar';

const MainWorkspace = () => {
  const { activeMode, incident, selectedBuilding } = useCampus();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#06080d] select-none font-sans">
      
      {/* Red Edge Vignette FX during Emergency Simulation */}
      {incident.active && (
        <div className="absolute inset-0 z-10 pointer-events-none border-[12px] border-red-600/40 animate-pulse transition-all duration-500" />
      )}

      {/* Full-Screen Hero 3D WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <Campus3DCanvas />
      </div>

      {/* Floating Top Navigation Header */}
      <TopNavbar />

      {/* Floating Left Sidebar Dock */}
      <LeftDock />

      {/* Contextual Mode Panels (Right Overlay Sidebar) */}
      {activeMode === 'emergency' ? (
        <EmergencyPanel />
      ) : activeMode === 'events' ? (
        <EventsPanel />
      ) : activeMode === 'maintenance' ? (
        <MaintenancePanel />
      ) : activeMode === 'measure' ? (
        <MeasurementOverlay />
      ) : activeMode === 'analytics' ? (
        <AnalyticsPanel />
      ) : (
        <RightAIPanel />
      )}
      
      {/* Show Spatial Inspector if a building is selected in campus mode */}
      {selectedBuilding && activeMode === 'campus' && <SpatialInspector />}

      {/* Floating 2D Mini Campus Map */}
      <MiniCampusMap />

      {/* Live Simulation Timeline Scrubber (Bottom Bar) */}
      <TimelineBar />

      {/* Floating Quick Action Spatial Controls */}
      <BottomSpatialBar />

      {/* 3D Context Menu on Right Click */}
      <ContextMenu3D />

      {/* Room Tooltip Overlay for Room Geometry Specs */}
      <RoomTooltipOverlay />
    </div>
  );
};

const AppContent = () => {
  const { appPhase } = useCampus();

  if (appPhase === 'landing') {
    return <LandingPage />;
  }

  if (appPhase === 'initializing') {
    return <InitializationScreen />;
  }

  return <MainWorkspace />;
};

export default function App() {
  return (
    <CampusProvider>
      <AppContent />
    </CampusProvider>
  );
}

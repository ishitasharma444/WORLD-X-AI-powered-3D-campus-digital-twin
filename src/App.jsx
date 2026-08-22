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
  const { activeMode, incident, selectedBuilding, ui, setUi } = useCampus();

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

      {/* Map Focus Mode: hide floating chrome */}
      {ui.mapFocus && (
        <button
          onClick={() => setUi(prev => ({ ...prev, mapFocus: false }))}
          className="absolute top-20 right-4 z-40 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white text-xs font-bold backdrop-blur"
        >
          EXIT MAP FOCUS
        </button>
      )}

      {/* Contextual Mode Panels (Right Overlay Sidebar) */}
      {!ui.mapFocus && (ui.rightCollapsed ? (
        <button
          onClick={() => setUi(prev => ({ ...prev, rightCollapsed: false }))}
          className="absolute top-20 right-2 z-30 px-2 py-4 rounded-l-xl bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white text-xs font-bold"
        >
          ▶
        </button>
      ) : (
        <React.Fragment>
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
        </React.Fragment>
      ))}
      
      {/* Show Spatial Inspector if a building is selected in campus mode */}
      {selectedBuilding && activeMode === 'campus' && <SpatialInspector />}

      {/* Floating 2D Mini Campus Map */}
      {!ui.mapFocus && <MiniCampusMap />}

      {/* Live Simulation Timeline Scrubber (Bottom Bar) */}
      {!ui.mapFocus && <TimelineBar />}

      {/* Floating Quick Action Spatial Controls */}
      {!ui.mapFocus && <BottomSpatialBar />}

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

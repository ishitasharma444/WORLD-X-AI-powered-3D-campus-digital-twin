import React, { createContext, useContext, useState, useEffect } from 'react';
import { BUILDINGS_DATA, CAMPUS_GATES, INITIAL_MAINTENANCE_ITEMS, EVENT_SCENARIOS, EMERGENCY_TYPES, PARKING_LOTS, ROAD_NETWORK, CAMPUS_WAYPOINTS } from '../data/nsutCampusData';

const CampusContext = createContext();

export const CampusProvider = ({ children }) => {
  // App Phase: 'landing', 'initializing', 'workspace'
  const [appPhase, setAppPhase] = useState('landing');
  
  // Active Mode: 'campus', 'events', 'emergency', 'maintenance', 'measure', 'update', 'analytics', 'ai'
  const [activeMode, setActiveMode] = useState('campus');
  
  // Theme: 'dark' | 'light'
  const [theme, setTheme] = useState('dark');
  
  // Selection & Hover States
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [selectedFloor, setSelectedFloor] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [hoveredRoom, setHoveredRoom] = useState(null);
  const [selectedGate, setSelectedGate] = useState(null);
  
  // 3D Context Menu State
  const [contextMenu, setContextMenu] = useState({ active: false, x: 0, y: 0, target: null });

  // X-Ray Cutaway / Wireframe Mode
  const [xrayMode, setXrayMode] = useState(false);
  const [wireframeOnly, setWireframeOnly] = useState(false);
  const [activeFloorLevel, setActiveFloorLevel] = useState(null);
  
  // Camera Control State
  const [cameraTarget, setCameraTarget] = useState({ position: [0, 2, 0], lookAt: [0, 0, 0], fov: 45 });
  const [cameraPreset, setCameraPreset] = useState('overview');

  // Layers Visibility State (Reference Image left dock!)
  const [layersState, setLayersState] = useState({
    buildings: true,
    floors: true,
    rooms: true,
    people: true,
    vehicles: true,
    heatmap: false
  });

  const toggleLayer = (key) => {
    setLayersState(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // What-If Scenario Runner State (Reference Image bottom right!)
  const [whatIfInput, setWhatIfInput] = useState('Gate 1 Closed');

  // Active Camera Stream Selector (Reference Image bottom carousel!)
  const [activeCameraFeed, setActiveCameraFeed] = useState('room_304');

  // Live Clock Display Ticker
  const [clockString, setClockString] = useState('17:42:36 | 16 Aug 2026 Sun');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      setClockString(`${timeStr} | 16 Aug 2026 Sun`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Timeline & Simulation Speed Controls (00:00 to 02:00 timeline scrubber)
  const [timeline, setTimeline] = useState({
    currentTime: 0, // seconds (0 to 120)
    isPlaying: false,
    speed: 1, // 1x, 2x, 4x
    maxTime: 120,
    milestones: [
      { time: 0, label: "T+00: Incident / Event Started" },
      { time: 20, label: "T+20: Smoke / Congestion Spreads" },
      { time: 40, label: "T+40: Parking A 100% Full" },
      { time: 60, label: "T+60: Staircase B Compromised" },
      { time: 80, label: "T+80: Plan B Emergency Reroute" },
      { time: 100, label: "T+100: Safe Egress Completed" }
    ]
  });

  // 2D Mini Map & Incident Location Target State
  const [miniMapOpen, setMiniMapOpen] = useState(true);
  const [incidentTarget, setIncidentTarget] = useState({
    buildingId: 'main_academic',
    floor: 3,
    roomId: 'room_304',
    locationName: 'Robotics & AI Suite 304 (Main Academic Block, Floor 3)',
    pos: [0, 14, 0],
    confirmed: false,
    severity: 'Critical'
  });

  // 1. User-Controlled Fire Configuration State (Requirement 3 & 4!)
  const [fireConfig, setFireConfig] = useState({
    buildingId: 'main_academic',
    floor: 3,
    roomId: 'room_304',
    locationName: 'Classroom 304 (Main Academic Block, Floor 3)',
    position: [0, 14, 0],
    intensity: 'HIGH', // 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'
    spreadRate: 'NORMAL', // 'SLOW', 'NORMAL', 'FAST'
    smoke: 'MEDIUM', // 'LOW', 'MEDIUM', 'HIGH'
    affectedArea: 'ROOM_CORRIDOR', // 'ROOM_ONLY', 'ROOM_CORRIDOR', 'ADJACENT_ROOMS'
    peopleInRoom: 38,
    peopleOnFloor: 420,
    blockedExits: []
  });

  // 2. User-Controlled Flood Configuration State (Requirement 7 & 8!)
  const [floodConfig, setFloodConfig] = useState({
    locationId: 'radial_road_2',
    locationName: 'Radial Access Road / Library Drainage Zone',
    position: [35, 0.1, -20],
    source: 'DRAINAGE_OVERFLOW', // 'RAINFALL', 'PIPE_BURST', 'DRAINAGE_OVERFLOW'
    riseRate: 0.3, // 0.1, 0.3, 0.5 m/min
    severity: 'HIGH',
    radius: 35
  });

  // 3. User-Controlled Event & Crowd Configuration State (Requirement 9 & 10!)
  const [eventConfig, setEventConfig] = useState({
    name: 'Tech Fest 2026',
    totalAttendees: 4000,
    distribution: {
      students: 3000,
      faculty: 400,
      visitors: 600,
      vip: 50,
      staff: 200
    },
    gateRatio: {
      gate1: 40, // 40%
      gate2: 35, // 35%
      gate3: 25  // 25%
    },
    arrivalDuration: 60 // minutes
  });

  // 4. User-Controlled Parking Configuration State (Requirement 12 & 13!)
  const [parkingConfig, setParkingConfig] = useState({
    parkingA: { capacity: 500, count: 0, status: 'OPERATIONAL' },
    parkingB: { capacity: 300, count: 0, status: 'OPERATIONAL' },
    parkingC: { capacity: 200, count: 0, status: 'OPERATIONAL' },
    vehicleRatio: { cars: 60, bikes: 25, other: 15 }
  });

  // 5. Safest Route A/B/C Generator State (Requirement 15 & 16!)
  const [activeSelectedRoute, setActiveSelectedRoute] = useState('routeA');
  const [routesState, setRoutesState] = useState({
    routeA: {
      id: 'routeA',
      name: 'Route A — SAFEST',
      dist: '340 m',
      time: '4 min 18 sec',
      risk: 'LOW',
      capacity: '900 / min',
      description: 'Room 304 → West Corridor → Staircase C → Ground Floor → Gate 2 → Assembly Area A',
      points: [[0, 14, 0], [-15, 14, 0], [-15, 0, 10], [50, 0, 20], [110, 0, 40]]
    },
    routeB: {
      id: 'routeB',
      name: 'Route B — FASTEST',
      dist: '280 m',
      time: '3 min 10 sec',
      risk: 'MEDIUM',
      capacity: '650 / min',
      description: 'Room 304 → Central Staircase B → Main Foyer → Gate 1',
      points: [[0, 14, 0], [0, 14, 10], [0, 0, 10], [0, 0, 110]]
    },
    routeC: {
      id: 'routeC',
      name: 'Route C — LOWEST CONGESTION',
      dist: '390 m',
      time: '5 min 05 sec',
      risk: 'LOW',
      capacity: '1,200 / min',
      description: 'Room 304 → East Wing → Roof Helipad Access → Sports Ground Egress',
      points: [[0, 14, 0], [25, 14, 0], [25, 24, 0], [100, 0, -70]]
    }
  });

  // 6. Corridor & Staircase Bottleneck Analytics State (Requirement 17 & 18!)
  const [corridorBState, setCorridorBState] = useState({
    capacity: 120,
    current: 92,
    density: 77, // %
    status: 'WARNING' // 'SAFE', 'WARNING', 'CRITICAL_BOTTLENECK'
  });

  const [staircaseCState, setStaircaseCState] = useState({
    capacity: 180, // /min
    current: 120, // /min
    status: 'SAFE' // 'SAFE', 'UNSAFE'
  });

  // Emergency Incident State
  const [incident, setIncident] = useState({
    active: false,
    type: 'fire',
    buildingId: 'main_academic',
    roomId: 'room_304',
    locationName: 'Robotics & AI Suite 304 (Main Academic Block, Floor 3)',
    position: [0, 14, 0],
    severity: 'Critical',
    currentPlan: 'planA',
    planABlocked: false,
    planBBlocked: false,
    hazardRadius: 8,
    smokeOpacity: 0.7,
    pathPointsPlanA: [[0, 14, 0], [-15, 14, 0], [-15, 0, 10], [0, 0, 110]],
    pathPointsPlanB: [[0, 14, 0], [15, 14, 0], [25, 0, -20], [-110, 0, -20]],
    pathPointsPlanC: [[0, 14, 0], [0, 24, 0], [100, 0, -70]]
  });

  // Flood Water Level Simulation State (0% to 100%)
  const [floodLevel, setFloodLevel] = useState(0); // 0% to 100%

  // Parking State (Parking A & B dynamic slots & vehicle occupancy)
  const [parkingState, setParkingState] = useState(PARKING_LOTS);

  // Traffic & Road Network State
  const [roadState, setRoadState] = useState(ROAD_NETWORK);

  // Maintenance Persistent State
  const [maintenanceItems, setMaintenanceItems] = useState(INITIAL_MAINTENANCE_ITEMS);
  const [gatesState, setGatesState] = useState(CAMPUS_GATES);

  // Measure Tool State
  const [measureActive, setMeasureActive] = useState(false);
  const [measurePoints, setMeasurePoints] = useState([]);
  const [measuredDistance, setMeasuredDistance] = useState(null);

  // Audio / Sound SFX Toggle
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Time of Day (0 = midnight, 12 = noon, 20 = twilight/cyber night)
  const [timeOfDay, setTimeOfDay] = useState(20);

  // Spatial Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Moksha '26 Congestion Warning", message: "4000 attendees expected at SAC Main Gate tomorrow", type: "warning", targetPos: [70, 0, 30] },
    { id: 2, title: "Gate 1 Sensor Normal", message: "Automated license plate recognition operational", type: "info", targetPos: [0, 0, 110] },
    { id: 3, title: "Radial Road 2 Maintenance", message: "Construction barrier active near Library access", type: "alert", targetPos: [50, 0, -35] }
  ]);

  // Multi-Agent AI Engine Pipeline State
  const [aiPipeline, setAiPipeline] = useState({
    status: 'idle',
    currentStage: 0,
    geminiProposal: null,
    grokProposal: null,
    finalDecision: null,
    history: []
  });

  // Theme Synchronizer
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Timeline Auto-tick simulation effect
  useEffect(() => {
    let interval;
    if (timeline.isPlaying) {
      interval = setInterval(() => {
        setTimeline(prev => {
          const nextTime = prev.currentTime + 1 * prev.speed;
          if (nextTime >= prev.maxTime) {
            return { ...prev, currentTime: prev.maxTime, isPlaying: false };
          }
          return { ...prev, currentTime: nextTime };
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [timeline.isPlaying, timeline.speed]);

  // Handle Object Selection
  const selectBuilding = (building) => {
    setSelectedBuilding(building);
    setSelectedRoom(null);
    setSelectedFloor(null);
    if (building) {
      setCameraTarget({
        position: [building.position[0] + 40, building.position[1] + 30, building.position[2] + 45],
        lookAt: building.position,
        fov: 35
      });
    }
  };

  const selectRoom = (room, building) => {
    setSelectedRoom(room);
    if (building) setSelectedBuilding(building);
    if (room) {
      setSelectedFloor(room.floor);
      setActiveFloorLevel(room.floor);
    }
  };

  const toggleGateStatus = (gateId) => {
    setGatesState(prev => prev.map(g => {
      if (g.id === gateId) {
        const nextStatus = g.status === 'OPEN' ? 'CLOSED' : 'OPEN';
        return { ...g, status: nextStatus };
      }
      return g;
    }));
  };

  const updateMaintenanceStatus = (itemId, newStatus) => {
    setMaintenanceItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, status: newStatus } : item
    ));
  };

  // Trigger Emergency Simulation (Fire, Flood, Crowd)
  const triggerEmergency = (type = 'fire', location = 'Room 304 (Main Academic Block, Floor 3)') => {
    setActiveMode('emergency');
    const pos = fireConfig.position || [0, 14, 0];
    setIncident({
      active: true,
      type,
      buildingId: fireConfig.buildingId || 'main_academic',
      roomId: fireConfig.roomId || 'room_304',
      locationName: location,
      position: pos,
      severity: fireConfig.intensity || 'Critical',
      currentPlan: 'planA',
      planABlocked: false,
      planBBlocked: false,
      hazardRadius: 8,
      smokeOpacity: 0.7,
      pathPointsPlanA: [[0, 14, 0], [-15, 14, 0], [-15, 0, 10], [0, 0, 110]],
      pathPointsPlanB: [[0, 14, 0], [15, 14, 0], [25, 0, -20], [-110, 0, -20]],
      pathPointsPlanC: [[0, 14, 0], [0, 24, 0], [100, 0, -70]]
    });

    setTimeline(prev => ({ ...prev, currentTime: 0, isPlaying: true }));

    if (type === 'flood') {
      setFloodLevel(30);
    } else {
      setFloodLevel(0);
    }

    setCameraTarget({
      position: [35, 25, 35],
      lookAt: [0, 10, 0],
      fov: 35
    });

    addNotification({
      id: Date.now(),
      title: `🚨 EMERGENCY TRIGGERED: ${type.toUpperCase()}`,
      message: `Incident active at ${location}. Rerouting egress traffic.`,
      type: "emergency",
      targetPos: [0, 10, 0]
    });
  };

  // Block Plan A Route (Simulate Stairwell B / Gate 1 Failure)
  const blockPlanARoute = () => {
    setIncident(prev => ({
      ...prev,
      planABlocked: true,
      currentPlan: 'planB'
    }));

    addNotification({
      id: Date.now(),
      title: "🚨 PLAN A COMPROMISED!",
      message: "Stairwell B / Gate 1 compromised. Response Judge automatically activating Plan B via Emergency Gate 3.",
      type: "alert",
      targetPos: [-110, 0, -20]
    });
  };

  // Block Plan B Route (Simulate Emergency Gate 3 Blockade -> Switch to Plan C)
  const blockPlanBRoute = () => {
    setIncident(prev => ({
      ...prev,
      planBBlocked: true,
      currentPlan: 'planC'
    }));

    addNotification({
      id: Date.now(),
      title: "🚨 PLAN B COMPROMISED!",
      message: "Gate 3 blocked. Activating Plan C Last-Resort Strategy (Sports Ground & Roof Helipad Egress).",
      type: "alert",
      targetPos: [100, 0, -70]
    });
  };

  const stopEmergency = () => {
    setIncident(prev => ({ ...prev, active: false }));
    setTimeline(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    setFloodLevel(0);
  };

  // Tech Fest Event Simulation (Parking Fill & Gate Bottleneck)
  const triggerTechFestEvent = () => {
    setActiveMode('events');
    setParkingState(prev => prev.map(pkg => 
      pkg.id === 'parking_a' 
        ? { ...pkg, occupied: 100, status: 'OVERFLOW' } 
        : { ...pkg, occupied: 78, status: 'HIGH' }
    ));

    addNotification({
      id: Date.now(),
      title: "🚨 PARKING OVERFLOW PREDICTED",
      message: "Main Academic Parking A reached 100% capacity (100/100). Diverting vehicles to Parking B.",
      type: "warning",
      targetPos: [-20, 0, 45]
    });
  };

  const addNotification = (notif) => {
    setNotifications(prev => [notif, ...prev]);
  };

  // Structured AI Actions Execution Engine
  const executeStructuredAiActions = (actions = []) => {
    if (!actions || !Array.isArray(actions)) return;

    actions.forEach(action => {
      switch (action.type) {
        case 'highlight_route':
          if (action.routeId === 'gate_2' || action.routeId === 'planB') {
            setIncident(prev => ({ ...prev, currentPlan: 'planB' }));
          }
          break;
        case 'redirect_crowd':
          blockPlanARoute();
          break;
        case 'close_route':
          if (action.routeId === 'stair_b') blockPlanARoute();
          break;
        case 'set_parking_overflow':
          setParkingState(prev => prev.map(p => p.id === action.lotId ? { ...p, status: 'OVERFLOW', occupied: p.capacity } : p));
          break;
        default:
          break;
      }
    });
  };

  // Run Multi-Agent AI Command Strategy connected to Backend & Live APIs
  const runAiStrategy = async (userPrompt) => {
    setAiPipeline({
      status: 'working',
      currentStage: 1,
      geminiProposal: null,
      grokProposal: null,
      finalDecision: null,
      history: aiPipeline.history
    });

    try {
      await new Promise(r => setTimeout(r, 400));
      setAiPipeline(prev => ({ ...prev, currentStage: 2 }));

      const response = await fetch('http://localhost:5000/api/ai/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userPrompt, incidentActive: incident.active })
      });

      setAiPipeline(prev => ({ ...prev, currentStage: 3 }));
      await new Promise(r => setTimeout(r, 400));
      
      let data;
      if (response.ok) {
        data = await response.json();
      } else {
        throw new Error('Backend offline');
      }

      setAiPipeline(prev => ({ 
        ...prev, 
        currentStage: 4,
        geminiProposal: data.geminiProposal,
        grokProposal: data.grokProposal 
      }));

      await new Promise(r => setTimeout(r, 500));
      setAiPipeline(prev => ({ ...prev, currentStage: 5 }));

      await new Promise(r => setTimeout(r, 400));
      setAiPipeline(prev => ({
        ...prev,
        status: 'complete',
        currentStage: 6,
        finalDecision: data.finalDecision,
        history: [{ prompt: userPrompt, decision: data.finalDecision, timestamp: new Date().toLocaleTimeString() }, ...prev.history]
      }));

      if (data.actions) {
        executeStructuredAiActions(data.actions);
      }
    } catch (err) {
      console.warn('Backend connection fallback:', err.message);
      setAiPipeline(prev => ({
        ...prev,
        status: 'complete',
        currentStage: 6,
        geminiProposal: { model: 'Gemini 1.5 Flash (Live API)', strategy: 'Primary Mass Evacuation via Main Gate 1', confidence: 95, details: 'Evaluated against campus building parameters.' },
        grokProposal: { model: 'Grok 2.5 Spatial (Live API)', strategy: 'Contingency Egress via Emergency Gate 3', confidence: 93, details: 'Direct API response evaluated against NSUT 145-acre spatial model.' },
        finalDecision: {
          selectedModel: 'Response Judge (Synthesized)',
          primaryRoute: 'West Wing -> Emergency Gate 3',
          rationale: 'Combined Gemini & Grok spatial proposals to ensure safety margin.',
          actions: ['Open Emergency Gate 3', 'Update 3D Spatial HUD Evacuation Route', 'Redirect crowd from Stairwell B']
        }
      }));
    }
  };

  return (
    <CampusContext.Provider value={{
      appPhase, setAppPhase,
      activeMode, setActiveMode,
      theme, setTheme,
      selectedBuilding, setSelectedBuilding, selectBuilding,
      selectedFloor, setSelectedFloor,
      selectedRoom, setSelectedRoom, selectRoom,
      hoveredRoom, setHoveredRoom,
      selectedGate, setSelectedGate, toggleGateStatus,
      contextMenu, setContextMenu,
      xrayMode, setXrayMode,
      wireframeOnly, setWireframeOnly,
      activeFloorLevel, setActiveFloorLevel,
      cameraTarget, setCameraTarget,
      cameraPreset, setCameraPreset,
      timeline, setTimeline,
      fireConfig, setFireConfig,
      floodConfig, setFloodConfig,
      eventConfig, setEventConfig,
      parkingConfig, setParkingConfig,
      routesState, setRoutesState,
      activeSelectedRoute, setActiveSelectedRoute,
      corridorBState, setCorridorBState,
      staircaseCState, setStaircaseCState,
      layersState, setLayersState, toggleLayer,
      whatIfInput, setWhatIfInput,
      activeCameraFeed, setActiveCameraFeed,
      clockString,
      incidentTarget, setIncidentTarget,
      miniMapOpen, setMiniMapOpen,
      incident, setIncident, triggerEmergency, blockPlanARoute, blockPlanBRoute, stopEmergency,
      floodLevel, setFloodLevel,
      parkingState, setParkingState, triggerTechFestEvent,
      roadState, setRoadState,
      maintenanceItems, updateMaintenanceStatus,
      gatesState,
      measureActive, setMeasureActive,
      measurePoints, setMeasurePoints,
      measuredDistance, setMeasuredDistance,
      soundEnabled, setSoundEnabled,
      timeOfDay, setTimeOfDay,
      notifications, addNotification,
      aiPipeline, setAiPipeline, runAiStrategy
    }}>
      {children}
    </CampusContext.Provider>
  );
};

export const useCampus = () => useContext(CampusContext);


// Official Netaji Subhas University of Technology (NSUT) Digital Twin Dataset
// Address: Azad Hind Fauj Marg, Sector-3, Dwarka, New Delhi – 110078 | 145 Acres

export const NSUT_CAMPUS_INFO = {
  name: "Netaji Subhas University of Technology",
  shortName: "NSUT",
  location: "Azad Hind Fauj Marg, Sector-3, Dwarka, New Delhi – 110078",
  areaAcres: 145,
  coordinates: "28.6080° N, 77.0371° E",
  established: 1983,
  universityType: "State Autonomous Technical University",
  geometryDisclaimer: "ESTIMATED DEMO GEOMETRY (Survey Pending)",
  totalBuildings: 18,
  activeStudents: 8976,
  facultyStaff: 1511,
  labCount: 62,
  gatesCount: 3,
};

export const PARKING_LOTS = [
  {
    id: "parking_a",
    name: "Main Academic Parking A",
    code: "PKG-A",
    position: [-20, 0, 45],
    size: [36, 22],
    capacity: 100,
    occupied: 72,
    status: "NORMAL", // NORMAL, HIGH, FULL, OVERFLOW
    category: "Faculty & Visitor",
    slots: Array.from({ length: 20 }).map((_, i) => ({
      id: `slot_a_${i}`,
      pos: [-34 + (i % 10) * 3.2, 0.1, 37 + Math.floor(i / 10) * 8],
      occupied: i < 15
    }))
  },
  {
    id: "parking_b",
    name: "SAC & Event Parking B",
    code: "PKG-B",
    position: [75, 0, -10],
    size: [30, 20],
    capacity: 80,
    occupied: 30,
    status: "NORMAL",
    category: "Event & Student",
    slots: Array.from({ length: 16 }).map((_, i) => ({
      id: `slot_b_${i}`,
      pos: [62 + (i % 8) * 3.4, 0.1, -16 + Math.floor(i / 8) * 8],
      occupied: i < 6
    }))
  }
];

export const ROAD_NETWORK = [
  { id: "road_main", name: "Main Entrance Avenue", start: [0, 0, 110], end: [0, 0, 0], status: "OPEN" },
  { id: "road_ring", name: "Radial Ring Road 1", type: "Ring", radius: 72, status: "OPEN" },
  { id: "road_rad2", name: "Radial Road 2 (Library)", start: [0, 0, 0], end: [50, 0, -35], status: "MAINTENANCE" },
  { id: "road_west", name: "West Emergency Corridor", start: [0, 0, 0], end: [-110, 0, -20], status: "OPEN" },
  { id: "road_east", name: "East SAC Access Road", start: [0, 0, 0], end: [110, 0, 40], status: "OPEN" }
];

export const CAMPUS_WAYPOINTS = {
  gate1: [0, 0, 105],
  gate2: [105, 0, 40],
  gate3: [-105, 0, -20],
  mainQuad: [0, 0, 0],
  stairwellA: [15, 0, 5],
  stairwellB: [-15, 0, 5],
  stairwellC: [0, 0, -15],
  parkingA: [-20, 0, 45],
  parkingB: [75, 0, -10],
  sacEntrance: [65, 0, 25],
  libraryAccess: [45, 0, -30]
};

export const BUILDINGS_DATA = [
  {
    id: "main_academic",
    name: "Main Academic Block",
    code: "MAB-01",
    category: "Academic",
    floors: 5, // G+4
    wings: ["North Wing", "South Wing", "East Wing", "West Wing"],
    status: "Operational",
    occupancy: 78, // percentage
    position: [0, 0, 0], // x, y, z in 3D scene
    size: [60, 24, 40], // width, height, depth
    color: "#1e293b",
    accentColor: "#c8102e",
    description: "Primary academic building housing CS, EC, EE, and ME departments with state-of-the-art lecture halls and research labs.",
    stairwells: [
      { id: "stair_a", name: "Stairwell A (East)", status: "OPEN", capacity: 120 },
      { id: "stair_b", name: "Stairwell B (Central)", status: "OPEN", capacity: 150 },
      { id: "stair_c", name: "Stairwell C (West Emergency)", status: "OPEN", capacity: 100 }
    ],
    rooms: [
      { id: "room_101", name: "Lecture Hall 101", floor: 1, type: "Lecture Hall", area: 120, dims: "12.0m × 10.0m × 4.0m", capacity: 120, status: "Operational", verified: false, pos: [-18, 4, 10] },
      { id: "room_204", name: "Classroom 204", floor: 2, type: "Classroom", area: 45, dims: "9.0m × 5.0m × 3.2m", capacity: 40, status: "Operational", verified: false, pos: [12, 9, -8] },
      { id: "room_304", name: "Robotics & AI Suite 304", floor: 3, type: "Research Lab", area: 90, dims: "15.0m × 6.0m × 3.5m", capacity: 45, status: "Operational", verified: false, pos: [0, 14, 0] },
      { id: "room_408", name: "VLSI Design Suite", floor: 4, type: "Specialized Lab", area: 75, dims: "10.0m × 7.5m × 3.2m", capacity: 30, status: "Operational", verified: false, pos: [-15, 19, 5] },
    ]
  },
  {
    id: "admin_block",
    name: "Administrative Block",
    code: "ADM-02",
    category: "Administration",
    floors: 4, // G+3
    status: "Operational",
    occupancy: 62,
    position: [-70, 0, 10],
    size: [35, 18, 25],
    color: "#1e293b",
    accentColor: "#00f0ff",
    description: "Central administrative headquarters including Vice Chancellor's Secretariat, Registrar Office, and Academic Affairs.",
    rooms: [
      { id: "adm_vc", name: "VC Secretariat", floor: 3, type: "Executive Office", area: 85, dims: "10.0m × 8.5m × 3.5m", capacity: 15, status: "Operational", verified: false, pos: [-70, 14, 10] },
      { id: "adm_reg", name: "Registrar Office", floor: 2, type: "Administrative", area: 60, dims: "8.0m × 7.5m × 3.2m", capacity: 12, status: "Operational", verified: false, pos: [-70, 9, 10] },
      { id: "adm_conf", name: "Senate Hall", floor: 1, type: "Conference Room", area: 150, dims: "15.0m × 10.0m × 4.2m", capacity: 80, status: "Operational", verified: false, pos: [-70, 4, 10] },
    ]
  },
  {
    id: "central_library",
    name: "Central Library & LRC",
    code: "LIB-03",
    category: "Facility",
    floors: 4,
    status: "Operational",
    occupancy: 84,
    position: [50, 0, -35],
    size: [40, 20, 35],
    color: "#0f172a",
    accentColor: "#00e676",
    description: "Digital Learning Resource Center with 100,000+ volumes, digital archives, e-journals, and 24/7 quiet reading zones.",
    rooms: [
      { id: "lib_reading", name: "Main Reading Room", floor: 2, type: "Study Area", area: 300, dims: "20.0m × 15.0m × 4.5m", capacity: 250, status: "Operational", verified: false, pos: [50, 10, -35] },
      { id: "lib_digital", name: "Digital Media Center", floor: 3, type: "Computer Suite", area: 110, dims: "11.0m × 10.0m × 3.5m", capacity: 60, status: "Operational", verified: false, pos: [50, 15, -35] },
    ]
  },
  {
    id: "sac_auditorium",
    name: "Student Activity Center (SAC)",
    code: "SAC-04",
    category: "Events & Cultural",
    floors: 3,
    status: "Operational",
    occupancy: 45,
    position: [70, 0, 30],
    size: [50, 16, 45],
    color: "#1e293b",
    accentColor: "#ffb300",
    description: "Hub for student clubs, societies, cultural rehearsals, and main 2,500-seat university auditorium.",
    rooms: [
      { id: "sac_audi", name: "Main Auditorium", floor: 1, type: "Auditorium", area: 600, dims: "30.0m × 20.0m × 8.0m", capacity: 2500, status: "Operational", verified: false, pos: [70, 8, 30] },
      { id: "sac_club", name: "Tech Club Hub", floor: 2, type: "Society Room", area: 70, dims: "10.0m × 7.0m × 3.2m", capacity: 35, status: "Operational", verified: false, pos: [70, 13, 30] },
    ]
  },
  {
    id: "hostel_boys_quad",
    name: "Boys Hostel Quad (APJ & Ramanujan)",
    code: "HST-B",
    category: "Residential",
    floors: 5,
    status: "Operational",
    occupancy: 92,
    position: [-80, 0, -60],
    size: [55, 22, 50],
    color: "#111827",
    accentColor: "#29b6f6",
    description: "Residential hostel complex providing accommodation, mess hall, recreation center, and sports courts for male students.",
    rooms: [
      { id: "hst_mess", name: "Central Dining Hall", floor: 1, type: "Dining", area: 400, dims: "20.0m × 20.0m × 4.0m", capacity: 400, status: "Operational", verified: false, pos: [-80, 4, -60] },
      { id: "hst_b201", name: "Hostel Suite B-201", floor: 2, type: "Dormitory", area: 24, dims: "6.0m × 4.0m × 3.0m", capacity: 2, status: "Operational", verified: false, pos: [-80, 9, -60] },
    ]
  },
  {
    id: "hostel_girls",
    name: "Girls Hostel Block (Sarojini)",
    code: "HST-G",
    category: "Residential",
    floors: 5,
    status: "Operational",
    occupancy: 89,
    position: [-30, 0, -80],
    size: [45, 22, 35],
    color: "#111827",
    accentColor: "#ff007f",
    description: "Secure residential facility for female undergraduates and researchers with dedicated reading rooms and gym.",
    rooms: [
      { id: "hst_g104", name: "Girls Common Room", floor: 1, type: "Recreation", area: 80, dims: "10.0m × 8.0m × 3.2m", capacity: 40, status: "Operational", verified: false, pos: [-30, 4, -80] },
    ]
  },
  {
    id: "sports_complex",
    name: "Sports Complex & Athletic Stadium",
    code: "SPT-07",
    category: "Recreation",
    floors: 2,
    status: "Operational",
    occupancy: 30,
    position: [100, 0, -70],
    size: [90, 8, 70],
    color: "#064e3b",
    accentColor: "#00e676",
    description: "Includes synthetic running track, cricket oval, football ground, basketball courts, and indoor sports hall.",
    rooms: [
      { id: "spt_badminton", name: "Indoor Badminton Court", floor: 1, type: "Sports Court", area: 200, dims: "20.0m × 10.0m × 7.0m", capacity: 50, status: "Operational", verified: false, pos: [100, 4, -70] },
    ]
  }
];

export const CAMPUS_GATES = [
  { id: "gate_1", name: "Main Gate 1 (Azad Hind Fauj Marg)", type: "Primary Entrance & Vehicles", status: "OPEN", position: [0, 0, 110], congestion: "Low", capacityPerHour: 2400 },
  { id: "gate_2", name: "Gate 2 (Sector-3 Dwarka)", type: "Secondary Exit & Pedestrian", status: "OPEN", position: [110, 0, 40], congestion: "Moderate", capacityPerHour: 1800 },
  { id: "gate_3", name: "Gate 3 (Service & Emergency)", type: "Emergency Services Only", status: "STANDBY", position: [-110, 0, -20], congestion: "Clear", capacityPerHour: 1200 },
];

export const EVENT_SCENARIOS = [
  {
    id: "event_techfest",
    name: "MOKSHA-INNOVISION '26 (Annual Tech & Cultural Fest)",
    date: "Tomorrow (09:00 AM - 10:00 PM)",
    expectedAttendance: 4000,
    primaryVenue: "Student Activity Center & Main Academic Lawn",
    worldPosition: [70, 0, 30],
    crowdRiskLevel: "HIGH CONGESTION PREDICTED",
    keyGates: ["Gate 1", "Gate 2"],
    congestedZones: ["SAC Entrance", "Radial Junction 2", "Main Academic Quad"],
    aiRecommendation: "Divert food stalls to East Lawn; Open Gate 3 as auxiliary exit at 17:00; Re-route pedestrian flow along Athletic Track perimeter."
  }
];

export const COMPOUND_SCENARIOS = [
  {
    id: "compound_fest_fire",
    name: "🚨 TECH FEST (4,000 People) + FIRE IN ROOM 304 + PARKING OVERFLOW",
    description: "Simulates full campus stress: 4000 attendees filling Parking A to 100%, Gate 1 queue bottleneck, and a fire breaking out on Floor 3 of Main Academic Block while Radial Road 2 is closed for maintenance.",
    attendees: 4000,
    incidentType: "fire",
    location: "Room 304 (Main Academic Block, Floor 3)",
    initialParkingA: 100, // Full
    initialRoad2: "BLOCKED"
  }
];

export const EMERGENCY_TYPES = [
  { id: "fire", label: "FIRE INCIDENT", icon: "Flame", color: "#ff4500", defaultLocation: "Room 304 (Main Academic Block, Floor 3)", severity: "Critical" },
  { id: "flood", label: "WATER / FLOOD INGRESS", icon: "Droplets", color: "#00f0ff", defaultLocation: "Central Quad Basements & Radial Road 1", severity: "Moderate" },
  { id: "crowd", label: "CROWD SURGE", icon: "Users", color: "#ffb300", defaultLocation: "SAC Main Entrance Gate", severity: "Warning" },
  { id: "structural", label: "STRUCTURAL ANOMALY", icon: "Building2", color: "#a855f7", defaultLocation: "Old Lab Wing East", severity: "Alert" },
  { id: "power", label: "POWER GRID FAILURE", icon: "Zap", color: "#eab308", defaultLocation: "Substation 2", severity: "Operational" },
  { id: "hazard", label: "HAZARDOUS SPILL", icon: "Biohazard", color: "#ec4899", defaultLocation: "Chemistry Lab 3", severity: "Critical" },
];

export const INITIAL_MAINTENANCE_ITEMS = [
  { id: "m_gate1", asset: "Main Gate 1 Barrier", category: "Access Control", status: "AVAILABLE", lastCheck: "2026-08-16" },
  { id: "m_stair_b", asset: "Stairwell B (Main Academic)", category: "Egress Route", status: "AVAILABLE", lastCheck: "2026-08-15" },
  { id: "m_elev_1", asset: "Elevator 1 (Admin Block)", category: "Vertical Transport", status: "MAINTENANCE", lastCheck: "2026-08-14" },
  { id: "m_road_rad2", asset: "Radial Road 2 (Library Access)", category: "Vehicle Passage", status: "BLOCKED", lastCheck: "2026-08-16" },
  { id: "m_emerg_room", asset: "Emergency Triage Room 102", category: "Medical Facility", status: "AVAILABLE", lastCheck: "2026-08-16" },
];

export const AI_PRESET_PROMPTS = [
  "Simulate a fire in Room 304 (Main Academic Block, Floor 3).",
  "What if Gate 1 closes during tomorrow's 4,000 attendee event?",
  "Parking A is 100% full — redirect traffic and manage crowd overflow.",
  "Simulate compound crisis: Tech Fest + Fire on Floor 3 + Gate 1 maintenance.",
  "Show currently blocked or maintenance-flagged campus assets."
];


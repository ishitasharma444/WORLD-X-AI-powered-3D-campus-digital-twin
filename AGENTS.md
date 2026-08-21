# AGENTS.md — WORLD-X Engineering Rules & Product Vision

Permanent rules and product vision for WORLD-X. These rules apply to every agent, session, and change. Do not violate them for convenience.

## What WORLD-X Is

WORLD-X is an AI-powered 3D NSUT campus digital twin and emergency/event command center. It turns the physical NSUT campus into a living, interactive 3D environment that can be explored, simulated, and reasoned over by AI, with a deterministic simulation engine as the source of truth for physical/spatial state and validated AI as the decision layer.

## Permanent Engineering Rules

1. WORLD-X is an AI-powered 3D NSUT campus digital twin and emergency/event command center.
2. NEVER rebuild the project from scratch.
3. NEVER replace working functionality with mock/demo functionality.
4. Inspect existing architecture before modifying code.
5. Preserve existing UI and working features unless a change is explicitly required.
6. The 3D campus is the central experience.
7. Use the existing Google Photorealistic 3D Tiles integration where available and supported.
8. NEVER scrape Google Earth or copy proprietary Google assets.
9. Keep Google's visual/geospatial layer separate from WORLD-X semantic and simulation layers.
10. The deterministic simulation engine is the source of truth for: coordinates, building selection, raycasting, incidents, hazards, routing, A*, agent movement, and camera state.
11. AI is NOT allowed to invent: coordinates, buildings, rooms, routes, hazard locations, or simulation state.
12. Every user-selected incident must use the exact selected world position.
13. Never use hardcoded/default incident coordinates when a valid selected location exists.
14. Routing must dynamically react to: hazard location, hazard severity, blocked paths, crowd density, destination, and emergency exits.
15. Humans must follow the actual computed route and waypoint sequence.
16. Human agents must be resettable and replayable.
17. UI controls must actually work. Never create fake buttons or fake features.
18. Do not claim room/building/interior geometry is real unless it has been verified.
19. Keep API keys and secrets out of source control.
20. Every major implementation must be tested by running the application/build and fixing errors.
21. Do not stop after producing a plan. The agent must implement the requested phase.
22. Before making destructive changes, preserve the ability to rollback using Git.

## Product Vision (WORLD-X Requirements)

WORLD-X maintains a persistent Campus World Model (buildings, floors, rooms, routes, gates, facilities, operational constraints, changing conditions) and runs one core loop: Real Campus → 3D Digital Twin → Persistent World State → AI Reasoning + Simulation → Validated Decision → 3D Visualization → Updated World State.

- **Interactive 3D Campus Twin**: explore buildings/floors/rooms, inspect infrastructure, gates/routes/facilities, measure, and ask AI about the campus. The 3D campus is the central experience (Rule 6).
- **AI Event Intelligence**: analyze large events for gate congestion, crowd bottlenecks, parking pressure, route capacity, emergency-access conflicts, and maintenance constraints.
- **Emergency Simulation**: scenario-based simulations (fire, flood, crowd surge, infrastructure incidents, structural hazards, hazardous areas).
- **Crowd Simulation**: model people entering/moving through campus, identify bottlenecks, redistribute flow. Humans follow computed routes and are resettable/replayable (Rules 15–16).
- **Live Maintenance & Campus Updates**: mark gates/staircases/rooms/elevators/roads/parking as closed/maintenance/unavailable; changes influence future AI recommendations.
- **What-If Simulation**: test temporary scenarios without permanently changing the real campus.
- **Adaptive Contingency Planning**: detect when a plan is compromised and automatically recalculate, simulate alternatives, and select a validated Plan B.

### Architecture

- Two independent AI providers (Gemini + Grok) each receive the normalized Campus World State and independently propose strategies. Neither provider directly controls the final decision.
- Pipeline: User/3D UI → FastAPI Orchestrator → (Gemini | Grok) → Simulation Engine → Response Judge Agent → Validated Final Strategy → 3D Campus.
- The **Response Judge Agent** evaluates candidate strategies against the actual World Model and simulation results (route feasibility, topology, capacity, congestion, emergency accessibility, maintenance constraints, evacuation time, robustness, contingency readiness). The deterministic simulation engine remains the source of truth for spatial/simulation state (Rule 10).
- Workflow: Observe → Understand → Generate → Simulate → Judge → Visualize → Adapt.

### Technology Stack

- Frontend: React + TypeScript; Three.js; React Three Fiber + Drei.
- Backend: Python + FastAPI.
- AI: Gemini API + Grok API.
- Database: Supabase PostgreSQL.
- Geographic context: Google Maps Platform (Photorealistic 3D Tiles — Rule 7).
- Simulation: custom deterministic simulation engine.
- API: REST / JSON.

### Data Model

Campus → Buildings → (Floors → Rooms, Facilities); Routes → (Roads, Corridors, Stairs, Gates); Operational State → (Maintenance, Closures, Availability); Events; Incidents; Simulations → (Scenarios, AI Proposals, Results, Judge Decisions).

### Security

- API credentials stay server-side. Never expose private keys in frontend code.
- Protected: GEMINI_API_KEY, GROK_API_KEY, GOOGLE_MAPS_API_KEY, SUPABASE_SERVICE_ROLE_KEY.
- Never commit `.env` or private API keys (Rule 19).

### Scope

WORLD-X is a hackathon prototype demonstrating an AI-powered campus digital twin. Fire/flood/human behavior and exact architectural geometry may be simulation/demo models, not certified safety/engineering models. Treat as decision-support and simulation prototype, not a replacement for certified emergency planning or authorities.

### Roadmap

Phase 1 — Digital Campus (BIM/CAD, accurate geometry, GIS). Phase 2 — Real-Time Campus (IoT, occupancy, live status, weather). Phase 3 — Advanced Simulation (agent-based crowds, physics-informed incidents, dynamic routing). Phase 4 — Autonomous Operations (predictive maintenance, auto incident detection). Phase 5 — Multi-Site / City-Scale Spatial Intelligence.

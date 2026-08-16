WORLD-X 🌐

AI-Powered 3D Campus Digital Twin

Your campus. Alive in 3D. Intelligent by AI.

Team: VECTOR 42
Team Leader: Ishita Sharma
Team Member: Utkarsh Arora

Overview

WORLD-X is an AI-powered 3D campus digital twin that turns a physical campus into a living, interactive environment that can be explored, updated, simulated, and reasoned over by AI.

Instead of treating event planning, maintenance, crowd management, and emergency response as separate systems, WORLD-X maintains a persistent Campus World Model containing buildings, floors, rooms, routes, gates, facilities, operational constraints, and changing conditions.

The core loop is:

REAL CAMPUS
    ↓
3D DIGITAL TWIN
    ↓
PERSISTENT WORLD STATE
    ↓
AI REASONING + SIMULATION
    ↓
VALIDATED DECISION
    ↓
3D VISUALIZATION
    ↓
UPDATED WORLD STATE
    ↺

The campus itself becomes the AI's working environment.

Problem

Campus operations are highly interconnected, but planning is often fragmented across event management, crowd control, maintenance, infrastructure and emergency response.

A gate may close. A staircase may go under maintenance. An emergency facility may become unavailable. Thousands of people may arrive for an event. A route that was safe five minutes ago may no longer be practical.

Traditional static maps and isolated dashboards can show individual facts, but they do not provide a unified answer to:

"Given the campus as it is right now, what should we do next?"

WORLD-X addresses this gap with one persistent digital representation of the campus.

Key Features

🏫 Interactive 3D Campus Twin

Explore buildings, floors and rooms

Inspect campus infrastructure

View operational status

Inspect gates, routes and facilities

Measure spatial elements

Ask AI questions about the campus

🎪 AI Event Intelligence

Analyze events with thousands of attendees and identify:

Gate congestion

Crowd bottlenecks

Parking pressure

Route capacity

Emergency-access conflicts

Maintenance constraints

🚨 Emergency Simulation

Scenario-based simulations for:

🔥 Fire

🌊 Flood

👥 Crowd surge

⚡ Infrastructure incidents

🏗 Structural hazards

☣ Hazardous areas

👥 Crowd Simulation

Model people entering and moving through the campus, identify bottlenecks and redistribute flow.

🛠️ Live Maintenance & Campus Updates

Update the World Model:

Gate 1          → CLOSED
Staircase B     → MAINTENANCE
Emergency Room  → UNAVAILABLE
Elevator 2      → OUT OF SERVICE
Road A          → BLOCKED
Parking B       → CLOSED

These changes influence future AI recommendations.

🔮 What-If Simulation

Test temporary scenarios without permanently changing the real campus:

What if Gate 1 closes?
What if 1,000 additional people arrive?
What if Staircase B becomes unavailable?
What if parking capacity drops by 40%?

🔁 Adaptive Contingency Planning

WORLD-X can re-plan when its original strategy becomes invalid:

PLAN A
  ↓
Route becomes unavailable
  ↓
PLAN A COMPROMISED
  ↓
Recalculate
  ↓
Simulate alternatives
  ↓
Response Judge
  ↓
PLAN B

AI Architecture

WORLD-X uses two independent AI providers:

Gemini

Grok

Both receive the same normalized Campus World State and independently generate candidate strategies.

Neither provider directly controls the final decision.

                 USER / 3D UI
                      │
                      ▼
              ┌───────────────┐
              │    FastAPI    │
              │  Orchestrator │
              └───────┬───────┘
                      │
             ┌────────┴────────┐
             ▼                 ▼
        ┌─────────┐       ┌─────────┐
        │ Gemini  │       │  Grok   │
        └────┬────┘       └────┬────┘
             └────────┬────────┘
                      ▼
             ┌─────────────────┐
             │ Simulation      │
             │ Engine          │
             └────────┬────────┘
                      ▼
             ┌─────────────────┐
             │ Response Judge  │
             │     Agent       │
             └────────┬────────┘
                      ▼
             ┌─────────────────┐
             │ Validated Final │
             │    Strategy     │
             └────────┬────────┘
                      ▼
                 3D CAMPUS

Response Judge Agent

WORLD-X does not simply select whichever AI response sounds better.

The backend Response Judge Agent evaluates candidate strategies against the actual World Model and simulation results.

Evaluation can consider:

Route feasibility

Campus topology

Capacity

Crowd congestion

Emergency accessibility

Maintenance constraints

Evacuation time

Operational feasibility

Robustness

Contingency readiness

Gemini Proposal ──────┐
                      ├──→ Simulation → Judge → Final Strategy
Grok Proposal ────────┘

Technical Workflow

1. Observe

Read the current World State.

2. Understand

FastAPI converts the request and campus state into structured inputs.

3. Generate

Gemini and Grok independently propose strategies.

4. Simulate

The simulation engine tests those strategies.

5. Judge

The Response Judge compares the results against constraints.

6. Visualize

The selected strategy appears directly inside the 3D campus.

7. Adapt

If the world changes, the affected strategy is recalculated.

OBSERVE
   ↓
REASON
   ↓
SIMULATE
   ↓
DECIDE
   ↓
ACT
   ↓
OBSERVE AGAIN

Technology Stack

Layer

Technology

Frontend

React + TypeScript

3D

Three.js

React 3D

React Three Fiber + Drei

Backend

Python + FastAPI

AI

Gemini API + Grok API

Database

Supabase PostgreSQL

Geographic Context

Google Maps Platform

Simulation

Custom deterministic simulation engine

API

REST / JSON

Data Model

Campus
 ├── Buildings
 │    ├── Floors
 │    │    └── Rooms
 │    └── Facilities
 ├── Routes
 │    ├── Roads
 │    ├── Corridors
 │    ├── Stairs
 │    └── Gates
 ├── Operational State
 │    ├── Maintenance
 │    ├── Closures
 │    └── Availability
 ├── Events
 ├── Incidents
 └── Simulations
      ├── Scenarios
      ├── AI Proposals
      ├── Results
      └── Judge Decisions

Project Structure

WORLD-X/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── scenes/
│   │   ├── simulations/
│   │   ├── services/
│   │   └── types/
│   └── package.json
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── agents/
│   │   ├── models/
│   │   ├── providers/
│   │   ├── services/
│   │   ├── simulation/
│   │   └── main.py
│   ├── requirements.txt
│   └── .env.example
├── database/
│   ├── migrations/
│   └── seed/
├── assets/
├── docs/
├── .gitignore
└── README.md

Getting Started

Prerequisites

Install:

Node.js 18+

Python 3.10+

Git

A Supabase project

Gemini API access

Grok API access

Google Maps API access if map functionality is enabled

1. Clone

git clone https://github.com/YOUR_USERNAME/world-x.git
cd world-x

2. Backend Setup

cd backend
python -m venv .venv

Windows

.venv\Scripts\activate

macOS / Linux

source .venv/bin/activate

Install dependencies:

pip install -r requirements.txt

3. Environment Variables

Create:

backend/.env

Example:

GEMINI_API_KEY=your_gemini_key
GROK_API_KEY=your_grok_key
GOOGLE_MAPS_API_KEY=your_google_maps_key

SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_server_only_service_role_key

DATABASE_URL=your_postgres_connection_string

Never commit .env or private API keys.

4. Database

Create the Supabase project and configure the required PostgreSQL tables/migrations for:

Campus

Buildings

Floors

Rooms

Routes

Facilities

Maintenance

Events

Incidents

Simulations

AI proposals

Judge decisions

5. Start Backend

From backend/:

uvicorn app.main:app --reload

Backend:

http://localhost:8000

API documentation:

http://localhost:8000/docs

6. Start Frontend

Open another terminal:

cd frontend
npm install
npm run dev

Open the local URL shown by the development server, commonly:

http://localhost:5173

How to Use WORLD-X

Step 1 — Enter the Campus

Open the application and enter the 3D campus.

Step 2 — Explore

Navigate through buildings, floors and rooms. Hover/select infrastructure to inspect it.

Step 3 — Ask AI

Open AI Command.

Example:

We have an event tomorrow with 4,000 attendees.
Identify possible bottlenecks and recommend the best entry strategy.

Step 4 — Run an Event Scenario

Create the event and analyze:

Crowd density

Gates

Routes

Parking

Emergency access

Recommended strategy

Step 5 — Simulate an Emergency

Emergency
→ Fire
→ Building
→ Floor
→ Room
→ Start Simulation

Step 6 — Change the World

For example:

Gate 1 → CLOSED

Step 7 — Re-run AI

How should we handle the event now?

The AI should use the updated World State.

Step 8 — Test Contingency

Start with Plan A, then intentionally block a critical route.

WORLD-X should detect the failure and generate a validated alternative.

Example Prompts

What could happen during tomorrow's event with 4,000 attendees?

Simulate a fire in Classroom 204 on Floor 3.

Which gate should emergency services use if Gate 1 is closed?

Mark the emergency room as unavailable for tomorrow.

What happens if Gate 2 closes during peak arrival?

Plan A is no longer possible. Generate and validate the best alternative.

Hackathon Demo Flow

The recommended demo:

1. Enter NSUT Digital Twin
          ↓
2. Show the 3D Campus
          ↓
3. Create a 4,000-person event
          ↓
4. Ask AI to analyze the event
          ↓
5. Gemini + Grok generate strategies
          ↓
6. Simulation validates them
          ↓
7. Response Judge selects the best plan
          ↓
8. Visualize recommended routes
          ↓
9. Close a critical staircase/gate
          ↓
10. WORLD-X detects plan failure
          ↓
11. Generate contingency
          ↓
12. Visualize Plan B

The WOW moment

Don't only show the AI's text response.

Change the physical state of the digital campus and watch the recommended strategy change with it.

Security

API credentials must remain server-side.

Never expose private keys in frontend code.

Recommended protected variables:

GEMINI_API_KEY
GROK_API_KEY
GOOGLE_MAPS_API_KEY
SUPABASE_SERVICE_ROLE_KEY

Use environment variables, HTTPS, authentication/authorization, database access policies and audit logging for production deployments.

Current Prototype Scope

WORLD-X is a hackathon prototype demonstrating the architecture and interaction model of an AI-powered campus digital twin.

Detailed fire propagation, flood dynamics, human behavior and exact architectural geometry may be represented as simulation/demo models rather than certified engineering or safety models.

WORLD-X should therefore be treated as a decision-support and simulation prototype, not as a replacement for certified emergency planning, building codes, engineering analysis, or emergency authorities.

Future Roadmap

Phase 1 — Digital Campus

BIM/CAD integration

Accurate building geometry

GIS integration

Phase 2 — Real-Time Campus

IoT sensors

Occupancy data

Access-control systems

Live facility status

Weather data

Phase 3 — Advanced Simulation

Agent-based crowd simulation

Physics-informed incident models

Dynamic pedestrian routing

Real-time incident propagation

Phase 4 — Autonomous Operations

Predictive maintenance

Automatic incident detection

Continuous risk scoring

Multi-scenario planning

Phase 5 — Multi-Site Digital Twins

Campus
  ↓
Multiple Campuses
  ↓
Hospitals / Airports / Venues
  ↓
Large Infrastructure
  ↓
City-Scale Spatial Intelligence

Team

VECTOR 42

Ishita Sharma — Team Leader
Utkarsh Arora — Team Member

Built by Vector 42

WORLD-X — Your campus. Alive in 3D. Intelligent by AI.

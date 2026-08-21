\# WORLD-X — CONTINUE FROM HERE



\## SAFE CHECKPOINT



Current safe Git checkpoint:



7cd4810 checkpoint: working WORLD-X simulation state



DO NOT rollback this checkpoint unless explicitly required.



\---



\## CURRENT VERIFIED WORKING FEATURES



\- Campus 3D experience

\- 3D building selection

\- 3D Sign/Target Marker

\- Simulate Fire Here from 3D marker

\- Fire animation from 3D marker

\- Maintenance panel

\- Gate OPEN/CLOSE

\- Gate state propagates into route validity

\- Closed gates invalidate dependent routes

\- Crowd automatically reroutes

\- Gate reopening restores route validity

\- AI/world-state routing validation

\- Camera rotation stability

\- Production build



\---



\# CURRENT PRIORITY TASK



\## P1 — FIX EMERGENCY PANEL FIRE VISUALIZATION



\### Working flow



3D campus

→ select building/sign marker

→ Simulate Fire Here

→ actual animated FireParticles appear



\### Broken flow



Emergency Panel

→ select location

→ Fire

→ Start Simulation

→ incident details + hazard circle appear

→ actual animated FireParticles DO NOT appear



\### Important



The previous worldPosition/location fix has already been applied.



DO NOT assume this is still a location/worldPosition bug.



The current confirmed difference is:



\- 3D marker flow → actual FireParticles

\- Emergency Panel flow → incident/circle only



The goal is to make both flows use the SAME canonical fire incident representation and SAME FireParticles rendering path.



\---



\## RELEVANT FILES



Inspect ONLY these first:



\- src/components/ui/EmergencyPanel.jsx

\- src/context/CampusContext.jsx

\- src/components/canvas/Campus3DCanvas.jsx

\- src/components/canvas/SpatialEffects.jsx



\---



\## DO NOT MODIFY



Do NOT modify:



\- gatesState

\- routeValidity

\- maintenance logic

\- crowd rerouting

\- CameraRig

\- working 3D marker fire flow

\- routing

\- AI routing validation



\---



\## REQUIRED FIX



Trace both flows:



3D marker

→ Simulate Fire Here

→ triggerEmergency

→ incident

→ incidents\[]

→ Campus3DCanvas

→ FireParticles



Emergency Panel

→ Start Simulation

→ triggerEmergency

→ incident

→ incidents\[]

→ Campus3DCanvas

→ FireParticles



Find why Emergency Panel produces only the hazard circle/callout instead of the actual FireParticles.



Make the smallest possible fix.



Do NOT create a second fire renderer.



Do NOT replace the working fire renderer.



\---



\## ACCEPTANCE TESTS



\### Test 1

Emergency Panel → Central Library → Fire → Start



Expected:

Actual animated FireParticles appear at Central Library.



\### Test 2

Emergency Panel → Main Academic Building → Fire → Start



Expected:

Actual animated FireParticles appear at Main Academic Building.



\### Test 3

Emergency Panel → Auditorium → Fire → Start



Expected:

Actual animated FireParticles appear at Auditorium.



\### Test 4

3D select Central Library → Simulate Fire Here



Expected:

Existing working behavior remains unchanged.



\### Test 5

Create fires at two different locations.



Expected:

Each incident keeps its own location and visualization.



\---



\## VALIDATION



After making the minimal fix:



npm run build



Then manually test the browser.



Do NOT claim browser functionality from build success alone.



STOP after this task.



Do NOT start another task automatically.



\---



\# REMAINING BUGS AFTER P1



After Emergency Fire visualization is fixed, work through these ONE AT A TIME:



1\. Flood 3D visualization

2\. Earthquake option + 3D visualization

3\. Other Hazard 3D visualization

4\. Simulation automatically stops after approximately 30–60 seconds / after plan changes

5\. Event simulation is not working

6\. Layers visibility toggles are not actually affecting the 3D scene

7\. X-Ray only works properly on Main Academic; other buildings/hostels are dark

8\. Notifications button is unresponsive

9\. Admin button is unresponsive

10\. Incorrect date/time at top

11\. Full Plan navigation/warning issue

12\. UI is too complex and needs simplification

13\. Building selection zoom is too aggressive

14\. Analytics needs validation



Do NOT fix all of these together.



One issue → inspect → minimal fix → build → browser test → next issue.



\---



\# FUTURE FULL NSUT 3D MAP



Ishita is creating a much larger/full NSUT 3D campus map.



The final map may contain:



\- multiple Academic buildings

\- multiple Administrative buildings

\- multiple libraries

\- hostels

\- roads

\- gates

\- facilities

\- larger campus geometry



The final 3D map will eventually replace the current smaller/blockout campus geometry.



IMPORTANT:



The WORLD-X core architecture must NOT be rebuilt when the final map arrives.



Keep the existing architecture:



3D Map

→ Campus World Model

→ Maintenance

→ Routing

→ Emergency

→ Hazards

→ Crowd

→ AI validation

→ 3D Visualization



When the final map arrives, update only the geometry/data mapping layer as required:



\- building semantic IDs

\- gate IDs

\- route IDs

\- world coordinates

\- spatial anchors

\- 3D assets

\- building metadata



Do NOT permanently hardcode simulation logic around the current small blockout.



The simulation system must remain scalable to the full NSUT campus.



\---



\# ENGINEERING RULE



Never rebuild WORLD-X from scratch.



Never replace working functionality with mock/demo functionality.



Always inspect existing architecture before modifying it.



Never modify a working subsystem while fixing an unrelated bug.



Every major change must:



1\. Make the smallest required change.

2\. Run npm run build.

3\. Test the actual browser when applicable.

4\. Report exactly what was changed.

5\. Stop.



Do not continue reasoning/reading after the requested task is complete.


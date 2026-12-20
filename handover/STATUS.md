# High Water progress

## 1. Walk and cycle through Chittagong Port
- Built the static host, district, tide, streaming map, instanced quays and ships, controls and pixel HUD. Production build opened at Gate 1 and the bicycle moved without console errors.
- Used the folder name for the public repository and the GitHub author's name and portfolio for About me. Keeping the working handover and design references local except for status and credits. Bangla is pending local review. Simplified fence and vehicle limits, initial ships fixed at berth. Detailed optimisation is due in 7.
- Next up are the board, lashing, hauling and saved runs.

## 2. Book shifts, lash decks, haul containers and resume runs
- Ported the seeded generator, site, run, deck, clock and save functions. Title, character/season/seed choices, pause, history, exports, pass ending and tally slip are live. Opened the production game, booked J-3 and started a stack after riding the port bus without console errors.
- The board can be called from anywhere, the 8 s bus is optional on shorter rides, and the deck groups rods and locks per stack as in the reference. A selectable auto mode works stacks in order. The deck view shows progress in the grid. The 3D load animation is still simplified. Import adds history only.
- Next are yard, delivery, crossings, traffic and the shops.

## 3. Work the yard, deliver by road and row the Karnaphuli
- Yard and rail handling, deliveries, a chart, road traffic, crossings and wakes, energy, dues, mess, tea, tools and yard tickets. Built and bought tea, then rowed from Sadarghat with no console errors.
- Local traffic uses a limited set of nearby lanes. The depot lines up the trailer before the last 12 m of reversing. The stall, sleep and a free sampan can be reached directly between shifts. The yard grid drives the simulation while the yard behind it is static.
- Next are crane handling and the turn-round.

## 4. Control gantries and derricks and sail on high water
- Crane physics, moving load, slow controls, signaller target, dispatching the gang, try-outs, tug departure and the pass flow. Production build opened, booked the haul and paused without console errors.
- Both cranes use the supplied trolley axis. A separate spreader shows the lift while the model jib stays fixed. The job can skip waiting at the end of the turn-round. The full crane and pass play-through stays for milestone 8.
- Next are lighters and cyclone signals.

## 5. Balance lighter cargo and secure the port for cyclone signals
- Lighter holds, loading and trim, bar depths, crossing decisions, night checks, unloading, weighted cyclone tasks, dispatch and weather. Every job type now available. Built, resumed the port bus, reached J-5 and drove without console errors.
- The river passage and bar legs use timed transfers and decisions. The storm pickup goes straight to a chosen task after its travel time. The reference simulation closes lighter work at Alert 4 and the remaining work at landfall. Storm evacuation is represented by tasks.
- Next are seasonal weather, the model set, ship traffic and logbook.

## 6. Bring the seasons, night lighting, tide traffic and ship log to the port
- Added the annual weather cycle, moving rain, floodlight and searchlight, ambient ship arrivals and departures, additional boats, vehicles, landmarks, items and people, and ship records across runs. Opened the logbook and drove at GCB without console errors.
- Heat haze uses ground fog, and the night scene uses the closest tower. Traffic and ship schedules are local approximations. Models are seeded by map feature and surface so some placements depend on ground clearance. No visual checks yet.
- Next are audio, offline use, settings, share PNGs, phone controls, detail levels and credits.

## 7. Add offline play, four music arrangements, accessibility and sharing
- Added a service worker for offline returns, remapping, controller polling, clear type, warning text, motion and music preferences, safe areas, portrait prompt, PNG download, credits, distance-based geometry and instancing. Updated search and social metadata, README, About me and repository description. Production build opened and played on the bike without console errors.
- Suno Create showed zero remaining credits. Instead of purchasing credits, the host plays four original arrangements. Effects are synthesised with MIT-licensed ZzFX. No external service is needed to play. No Bangla reader sign-off or text.bn.js is available, so the release stays in English.
- Next is the final test and balance milestone.

## 8. Check the working port, balance and publish

- Ported the supplied mission and bot suite to run against the TypeScript. Added 12 system checks, a ten-route ground check and Playwright sessions. Fixed tide predictions immediately after a high, missing delivery terminals, rail-yard access, warning time in traffic, crossing direction after a return trip, and late pay while waiting for a pilot. Ship moves now use the deck socket height and the live tide. The host can interrupt a shift with a cyclone and resume the previous job. Added the day offset to sailing times.
- The suite checked 2,808 offers and played 6,593 simulated jobs, including 155 successful try-outs. A separate progression check stepped through 200 bookings at each of 13 places in four seasons, 10,400 in all. That check advances stages directly. The wallet check played a lashing job from the board through payday. Tests also cover all five district doors, all job stage panels, lifts at high and low tide, and crew controls.
- The careful yard bot averaged 1.86 rehandles per shift versus 4.51 on the nearest free slot. The reference crane bot took 67.63 s per move with 0.03 knocks. The crew prioritising heavy cyclone tasks averaged 87% secure and won every trial. Doing nothing never won.
- The GCB quay measures 2,288 m. Across the middle berth at half tide the river measured 698 m at GCB, 595 m at CCT and 507 m at NCT. Each of ten five-minute routes samples 192 projected points per second against the movement rules. The lowest accessible share was 73.4%. This estimates ground access from the camera and map, without measuring screen occlusion.
- Playwright checked 60-second desktop and phone-sized Chromium sessions, exact saved deck restoration, offline reloads and disabled storage. Chrome, Edge, Firefox and phone-sized WebKit reached the board. Twelve additional phone scenes started from generated checkpoints. The last pass punch ended the run, and the browser saved a 1,200 × 630 PNG. Screenshots led to a shorter phone board, persistent controls for long lists and clearer views of the working deck, loading berth and Sadarghat.
- On the 844 × 390 test viewport, sampled work scenes peaked at 104 WebGL draws and 168,762 triangles. The initial local page resource bodies totalled about 3.75 MB before the offline cache filled. Scenery is batched with simpler containers at distance. Browser measurements used software rendering and viewport emulation. They do not establish frame rate on hardware. Some steps still allocate temporary objects. The tests cover representative shifts, not every possible traffic encounter, placement or device.
- Next verification needs a mid-range Android phone and an iPhone for sustained frame rate and touch testing, plus native Safari. Bangla remains pending review by a Chittagong reader. The timed river and storm trips, simplified road traffic and yard backdrop, and original browser music described above remain in this release.

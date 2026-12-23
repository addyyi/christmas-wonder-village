# Christmas Wonder Village — World Design

## Coordinate System & Playable Bounds
- **Playable valley**: `140 × 140` world units (`x ∈ [-68, 68]`, `z ∈ [-68, 68]`), enclosed by natural snow banks, split-rail fencing, dense pine forest, and an outer snow-capped alpine mountain ring (`radius ≈ 95–155`).
- **Terrain**: Gently undulating winter valley (`getTerrainHeight(x, z)`) kept smoothly level inside the Town Square, Candy Cane Street, Workshop interior, and Santa's Landing deck; gently recessed around the Frozen Lake basin (`y = -0.35` ice surface) and rising along outer hillside slopes.

## Five Interconnected Locations + Entrance
| Location | Center `(x, z)` | Key Features |
|---|---|---|
| **Village Entrance** | `(0, 44)` | Timber archway framing the road straight north (`-Z`) into Town Square. Player spawns at `(0, 38)` facing the illuminated tree. |
| **Christmas Town Square** | `(0, 0)` | Central 14m Christmas Tree in circular stone planter, cobblestone ring plaza, market booths, benches, lampposts, Clocktower Town Hall at `(0, -24)`, notice board. |
| **Santa's Workshop** | `(-34, -22)` | Stone-and-timber workshop with rotating waterwheel over the west creek, opening double oak doors, walkable cozy interior with fireplace, toy workbenches, and gift shelves. |
| **Candy Cane Street** | `(26, 20)` | Curved festive market street connecting south entrance/east cottages to Town Square: half-timbered shops, wooden market stalls, candy canes, hanging signs, glowing braziers, benches. |
| **Frozen Lake** | `(-28, 26)` | Organic cracked ice basin with wooden docks, arched footbridge over the connecting creek, lakeside boathouse with crackling shore campfire, snow-covered boulders, lanterns. |
| **Santa's Landing** | `(36, -24)` | Elevated hillside timber deck & launch ramp with ornate sleigh, stone-pillared lantern railing, log reindeer stable, fenced paddock, 4 animated reindeer. |

## Five Hidden Presents Quest
Each present is a distinct, warmly glowing, ribbon-wrapped gift box with a gentle hovering sparkle halo and `[E] Collect Present` prompt:
1. **Town Square** — Tucked beside the Clocktower steps (`(5.5, -16.5)`).
2. **Candy Cane Street** — Behind the festive baker's market stall (`(33, 18)`).
3. **Frozen Lake** — At the end of the lakeside wooden pier (`(-20, 29)`).
4. **Santa's Workshop** — Inside Santa's Workshop beside the roaring hearth (`(-37.5, -22.5)`).
5. **Santa's Landing** — Beside the hay bales in the reindeer landing deck ramp (`(30.5, -20.5)`).

Collecting all 5 presents unlocks the **Christmas Tree Lighting Ceremony** at the center of Town Square.

## State & Persistence Architecture
In strict compliance with the Cloud-Only Development Rule, **no browser `localStorage` or `IndexedDB`** is used. All progress and session state live cleanly in an in-memory Zustand store abstracted behind a `ProgressPersistenceAdapter` interface (`src/game/persistence.ts`) ready for future cloud backend integration.

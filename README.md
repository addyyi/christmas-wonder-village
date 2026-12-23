# Christmas Wonder Village

A browser-based 3D winter exploration adventure game built with **React**, **TypeScript**, **Vite**, **Three.js**, **React Three Fiber**, and **Zustand**.

## Five Interconnected Locations
1. **Christmas Town Square** — Central 14m Christmas Tree with interactive lighting ceremony, Clocktower Town Hall, market stalls, benches, notice board, and flanking alpine cottages (plus the timber Village Entrance archway).
2. **Santa's Workshop** — Stone-and-timber alpine workshop with a rotating wooden waterwheel, opening double oak doors, and a walkable interior featuring a roaring stone hearth fireplace, toy workbenches, and gift shelves.
3. **Candy Cane Street** — Curved festive market street lined with half-timbered townhouses, wooden market stalls, striped candy canes, glowing braziers, and warm street lanterns.
4. **Frozen Lake** — Cracked ice basin with wooden docks, arched footbridge, lakeside boathouse cabin, crackling shore campfire, snow-capped boulders, and benches.
5. **Santa's Landing** — Elevated timber deck & launch ramp with Santa's royal sleigh, log reindeer stable, hay bales, paddock fence, and four articulated animated reindeer.

## Controls
- **Desktop**: `WASD` / Arrow keys to move, `Shift` to sprint, drag mouse (or double-click for pointer lock) to rotate camera, `E` to interact, `Esc` to pause / release pointer lock.
- **Mobile / Touch**: Left virtual joystick, right camera swipe area, Sprint button, and Interact button.

## Quest
Discover **5 hidden Christmas presents** tucked across the five village locations to unlock and activate the **Christmas Tree Lighting Ceremony** in Town Square.

## Graphics & Audio
- Three live graphics presets: **Low**, **Balanced**, **High**.
- Original procedural Web Audio API sound engine (winter wind, gentle music-box ambience, crunching snow footsteps, chimes, and celebration fanfare) with independent Music/SFX toggles and volume sliders.

## Cloud-Only Persistence
Per the project requirements, **no browser `localStorage` or `IndexedDB` writes** are performed. Session progress uses an in-memory adapter behind `src/game/persistence.ts` so a cloud backend can be attached later.

## Documentation
- [docs/ART_DIRECTION.md](docs/ART_DIRECTION.md)
- [docs/REFERENCE_ANALYSIS.md](docs/REFERENCE_ANALYSIS.md)
- [docs/ASSET_MANIFEST.md](docs/ASSET_MANIFEST.md)
- [docs/WORLD_DESIGN.md](docs/WORLD_DESIGN.md)

## Development
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

# Christmas Wonder Village (v2.0)

A browser-based 3D winter exploration & educational adventure game built with **React**, **TypeScript**, **Vite**, **Three.js**, **React Three Fiber**, and **Zustand**.

## Seven Interconnected Locations + Entrance
1. **Christmas Town Square** — Central 14m Christmas Tree (instanced bulbs & ornaments, interactive lighting ceremony), animated **Santa Claus**, Clocktower Town Hall, market stalls, benches, notice board, flanking alpine cottages, and the timber Village Entrance archway.
2. **Christmas History Museum** — Classical alpine Heritage Hall east of the Clocktower featuring three interactive historical exhibits linking directly to the Christmas Encyclopedia.
3. **Santa's Residence** — Cozy hillside log house with glowing bay windows, fireplace chimney, Letters to Santa mailbox, and animated **Mrs. Claus** welcoming visitors.
4. **Santa's Workshop** — Stone-and-timber workshop with rotating waterwheel, opening double oak doors, walkable interior with roaring hearth fireplace, toy workbenches, shelves, and **3 animated workshop elves**.
5. **Candy Cane Street** — Festive market lane lined with half-timbered townhouses, wooden stalls, oversized candy canes, glowing braziers, and warm lanterns.
6. **Frozen Lake** — Cracked ice basin with wooden docks, arched footbridge, boathouse cabin, campfire, snow-capped boulders, and benches.
7. **Santa's Landing** — Elevated launch deck & ramp with Santa's royal sleigh, North Pole myth-vs-geography signpost, log reindeer stable, **stable caretaker elf**, and **4 articulated animated reindeer** (with hooves, eyes, ears, harness bells, and Rudolph folklore tribute).

## Interactive Christmas Encyclopedia & Journal (`J`)
- **14 Categories (A–N)** covering Christmas history, the Nativity, Saint Nicholas, Santa Claus (debunking the Coca-Cola red-suit myth), Mrs. Claus, elves, reindeer biology vs. mythology, North Pole geography vs. lore, trees, decorations, **18 countries (including India's diverse regional traditions)**, festive food, Christmas music, and an **interactive Timeline**.
- **Evidence Classifications** clearly separating `Documented History`, `Religious Tradition`, `Folklore & Legend`, `Modern Cultural Tradition`, and `Fictional Christmas Mythology`.
- **3-Level Reading Depth** (Quick Fact / Explore / Deep History), search, bookmarks, source references, **7-topic Quizzes**, **Missions**, **Achievements**, and an **Interactive Map with Fast Travel**.

## Controls
- **Desktop**: `WASD` / Arrow keys to move, `Shift` to sprint, drag mouse (or double-click for pointer lock) to rotate camera, `E` to interact, `J` to open Journal & Encyclopedia, `Esc` to pause / close modal.
- **Mobile / Touch**: Left virtual joystick, right camera swipe pad, Sprint & Interact buttons.

## Graphics, Day/Night Cycle & Audio
- Four live **Time of Day** modes: **Morning**, **Afternoon**, **Evening (Blue Hour)**, and **Night**.
- Adaptive **Graphics Presets** (`Low`, `Balanced`, `High`) plus fine controls for shadow resolution, resolution scale, GPU shader snow density, view distance, effects, and reduced motion.
- Procedural Web Audio API engine with independent **Master**, **Music Box**, **Winter Wind Ambience**, and **SFX / Sleigh Bells** channels.

## Cloud-Only Persistence
Per the existing project architecture, **no browser `localStorage` or `IndexedDB` writes** are performed. Versioned, sanitized session progress lives behind `src/game/persistence.ts` ready for cloud backend integration.

## Development
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

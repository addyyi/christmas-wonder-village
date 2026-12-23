# Christmas Wonder Village — Asset Manifest

## Strategy & Honesty Statement
To guarantee **zero broken external asset dependencies**, **zero licensing ambiguity**, **instant cloud-first portability**, and **consistent visual art direction** inside the connected GitHub repository, all runtime 3D assets and PBR textures in v1.0 are **original, modular, multi-part procedural geometries and high-resolution Canvas-generated PBR texture sets (albedo + bump/normal + roughness)** authored directly in `src/game/`.

No external copyrighted files or temporary local paths are referenced. Every building, prop, tree, reindeer, sleigh, and character is constructed from articulated architectural/anatomical sub-assemblies with bevelled trims, stone foundations, mullions, rafters, snow blankets, and practical lighting — never single primitive boxes or capsules.

## Runtime Procedural PBR Textures (`src/game/textures.ts`)
| Asset | Resolution | Maps | Usage |
|---|---|---|---|
| Powdery Snow | 512×512 | Albedo, Bump, Roughness | Terrain, roofs, snow caps |
| Cobblestone Road | 512×512 | Albedo, Bump, Roughness | Town Square ring, Candy Cane Street |
| Dressed Alpine Stone | 512×512 | Albedo, Bump, Roughness | Foundations, chimneys, workshop base, planter |
| Weathered Timber Planks | 512×512 | Albedo, Bump, Roughness | Chalet walls, docks, decks, interiors, stalls |
| Half-Timber Plaster | 512×512 | Albedo, Bump, Roughness | Upper stories of Town Square & market buildings |
| Cracked Frozen Ice | 512×512 | Albedo, Bump, Roughness | Frozen Lake & connecting creek |
| Forged Dark Iron | 256×256 | Albedo, Roughness | Lanterns, hinges, brackets, stove/fireplace grates |
| Warm Mullioned Window | 256×256 | Albedo, Emissive | Frosted glass with glowing interior panes |
| Distressed Painted Wood | 256×256 | Albedo, Roughness | Pine-green shutters & burgundy market accents |

## 3D Asset Modules (`src/game/assets/`)
| Asset | Type | Details |
|---|---|---|
| `AlpineHouse` | Multi-part architectural | Stone plinth, timber/stucco walls, wraparound balcony, shutters, glowing mullioned windows, steep snow roof with retention logs, icicles, stone chimney with smoke, firewood stack, garlands. |
| `ClocktowerHall` | Landmark architectural | Grand Town Hall overlooking Town Square with arched stone portal, twin dormers, belfry clocktower with illuminated dial. |
| `SantasWorkshop` | Enterable hero building | Stone ground floor, timber upper floor, gabled dormers, rotating wooden waterwheel, covered porch steps, opening double oak doors, full walkable interior (exposed trusses, roaring stone fireplace, toy workbenches, shelves, hanging cage lanterns). |
| `ChristmasTree` | Hero landmark | 15m multi-tiered bough structure with snow tips, spiral warm garlands, ornaments, ribbon wraps, faceted glowing star topper, circular stone planter piled with gifts & crates, full celebration sequence. |
| `SleighAndReindeer` | Hero ensemble | Elevated timber deck & ramp, stone-pillared railing, ornate curved burgundy & brass sleigh with lanterns, log reindeer stable, hay bales, 4 articulated animated reindeer with antlers. |
| `MarketStall` & Street Props | Modular props | Snow-roofed timber booths, candy canes, wrought-iron hanging shop signs, barrels, benches, firewood racks, glowing braziers, festive wreaths. |
| `EntranceArchway` | Landmark gateway | Heavy timber truss gateway on stone plinths with icicles, fairy-light garland, twin hanging lanterns, split-rail fencing. |
| `PineVegetation` | Instanced multi-variety | Tall narrow spruce, full conical fir, spreading Scots pine, saplings with snow-dusted branch tiers. |
| `PlayerCharacter` | Articulated rig | Hierarchical rig matching Ref 11 (hooded navy/green parka, beanie, scarf, leather/canvas backpack, cargo pants, winter boots) with Idle, Walk, Run, Turn procedural animation. |
| `Snowfall` | GPU points particle system | Multi-layer drifting snowfall with gentle wind; density adapts to Low / Balanced / High graphics quality. |

## Optional Future GLB/glTF Upgrade Path
The modular component boundaries allow any hero asset (`PlayerCharacter`, `Sleigh`, `Reindeer`, `SantasWorkshop`, `AlpineHouse`) to be swapped for an external CC0/licensed GLB loaded via `@react-three/drei`'s `useGLTF` if desired in a future iteration.

import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { audioEngine } from '../audio';
import { runtimeInput, useGameStore } from '../store';
import { InteractableDef } from '../types';
import { PRESENTS_DATA, getTerrainHeight } from '../worldData';

/**
 * Unified proximity interaction system linking 3D village exploration
 * directly to NPC dialogue, missions, presents, and the Christmas Encyclopedia.
 */
export function InteractionSystem() {
  const staticInteractables = useMemo<InteractableDef[]>(() => {
    const museumY = getTerrainHeight(17.5, -24.5);
    const houseY = getTerrainHeight(35, -2);
    const landingY = getTerrainHeight(36, -24);
    const workshopY = getTerrainHeight(-35, -22);

    return [
      {
        id: 'christmas_tree',
        kind: 'tree',
        prompt: 'LIGHT CHRISTMAS TREE',
        position: [0, 0, 0],
        radius: 5.2,
      },
      {
        id: 'npc_santa',
        kind: 'npc_santa',
        prompt: 'SPEAK WITH SANTA CLAUS',
        position: [3.6, 0, 4.5],
        radius: 3.1,
        npcKey: 'santa',
        unlockEntryIds: ['santa_claus_overview', 'saint_nicholas_bio', 'moore_poem_1823', 'thomas_nast_santa', 'sundblom_coca_cola'],
      },
      {
        id: 'npc_mrs_claus',
        kind: 'npc_mrs_claus',
        prompt: 'SPEAK WITH MRS. CLAUS',
        position: [30.65, houseY + 0.48, -0.6], // local [1.4, 0.48, 4.35] rotated -PI/2 at (35, -2)
        radius: 3.4,
        npcKey: 'mrs_claus',
        unlockEntryIds: ['mrs_claus_origins', 'christmas_food_sweets'],
      },
      {
        id: 'npc_elf_porch',
        kind: 'npc_elf',
        prompt: 'TALK TO WORKSHOP ELF',
        position: [-32.6, workshopY, -16.1],
        radius: 3.0,
        npcKey: 'elf_workshop',
        unlockEntryIds: ['santa_elves_lore'],
      },
      {
        id: 'npc_elf_stable',
        kind: 'npc_elf',
        prompt: 'TALK TO STABLE ELF',
        position: [37.8, landingY, -21.4],
        radius: 3.0,
        npcKey: 'elf_stable',
        unlockEntryIds: ['reindeer_biology', 'eight_reindeer_and_myth'],
      },
      {
        id: 'workshop_door',
        kind: 'workshop_door',
        prompt: "ENTER SANTA'S WORKSHOP",
        position: [-35, getTerrainHeight(-35, -17.5), -17.5],
        radius: 3.6,
      },
      {
        id: 'museum_door',
        kind: 'museum_door',
        prompt: 'OPEN HISTORY MUSEUM',
        position: [17.5, museumY, -21.2],
        radius: 2.8,
      },
      {
        id: 'santas_house_door',
        kind: 'santas_house_door',
        prompt: "OPEN SANTA'S RESIDENCE",
        position: [31.6, houseY, -2.0],
        radius: 2.8,
      },
      {
        id: 'santas_mailbox',
        kind: 'mailbox',
        prompt: 'CHECK LETTERS TO SANTA',
        position: [29.8, houseY, -3.9],
        radius: 2.8,
        title: 'Letters to Santa Mailbox',
        subtitle: "SANTA'S RESIDENCE",
        description:
          'Writing letters to Santa became popular in the 19th century as postal systems expanded. Today Canada Post assigns Santa the playful postal code H0H 0H0, and France guarantees replies by law since 1962!',
        unlockEntryIds: ['santa_claus_overview', 'country_canada', 'country_france'],
      },
      {
        id: 'north_pole_post',
        kind: 'north_pole_post',
        prompt: 'INSPECT NORTH POLE SIGNPOST',
        position: [26.5, landingY, -19.4],
        radius: 3.0,
        title: 'Myth vs. Geography: The North Pole',
        subtitle: 'ARCTIC OVERLOOK',
        description:
          'Santa’s snowy village is beloved fictional Christmas mythology—popularized by Thomas Nast in the 1860s. In reality, the geographic North Pole (90°N) sits on shifting sea ice over the Arctic Ocean, roughly 4,000 meters deep.',
        unlockEntryIds: ['north_pole_geography', 'country_finland'],
      },
      {
        id: 'santas_sleigh',
        kind: 'sleigh',
        prompt: "INSPECT SANTA'S SLEIGH",
        position: [29.4, landingY + 1.0, -24.6],
        radius: 4.3,
        title: "Santa's Royal Sleigh & Reindeer",
        subtitle: "SANTA'S LANDING",
        description:
          'Flying reindeer belong to Christmas folklore, debuting with eight named reindeer in the 1823 poem "A Visit from St. Nicholas." Rudolph joined in 1939 via Robert L. May’s Montgomery Ward coloring booklet!',
        unlockEntryIds: ['eight_reindeer_and_myth', 'rudolph_origin', 'reindeer_biology'],
      },
      {
        id: 'reindeer_stable',
        kind: 'reindeer_stable',
        prompt: 'LEARN ABOUT REINDEER',
        position: [42.0, landingY, -21.0],
        radius: 4.2,
        title: 'Real-World Reindeer (Rangifer tarandus)',
        subtitle: 'ARCTIC BIOLOGY',
        description:
          'Reindeer are the only deer species where BOTH males and females grow antlers. Males usually shed theirs after autumn while females keep theirs through winter—meaning antlered reindeer on Christmas Eve would biologically be female!',
        unlockEntryIds: ['reindeer_biology', 'rudolph_origin'],
      },
      {
        id: 'museum_exhibit_dec25',
        kind: 'museum_exhibit',
        prompt: 'EXHIBIT: ORIGINS OF DEC 25',
        position: [14.7, museumY, -20.0],
        radius: 2.5,
        title: 'Exhibit I — Early Christmas & December 25',
        subtitle: 'DOCUMENTED HISTORY',
        description:
          'The earliest surviving record of Christmas celebrated on December 25 is Rome’s Depositio Martyrum (336 CE, copied inside the Chronograph of 354 CE). Historians weigh both the Calculation Theory (9 months from March 25) and the Solar/Solstice Theory.',
        unlockEntryIds: ['december_25_origins', 'early_christmas_history', 'nativity_story', 'nativity_scenes'],
      },
      {
        id: 'museum_exhibit_nick',
        kind: 'museum_exhibit',
        prompt: 'EXHIBIT: SAINT NICHOLAS',
        position: [17.5, museumY + 0.16, -23.55],
        radius: 2.3,
        title: 'Exhibit II — Saint Nicholas & Sinterklaas',
        subtitle: 'FOLKLORE & HISTORY',
        description:
          'Saint Nicholas is remembered as a 4th-century Christian bishop of Myra (modern Demre, Turkey), though contemporary records of his specific life events are scarce. Dutch Sinterklaas traditions later gave English the name "Santa Claus."',
        unlockEntryIds: ['saint_nicholas_bio', 'sinterklaas_evolution', 'country_netherlands'],
      },
      {
        id: 'museum_exhibit_world',
        kind: 'museum_exhibit',
        prompt: 'EXHIBIT: GLOBAL CHRISTMAS',
        position: [20.3, museumY, -20.0],
        radius: 2.5,
        title: 'Exhibit III — Christmas Around the World',
        subtitle: 'CULTURAL DIVERSITY',
        description:
          'Explore 18 countries in your Encyclopedia—including India’s diverse regional traditions (Goa’s kuswar & bebinca, Kerala’s plum cake & paper stars, Kolkata’s Bow Barracks, and Northeast India’s community choirs), Japan’s strawberry cake, and Australia’s summer beach gatherings!',
        unlockEntryIds: ['country_india', 'country_germany', 'country_uk', 'country_japan', 'country_australia', 'country_philippines', 'country_mexico', 'country_brazil'],
      },
      {
        id: 'notice_board',
        kind: 'notice_board',
        prompt: 'READ NOTICE BOARD',
        position: [-4.5, 0, 13.8],
        radius: 3.0,
        title: 'Wonder Village Guide',
        subtitle: 'VILLAGE NOTICE',
        description:
          'Welcome to Christmas Wonder Village! Find 5 hidden gifts across the village to light the Town Square Tree. Visit Santa, Mrs. Claus, the Elves, the History Museum (east of Clocktower), and press [J] anytime to open your interactive Christmas Encyclopedia, Timeline, Map & Quizzes!',
        unlockEntryIds: ['what_is_christmas', 'advent_christmas_eve'],
      },
      {
        id: 'candy_stall_info',
        kind: 'market_stall',
        prompt: 'VISIT BAKERY STALL',
        position: [26.8, getTerrainHeight(26.8, 14.5), 14.5],
        radius: 3.2,
        title: 'Candy Cane Bakery Stall',
        subtitle: 'CANDY CANE STREET',
        description:
          'Warm cinnamon, spiced cider, gingerbread, Stollen, and Goan bebinca inspire this festive market lane! Did you know historians found no 17th-century document verifying the 1670 Cologne choirmaster candy cane story?',
        unlockEntryIds: ['candy_cane_history', 'christmas_food_sweets', 'country_india', 'country_germany'],
      },
      {
        id: 'lantern_sq_sw',
        kind: 'lantern',
        prompt: 'TOGGLE LANTERN',
        position: [-5.2, 0, 10.6],
        radius: 2.3,
        lanternGroup: 'sq_sw',
      },
      {
        id: 'lantern_sq_se',
        kind: 'lantern',
        prompt: 'TOGGLE LANTERN',
        position: [5.2, 0, 10.6],
        radius: 2.3,
        lanternGroup: 'sq_se',
      },
      {
        id: 'workshop_workbench',
        kind: 'toy_workbench',
        prompt: 'ASSEMBLE & WRAP A TOY',
        position: [-32.4, workshopY + 0.16, -21.6],
        radius: 3.0,
      },
      {
        id: 'reindeer_feed_trough',
        kind: 'reindeer_feed',
        prompt: 'FEED THE REINDEER',
        position: [38.6, landingY, -22.4],
        radius: 3.2,
      },
      {
        id: 'santas_writing_desk',
        kind: 'santas_desk',
        prompt: "INSPECT SANTA'S LEDGER DESK",
        position: [35.6, houseY + 0.16, -2.0],
        radius: 2.8,
      },
      {
        id: 'town_wishing_bell',
        kind: 'wishing_bell',
        prompt: 'RING VILLAGE WISHING BELL',
        position: [4.5, 0, 13.8],
        radius: 2.6,
      },
    ];
  }, []);

  useEffect(() => {
    runtimeInput.interactHandler = () => {
      const store = useGameStore.getState();
      const target = store.activeInteractable;
      if (!target) return;

      switch (target.kind) {
        case 'present':
          if (target.presentId) {
            audioEngine.playPresentCollect();
            store.collectPresent(target.presentId);
          }
          break;
        case 'tree':
          if (store.collectedPresentIds.length >= PRESENTS_DATA.length && !store.treeLit) {
            audioEngine.playCelebration();
          } else {
            audioEngine.playInteract();
          }
          store.triggerTreeCelebration();
          break;
        case 'workshop_door':
          audioEngine.playInteract();
          store.toggleWorkshopDoor();
          break;
        case 'museum_door':
          audioEngine.playInteract();
          store.toggleMuseumDoor();
          break;
        case 'santas_house_door':
          audioEngine.playInteract();
          store.toggleHouseDoor();
          break;
        case 'lantern':
          if (target.lanternGroup) {
            audioEngine.playInteract();
            store.toggleLanternGroup(target.lanternGroup);
          }
          break;
        case 'npc_santa': {
          audioEngine.playSleighBells();
          store.markNpcMet('santa', target.unlockEntryIds);
          const foundCount = store.collectedPresentIds.length;
          const remaining = PRESENTS_DATA.filter((p) => !store.collectedPresentIds.includes(p.id));
          const nextClue = remaining[0];

          const lines = store.treeLit
            ? [
                'Merry Christmas, dear friend! Look how brightly our great Town Square Tree shines across the alpine valley!',
                'Because of you, all five gifts are back where they belong. Feel free to keep exploring our History Museum, helping elves at the Workshop, and feeding the reindeer!',
              ]
            : foundCount >= PRESENTS_DATA.length
            ? [
                'Ho, ho, ho! Incredible work—you found ALL FIVE hidden gifts!',
                'Step right up beside the great Town Square Christmas Tree behind me and press [E] to begin our lighting ceremony!',
              ]
            : foundCount > 0
            ? [
                `Splendid progress! You have already gathered ${foundCount} of the ${PRESENTS_DATA.length} lost gifts.`,
                `Keep exploring the village—every lantern path leads to a story. Would you like a clue for one of the remaining gifts?`,
              ]
            : [
                'Ho, ho, ho! Welcome to Christmas Wonder Village, traveler!',
                'Five special gifts are tucked around our village. Find them all to light our great Town Square Tree—and visit the History Museum east of the Clocktower to separate history from folklore!',
              ];

          const choices = [
            ...(nextClue
              ? [
                  {
                    label: 'Give me a clue for a missing gift',
                    nextLines: [
                      `Let me check my ledger... Ah! Keep an eye out for the ${nextClue.label}.`,
                      `Clue: "${nextClue.clue}"`,
                    ],
                  },
                ]
              : []),
            {
              label: 'Where did Santa Claus come from?',
              nextLines: [
                'I grew out of centuries of stories: the generous 4th-century bishop Saint Nicholas of Myra, Dutch Sinterklaas, the 1823 poem "A Visit from St. Nicholas," Thomas Nast’s 1860s illustrations, and Haddon Sundblom’s warm paintings from 1931.',
                'Important note: Coca-Cola did NOT invent me—red suits appeared decades earlier, though Sundblom’s 1931 paintings made the cozy modern look famous worldwide!',
              ],
              entryId: 'santa_claus_overview',
            },
            {
              label: 'What else can I do in the village?',
              nextLines: [
                'Open Santa’s Workshop to help the elves craft wooden toys, visit Santa’s Landing to feed the reindeer, or stop by my Residence to inspect my letter ledger.',
                'Press [V] anytime to switch between First-Person and Third-Person views, and [J] to open your Christmas Encyclopedia!',
              ],
            },
          ];

          store.setDialogueModal({
            speaker: 'Santa Claus',
            role: 'Wonder Village Host',
            badge: store.treeLit ? 'Celebration Active' : `Gifts: ${foundCount}/5`,
            lines,
            entryId: 'santa_claus_overview',
            choices,
          });
          break;
        }
        case 'toy_workbench':
          audioEngine.playCraft();
          store.craftToy();
          break;
        case 'reindeer_feed':
          audioEngine.playSleighBells();
          store.feedReindeer();
          break;
        case 'santas_desk':
          audioEngine.playInteract();
          store.inspectSantasDesk();
          store.setInfoModal({
            title: "Santa's Writing Desk & Wish Ledger",
            subtitle: "SANTA'S RESIDENCE",
            body: 'Stacked beside a brass inkwell are handwritten wish lists from children across the globe—reminders of kindness, family, and winter traditions. Commercial Christmas cards began in London in 1843 when Sir Henry Cole commissioned John Callcott Horsley to illustrate the very first printed holiday card.',
            badge: 'Workshop & Residence',
            entryId: 'christmas_cards_history',
          });
          break;
        case 'wishing_bell':
          audioEngine.playSleighBells();
          store.ringWishingBell();
          break;
        case 'npc_mrs_claus':
          audioEngine.playInteract();
          store.markNpcMet('mrs_claus', target.unlockEntryIds);
          store.setDialogueModal({
            speaker: 'Mrs. Claus',
            role: 'Keeper of the Hearth',
            badge: 'Fictional Mythology',
            lines: [
              'Come warm your hands near our porch, dear traveler!',
              'Would you believe my character first appeared in print in 1849, and poet Katharine Lee Bates gave me a spirited sleigh-ride poem in 1889? I belong to modern Christmas storytelling rather than ancient history.',
              'Don’t forget to check our Encyclopedia for festive sweets around the world—from German Stollen and Italian panettone to Goan bebinca and Kerala plum cake!',
            ],
            entryId: 'mrs_claus_origins',
          });
          break;
        case 'npc_elf':
          audioEngine.playInteract();
          store.markNpcMet(target.npcKey ?? 'elf', target.unlockEntryIds);
          store.setDialogueModal({
            speaker: target.npcKey === 'elf_stable' ? 'Stable Elf' : 'Workshop Elf',
            role: target.npcKey === 'elf_stable' ? 'Reindeer Caretaker' : 'Toy Maker',
            badge: 'Folklore & Fiction',
            lines:
              target.npcKey === 'elf_stable'
                ? [
                    'We’re keeping the paddock cozy and stocked with hay! Remember: real Arctic reindeer (Rangifer tarandus) are amazing swimmers and walkers—flying reindeer belong to Christmas folklore.',
                    'Fun biology fact: both male and female reindeer grow antlers, and females keep theirs through winter!',
                  ]
                : [
                    'Press E at the oak double doors to step inside Santa’s Workshop and see our toy workbenches and roaring fireplace!',
                    'Our character tradition blends Nordic farm spirits like Sweden’s tomte and Norway’s nisse with Victorian fairy tales.',
                  ],
            entryId: target.npcKey === 'elf_stable' ? 'reindeer_biology' : 'santa_elves_lore',
          });
          break;
        case 'museum_exhibit':
          audioEngine.playInteract();
          store.markExhibitInspected(target.id, target.unlockEntryIds);
          store.setInfoModal({
            title: target.title ?? 'Museum Exhibit',
            subtitle: target.subtitle ?? 'CHRISTMAS HISTORY MUSEUM',
            body: target.description ?? '',
            badge: 'Verified Exhibit',
            entryId: target.unlockEntryIds?.[0],
          });
          break;
        default:
          audioEngine.playInteract();
          if (target.unlockEntryIds?.length) {
            store.unlockEntries(target.unlockEntryIds, true);
          }
          store.setInfoModal({
            title: target.title ?? 'Village Discovery',
            subtitle: target.subtitle ?? 'WONDER VILLAGE',
            body: target.description ?? '',
            entryId: target.unlockEntryIds?.[0],
          });
          break;
      }
    };
    return () => {
      runtimeInput.interactHandler = null;
    };
  }, []);

  useFrame(() => {
    const store = useGameStore.getState();
    if (store.screen !== 'playing' || store.infoModal || store.dialogueModal || store.journalOpen) {
      store.setActiveInteractable(null);
      return;
    }

    const px = runtimeInput.playerX;
    const pz = runtimeInput.playerZ;

    let best: InteractableDef | null = null;
    let bestDist = Infinity;

    for (const p of PRESENTS_DATA) {
      if (store.collectedPresentIds.includes(p.id)) continue;
      const d = Math.hypot(px - p.position[0], pz - p.position[2]);
      if (d < 2.9 && d < bestDist) {
        bestDist = d;
        best = {
          id: p.id,
          kind: 'present',
          prompt: `COLLECT ${p.label.toUpperCase()}`,
          position: p.position,
          radius: 2.9,
          presentId: p.id,
        };
      }
    }

    for (const item of staticInteractables) {
      if (item.kind === 'tree' && store.treeLit) continue;
      const d = Math.hypot(px - item.position[0], pz - item.position[2]);
      if (d < item.radius && d < bestDist) {
        bestDist = d;
        if (item.kind === 'tree') {
          const ready = store.collectedPresentIds.length >= PRESENTS_DATA.length;
          best = {
            ...item,
            prompt: ready
              ? 'LIGHT CHRISTMAS TREE'
              : `TREE CEREMONY (${store.collectedPresentIds.length}/${PRESENTS_DATA.length} PRESENTS)`,
          };
        } else if (item.kind === 'workshop_door') {
          best = {
            ...item,
            prompt: store.workshopDoorOpen
              ? "CLOSE WORKSHOP DOORS"
              : "ENTER SANTA'S WORKSHOP",
          };
        } else if (item.kind === 'museum_door') {
          best = {
            ...item,
            prompt: store.museumDoorOpen
              ? 'CLOSE MUSEUM DOORS'
              : 'OPEN HISTORY MUSEUM',
          };
        } else if (item.kind === 'santas_house_door') {
          best = {
            ...item,
            prompt: store.houseDoorOpen
              ? "CLOSE SANTA'S DOOR"
              : "OPEN SANTA'S RESIDENCE",
          };
        } else if (item.kind === 'toy_workbench') {
          best = {
            ...item,
            prompt:
              store.toysCrafted >= 3
                ? `ASSEMBLE ANOTHER TOY (${store.toysCrafted} CRAFTED)`
                : `ASSEMBLE & WRAP A TOY (${store.toysCrafted}/3)`,
          };
        } else if (item.kind === 'reindeer_feed') {
          best = {
            ...item,
            prompt:
              store.reindeerFed > 0
                ? `FEED REINDEER AGAIN (${store.reindeerFed} FED)`
                : 'FEED THE REINDEER',
          };
        } else {
          best = item;
        }
      }
    }

    store.setActiveInteractable(best);
  });

  return null;
}

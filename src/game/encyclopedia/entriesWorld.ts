import { EncyclopediaEntry } from './types';

export const ENCYCLOPEDIA_WORLD_ENTRIES: EncyclopediaEntry[] = [
  // ==================== CATEGORY I: CHRISTMAS TREES ====================
  {
    id: 'christmas_tree_history',
    title: 'History of the Christmas Tree',
    category: 'christmas_trees',
    historicalPeriod: '16th Century CE – Present',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'While winter evergreens symbolize enduring life across many ancient cultures, the modern indoor Christmas tree emerged in German-speaking Europe during the 16th century.',
    quickFact:
      'A 1605 account from Strasbourg describes indoor fir trees decorated with colored paper roses, apples, wafers, and sweets.',
    explore: [
      'Medieval German Christian plays staged on December 24 (Feast Day of Adam and Eve) used an evergreen “paradise tree” hung with red apples to represent the Garden of Eden.',
      'By the 18th century, indoor Christmas trees lit with small wax candles had spread widely across German Lutheran households and into neighboring Central European regions.',
    ],
    deepHistory: [
      'Popular stories credit Protestant reformer Martin Luther with placing the first candles on a fir tree after seeing stars shine through pine boughs around 1536, though historians view that anecdote as a later legend rather than a documented contemporary fact.',
      'Electric string lights were introduced in 1882 by Edward H. Johnson (an associate of Thomas Edison), replacing hazardous open-flame candles over the early 20th century. Artificial goose-feather trees debuted in Germany in the 1880s.',
    ],
    interestingFacts: [
      'Glass Christmas baubles (Weihnachtskugeln) became famous in Lauscha, Germany, in the mid-19th century.',
    ],
    relatedIds: ['christmas_tree_britain_us', 'victorian_christmas', 'christmas_decorations_symbols'],
    sources: [
      { name: 'Encyclopaedia Britannica — Christmas tree', url: 'https://www.britannica.com/plant/Christmas-tree' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Inspect the central Town Square Christmas Tree.',
  },
  {
    id: 'christmas_tree_britain_us',
    title: 'Christmas Trees in Britain & North America',
    category: 'christmas_trees',
    historicalPeriod: '17th – 19th Century CE',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'German immigrants and royal families carried the Christmas tree to Britain and North America, where Victorian illustrations made it a household staple.',
    quickFact:
      'Queen Charlotte (German-born wife of George III) put up the first documented English Christmas tree in 1800—40 years before Prince Albert.',
    explore: [
      'German-born Prince Albert popularized the tradition across Britain alongside Queen Victoria after an engraving of their decorated tree appeared in the Illustrated London News (1848).',
      'In North America, German settlers (such as the Pennsylvania Dutch) kept indoor Christmas trees as early as the 18th century, gaining mainstream popularity nationwide by the 1850s.',
    ],
    deepHistory: [
      'Early Victorian trees held dried fruits, spiced cakes, clove-studded oranges, hollowed walnuts holding tiny gifts, paper chains, and small wax candles clipped carefully to branches.',
    ],
    interestingFacts: [
      'In December 1931, workers erected a modest balsam fir at the construction site of Rockefeller Center, launching New York’s iconic annual tree tradition.',
    ],
    relatedIds: ['christmas_tree_history', 'victorian_christmas', 'country_uk', 'country_us'],
    sources: [
      { name: 'English Heritage — Christmas Greenery', url: 'https://www.english-heritage.org.uk/learn/histories/christmas-greenery-history/' },
      { name: 'Encyclopaedia Britannica — Christmas tree', url: 'https://www.britannica.com/plant/Christmas-tree' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY J: DECORATIONS & SYMBOLS ====================
  {
    id: 'candy_cane_history',
    title: 'Candy Canes: Folklore vs. Confectionery History',
    category: 'decorations',
    historicalPeriod: '17th Century – Present',
    evidenceClass: 'FOLKLORE_LEGEND',
    secondaryClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Early sugar sticks were plain white; the iconic red-and-white peppermint stripes grew widespread around 1900, and popular religious meanings appeared much later.',
    quickFact:
      'No contemporary 17th-century record confirms the famous story of a Cologne Cathedral choirmaster bending candy canes in 1670.',
    explore: [
      'One of the earliest documented American examples of candy canes on a tree occurred in 1847, when German-Swedish immigrant August Imgard decorated a spruce in Wooster, Ohio.',
      'Striped peppermint stick recipes appeared by 1844, and red-and-white hooked canes became mass-produced in the 20th century after Gregory Keller engineered an automated bending machine for Bob McCormack’s candy factory.',
    ],
    deepHistory: [
      'Some modern devotional stories claim the cane was deliberately designed as an upside-down “J” for Jesus or striped to represent the Trinity. Historians note these meanings are later religious reflections rather than established manufacturing origins.',
    ],
    interestingFacts: [
      'Because refined sugar was once expensive, hard sugar sticks were rare special-occasion treats rather than everyday sweets.',
    ],
    relatedIds: ['christmas_decorations_symbols', 'christmas_food_sweets'],
    sources: [
      { name: 'Smithsonian Magazine / Confectionery Archives', url: 'https://www.smithsonianmag.com/' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Explore Candy Cane Street.',
  },
  {
    id: 'christmas_cards',
    title: 'Christmas Cards (1843)',
    category: 'decorations',
    historicalPeriod: '1843 CE – Present',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Born in London in 1843 when Sir Henry Cole wanted a gracious, faster way to send holiday wishes through Britain’s new Penny Post.',
    quickFact:
      'Artist John Callcott Horsley illustrated the first 1,000 commercial Christmas cards in 1843—depicting a family toast alongside acts of charity.',
    explore: [
      'Hand-colored lithographs sold for one shilling apiece—expensive at first, though falling printing costs sparked a huge Victorian card boom between 1860 and 1890.',
      'Printer Louis Prang introduced finely lithographed Christmas cards to America beginning in 1875.',
    ],
    deepHistory: [
      'Surprisingly, the very first card stirred brief controversy among Victorian temperance campaigners because it depicted a young child holding a glass of wine at the family table.',
    ],
    interestingFacts: [
      'Surviving copies of Henry Cole’s original 1843 card are extremely rare and held by museums like the Victoria and Albert Museum and The Postal Museum.',
    ],
    relatedIds: ['victorian_christmas', 'christmas_decorations_symbols'],
    sources: [
      { name: 'Victoria and Albert Museum — First Christmas Card', url: 'https://www.vam.ac.uk/articles/the-first-christmas-card' },
      { name: 'Smithsonian Magazine — History of the Christmas Card', url: 'https://www.smithsonianmag.com/history/history-christmas-card-180957487/' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'christmas_decorations_symbols',
    title: 'Wreaths, Stockings, Stars, Holly & Crackers',
    category: 'decorations',
    historicalPeriod: 'Ancient – Victorian Era',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    secondaryClass: 'FOLKLORE_LEGEND',
    summary:
      'Evergreen wreaths, stockings, bells, candles, holly, mistletoe, tinsel, and crackers each arrived through separate cultural pathways—not a single origin story.',
    quickFact:
      'Tinsel began around 1610 in Nuremberg, Germany, as thin hammered strands of real silver that reflected candlelight on trees.',
    explore: [
      'Wreaths & Holly: Evergreen rings celebrate endurance through winter; holly and ivy featured in medieval European winter decorating and English carols.',
      'Stockings: Connected to Saint Nicholas legends of gold tossed into drying stockings or shoes, cemented in 1823 by “A Visit from St. Nicholas.”',
      'Christmas Stars & Candles: Recall the Star of Bethlehem and light shining in midwinter darkness; hanging paper Moravian/Christmas stars are especially iconic in Germany and across India.',
    ],
    deepHistory: [
      'Mistletoe became associated with kissing in 18th–19th-century England. Christmas crackers were developed by London confectioner Tom Smith around 1847–1850, pairing twisted paper wrappers with a small snapping strip, motto, and paper crown.',
      'Gift wrapping grew widespread as decorative printed tissue and paper became affordable in the late 19th and early 20th centuries (Hallmark’s 1917 introduction of patterned envelope-liner wrapping paper helped spark the modern roll tradition).',
    ],
    interestingFacts: [
      'Real silver tinsel tarnished quickly in candle smoke; aluminum and plastic tinsel replaced it in the 20th century.',
    ],
    relatedIds: ['candy_cane_history', 'christmas_cards', 'christmas_tree_history'],
    sources: [
      { name: 'English Heritage — Christmas Greenery', url: 'https://www.english-heritage.org.uk/learn/histories/christmas-greenery-history/' },
      { name: 'Encyclopaedia Britannica — Christmas', url: 'https://www.britannica.com/topic/Christmas' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY K: CHRISTMAS AROUND THE WORLD (18 COUNTRIES) ====================
  {
    id: 'country_india',
    title: 'Christmas in India — Regional Diversity',
    category: 'around_world',
    countryCode: 'IN',
    historicalPeriod: '1st Century Tradition – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    secondaryClass: 'RELIGIOUS_TRADITION',
    summary:
      'In India, Christmas is celebrated by diverse Christian communities and enjoyed culturally by many neighbors across regions—from glowing paper stars and rich plum cakes to coastal cribs and mountain choirs.',
    quickFact:
      'Kerala’s St. Thomas Christians trace their heritage by tradition to the 1st century CE, while Goa, Mangaluru, Mumbai, Kolkata, and Northeast India each preserve distinct festive customs.',
    explore: [
      'Goa & Mangaluru: Families bake trays of kuswar sweets (kulkuls, neureos, rose cookies, marzipan, and layered coconut-milk bebinca), hang glowing star lanterns, build neighborhood Nativity cribs, and attend Midnight Mass.',
      'Kerala: Homes sparkle with large illuminated paper stars; families enjoy spiced rich plum cake, appam with vegetable or meat stew, duck roast, and lively house-to-house carol groups.',
      'Kolkata & Mumbai: Historic areas like Kolkata’s Bow Barracks and Park Street glow with lights, bakeries, brass bands, and Anglo-Indian Christmas cakes. In Mumbai’s Bandra and Catholic enclaves, decorated balconies and midnight community feasts abound.',
      'Northeast India (Mizoram, Nagaland, Meghalaya, Manipur, Arunachal): States with large Christian populations host week-long choir singing, outdoor bonfires, illuminated hillside churches, and generous community feasts featuring local dishes.',
    ],
    deepHistory: [
      'Not everyone in India celebrates Christmas—India is richly pluralistic with many major faiths—yet Christmas Day (December 25) is a national gazetted holiday, and decorating trees, exchanging cakes, and lighting winter stars are widely shared across cities.',
      'Where fir trees are unavailable or tropical climates prevail, families sometimes decorate mango, banana, or Norfolk Island pine trees alongside handcrafted Nativity cribs.',
    ],
    interestingFacts: [
      'Indian plum cake recipes often soak dried fruits and nuts in warm spices and rum/brandy or fruit juice for weeks before baking.',
    ],
    relatedIds: ['nativity_scenes', 'christmas_food_sweets', 'country_portugal_brazil_note'],
    sources: [
      { name: 'Cultural Heritage Surveys of Kerala, Goa & Northeast India', url: 'https://www.britannica.com/place/India' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Visit the Market Stalls in Town Square or Candy Cane Street.',
  },
  {
    id: 'country_germany',
    title: 'Germany — Christkindlmarkt & Trees',
    category: 'around_world',
    countryCode: 'DE',
    historicalPeriod: 'Medieval Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Birthplace of the modern indoor Christmas tree, wooden nutcrackers, Adventskranz wreaths, and centuries-old outdoor Christmas markets.',
    quickFact:
      'St. Nicholas visits on December 6 (leaving treats in cleaned boots), while Christkind or Weihnachtsmann brings gifts on Christmas Eve (Heiligabend).',
    explore: [
      'Town squares glow with Christkindlmarkt wooden stalls serving spiced Glühwein, roasted chestnuts, gingerbread hearts (Lebkuchen), and handcrafted wooden ornaments from the Ore Mountains.',
      'Traditional foods include fruit-studded Stollen bread dusted with powdered sugar, carp, duck, or potato salad and sausages on Christmas Eve.',
    ],
    deepHistory: [
      'Famous markets such as Nuremberg’s Christkindlesmarkt and Dresden’s Striezelmarkt trace roots back to the late Middle Ages.',
    ],
    interestingFacts: [
      'Adventskranz (Advent wreath) was pioneered by Johann Hinrich Wichern in Hamburg in 1839 to help children count down days to Christmas.',
    ],
    relatedIds: ['christmas_tree_history', 'christmas_food_sweets'],
    sources: [{ name: 'Encyclopaedia Britannica — Germany', url: 'https://www.britannica.com/place/Germany' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_netherlands',
    title: 'Netherlands — Sinterklaas & Kerst',
    category: 'around_world',
    countryCode: 'NL',
    historicalPeriod: '16th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'The Netherlands separates gift-giving Sinterklaas Eve (December 5) from the cozy, family-centered Kerstmis holidays (December 25–26).',
    quickFact:
      'Dutch “Sinterklaas” directly gave English its name “Santa Claus.”',
    explore: [
      'On Pakjesavond (December 5), families exchange wrapped surprise gifts often accompanied by playful rhyming poems and spiced pepernoten cookies or chocolate letters.',
      'Christmas Day and Second Christmas Day feature glowing lights, gourmet table-grilling (gourmetten), Kerststol fruit bread, and concerts.',
    ],
    deepHistory: [
      'In recent years, Dutch towns have actively evolved Sinterklaas parades to ensure inclusive, welcoming celebrations for everyone.',
    ],
    interestingFacts: [
      'Dutch Christmas actually includes two official public holidays: Eerste Kerstdag (Dec 25) and Tweede Kerstdag (Dec 26).',
    ],
    relatedIds: ['sinterklaas_evolution', 'saint_nicholas_bio'],
    sources: [{ name: 'Encyclopaedia Britannica — Santa Claus', url: 'https://www.britannica.com/topic/Santa-Claus' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_uk',
    title: 'United Kingdom — Father Christmas & Crackers',
    category: 'around_world',
    countryCode: 'GB',
    historicalPeriod: 'Victorian Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Known for pantomimes, Christmas crackers with paper crowns, mince pies, Christmas pudding, Boxing Day, and the annual televised royal message.',
    quickFact:
      'Boxing Day (December 26) historically commemorated gifting “Christmas boxes” to workers and the needy.',
    explore: [
      'Families hang stockings, pull snapping Christmas crackers before dinner, enjoy roast turkey with pigs in blankets and Brussels sprouts, and serve flambéed Christmas pudding with brandy butter.',
      'Choir services like King’s College Cambridge’s Festival of Nine Lessons and Carols are broadcast globally on Christmas Eve.',
    ],
    deepHistory: [
      'Older English Father Christmas wore long green or scarlet hooded robes symbolizing midwinter cheer; over the 19th–20th centuries he blended visually with American Santa Claus.',
    ],
    interestingFacts: [
      'British “mince pies” today contain sweet spiced dried fruit, though medieval versions originally included chopped meat.',
    ],
    relatedIds: ['victorian_christmas', 'christmas_cards', 'christmas_tree_britain_us'],
    sources: [{ name: 'English Heritage — Victorian Christmas', url: 'https://www.english-heritage.org.uk/christmas/victorian-christmas-traditions/' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_us',
    title: 'United States — Melting-Pot Customs',
    category: 'around_world',
    countryCode: 'US',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'American Christmas blends immigrant traditions—German trees, Dutch Sinterklaas, British carols, Mexican luminarias, and modern cinema—into diverse regional celebrations.',
    quickFact:
      'Christmas became a U.S. federal holiday on June 26, 1870.',
    explore: [
      'Popular customs include leaving cookies and milk for Santa, decorating lawns and houses with string lights, hanging stockings, ugly sweater gatherings, and watching classic holiday films.',
      'Regional variations span New Mexico farolitos (paper bag lanterns), Southern feasts, and coastal boat parades.',
    ],
    deepHistory: [
      '19th-century New York writers (Irving, Moore) and illustrators (Nast) played a decisive role in shaping modern Santa Claus mythology.',
    ],
    interestingFacts: [
      'Every holiday season, U.S. households send well over a billion greeting cards.',
    ],
    relatedIds: ['moore_poem_1823', 'thomas_nast_santa', 'sundblom_coca_cola'],
    sources: [{ name: 'Library of Congress', url: 'https://www.loc.gov/' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_canada',
    title: 'Canada — Winter Markets & Santa Mail',
    category: 'around_world',
    countryCode: 'CA',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Reflecting French, British, Indigenous, and multicultural heritage, Canadian celebrations feature Réveillon feasts, Santa Claus parades, and snowy outdoor markets.',
    quickFact:
      'Canada Post uses the dedicated playful postal code H0H 0H0 for letters addressed to Santa Claus.',
    explore: [
      'In Québec, families enjoy traditional Christmas Eve Réveillon dinners often featuring tourtière (savory meat pie) and Bûche de Noël.',
      'Toronto hosts one of the oldest annual Santa Claus Parades in North America (begun in 1905).',
    ],
    deepHistory: [
      'Canadian volunteer postal workers respond to over a million children’s letters every year in dozens of languages.',
    ],
    interestingFacts: [
      'In Newfoundland, a playful tradition called “mummering” sees costumed friends visit neighbors in disguise.',
    ],
    relatedIds: ['country_france', 'north_pole_geography'],
    sources: [{ name: 'Encyclopaedia Britannica — Canada', url: 'https://www.britannica.com/place/Canada' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_france',
    title: 'France — Père Noël & Bûche de Noël',
    category: 'around_world',
    countryCode: 'FR',
    historicalPeriod: 'Medieval Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'French Noël highlights elaborate Christmas Eve Réveillon dinners, santon nativity figurines in Provence, and the rolled sponge-cake Yule log (Bûche de Noël).',
    quickFact:
      'In Provence, families traditionally serve “Les Treize Desserts” (thirteen desserts) representing Jesus and the twelve apostles.',
    explore: [
      'Children place shoes by the fireplace for Père Noël, while Strasbourg hosts one of Europe’s oldest and most celebrated Christmas markets (Christkindelsmärik, begun in 1570).',
      'Dishes often include oysters, foie gras, roast capon or chestnut-stuffed turkey, cheeses, and chocolate Bûche de Noël.',
    ],
    deepHistory: [
      'When fireplaces gave way to stoves in the 19th century, Parisian pastry chefs recreated the ceremonial burning Yule log as a decorated chocolate sponge cake.',
    ],
    interestingFacts: [
      'Since 1962, French law ensures children who mail a letter to Père Noël receive a reply postcard from France’s postal service.',
    ],
    relatedIds: ['christmas_food_sweets', 'nativity_scenes'],
    sources: [{ name: 'Encyclopaedia Britannica — France', url: 'https://www.britannica.com/place/France' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_italy',
    title: 'Italy — Presepe, Panettone & La Befana',
    category: 'around_world',
    countryCode: 'IT',
    historicalPeriod: '1223 CE – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Home to the first living Nativity scene (Greccio, 1223), artisan Neapolitan presepi, sweet panettone and pandoro cakes, and the Epiphany gift-bringer La Befana.',
    quickFact:
      'Many Italian children receive gifts from both Babbo Natale on Christmas and the broom-riding folklore figure La Befana on January 6.',
    explore: [
      'Christmas Eve dinners often feature seafood dishes (la Vigilia), while northern cities bake tall domed panettone (Milan) and star-shaped pandoro (Verona).',
      'Naples’ Via San Gregorio Armeno is famous year-round for miniature handcrafted Nativity figures.',
    ],
    deepHistory: [
      'The Italian word “Natale” derives from Latin natalis (“birth”). Holiday celebrations stretch all the way to Epiphany (January 6).',
    ],
    interestingFacts: [
      'Bagpipe musicians called zampognari traditionally descend from southern hills to play Christmas melodies in piazzas.',
    ],
    relatedIds: ['nativity_scenes', 'christmas_food_sweets'],
    sources: [{ name: 'Encyclopaedia Britannica — Italy', url: 'https://www.britannica.com/place/Italy' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_spain',
    title: 'Spain — Belén, Turrón & Three Kings',
    category: 'around_world',
    countryCode: 'ES',
    historicalPeriod: 'Medieval Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Spanish Navidad celebrates vibrant Nativity displays (belenes), almond turrón nougat, Christmas Eve feasts (Nochebuena), and dramatic Three Kings parades on January 5.',
    quickFact:
      'Historically in Spain, the main gift-giving day is Epiphany (January 6, Día de los Reyes Magos), celebrating the Biblical Magi.',
    explore: [
      'On December 22, millions watch the El Gordo Christmas lottery broadcast, marking the start of festive season.',
      'Traditional sweets include turrón, polvorones, mazapán, and ring-shaped Roscón de Reyes cake on January 6.',
    ],
    deepHistory: [
      'Catalonia adds distinctive regional customs such as the playful painted wooden log Tió de Nadal.',
    ],
    interestingFacts: [
      'Spanish families often celebrate Midnight Mass (“Misa del Gallo” — Mass of the Rooster).',
    ],
    relatedIds: ['nativity_story', 'nativity_scenes'],
    sources: [{ name: 'Encyclopaedia Britannica — Spain', url: 'https://www.britannica.com/place/Spain' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_sweden',
    title: 'Sweden — Jul, St. Lucia & Tomten',
    category: 'around_world',
    countryCode: 'SE',
    historicalPeriod: 'Nordic Heritage – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Glowing window stars, candlelit St. Lucia processions (December 13), woven straw Yule goats, smörgåsbord julbord feasts, and the folkloric Jultomten.',
    quickFact:
      'The Swedish Christmas goat (Julbocken) predates Santa Claus as a traditional winter gift-bringer; Gävle erects a giant straw goat each year.',
    explore: [
      'On December 13, choirs in white robes carry candles and sing “Sankta Lucia,” serving saffron buns (lussekatter) and spiced pepparkakor.',
      'Christmas Eve features the julbord buffet—pickled herring, meatballs, ham, potato casserole, and warm mulled glögg.',
    ],
    deepHistory: [
      'Swedish illustrator Jenny Nyström helped shape the modern image of Jultomten in the late 1800s by blending the tiny farm guardian tomte with Santa Claus.',
    ],
    interestingFacts: [
      'Millions of Swedish families watch Donald Duck’s Christmas special (“Kalle Anka”) together every Christmas Eve at 3 PM.',
    ],
    relatedIds: ['santa_elves_lore', 'country_norway'],
    sources: [{ name: 'Encyclopaedia Britannica — Sweden', url: 'https://www.britannica.com/place/Sweden' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_norway',
    title: 'Norway — Jul, Nisse & Julaften',
    category: 'around_world',
    countryCode: 'NO',
    historicalPeriod: 'Nordic Heritage – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Candlelit snowy villages celebrate Christmas Eve (Julaften) with festive ribs or cod, rice pudding with a hidden almond, and Julenissen folklore.',
    quickFact:
      'Since 1947, Norway has gifted a towering spruce tree to London’s Trafalgar Square every December in gratitude for WWII friendship.',
    explore: [
      'Families bake “seven kinds of cookies” (syv slag) including krumkake, sandkaker, and pepperkaker.',
      'Children leave a bowl of warm rice porridge (risengrynsgrøt) with butter and cinnamon for the barn nisse.',
    ],
    deepHistory: [
      'The word “Jul” traces back to historic northern European midwinter festivals long predating Christianity.',
    ],
    interestingFacts: [
      'In eastern Norway, traditional Christmas dinner centers on ribbe (pork belly), while western Norway favors pinnekjøtt (cured lamb ribs).',
    ],
    relatedIds: ['country_sweden', 'santa_elves_lore'],
    sources: [{ name: 'Encyclopaedia Britannica — Norway', url: 'https://www.britannica.com/place/Norway' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_finland',
    title: 'Finland — Joulupukki & Lapland',
    category: 'around_world',
    countryCode: 'FI',
    historicalPeriod: 'Nordic Folklore – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Finnish Christmas combines peaceful candlelit graveyards, Christmas saunas, rice porridge, star-shaped joulutorttu pastries, and Lapland’s Joulupukki.',
    quickFact:
      'Rovaniemi in Finnish Lapland serves as a celebrated tourism village for Santa Claus folklore (distinct from the geographic North Pole).',
    explore: [
      'The Finnish name “Joulupukki” literally translates to “Yule Goat,” evolving from masked winter gift-bringers into today’s kind bearded Santa figure.',
      'At noon on Christmas Eve, Turku proclaims the historic “Declaration of Christmas Peace” (Joulurauha), a tradition dating back centuries.',
    ],
    deepHistory: [
      'Many Finnish families visit a warm sauna on Christmas Eve afternoon before sitting down for ham, root-vegetable casseroles, and spiced glögi.',
    ],
    interestingFacts: [
      'Real Sámi reindeer herding thrives in northern Finnish Lapland, grounding the region’s snowy winter imagery.',
    ],
    relatedIds: ['north_pole_geography', 'reindeer_biology'],
    sources: [{ name: 'Encyclopaedia Britannica — Finland', url: 'https://www.britannica.com/place/Finland' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_mexico',
    title: 'Mexico — Las Posadas & Nochebuena',
    category: 'around_world',
    countryCode: 'MX',
    historicalPeriod: '16th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    secondaryClass: 'RELIGIOUS_TRADITION',
    summary:
      'Nine nights of candlelit Las Posadas processions, star-shaped piñatas, poinsettias (nochebuena flowers), warm ponche, and vibrant Nochebuena feasts.',
    quickFact:
      'The bright red poinsettia plant (flor de Nochebuena) is native to Mexico and became a global Christmas symbol in the 19th century.',
    explore: [
      'From December 16–24, communities reenact Mary and Joseph’s search for shelter with songs, lanterns, tamales, and warm spiced fruit punch (ponche navideño).',
      'Seven-pointed star piñatas hold fruit and candies for children during celebrations.',
    ],
    deepHistory: [
      'Joel Roberts Poinsett, the first U.S. minister to Mexico, introduced cuttings of the poinsettia to the United States in the late 1820s.',
    ],
    interestingFacts: [
      'In Oaxaca, December 23 features “La Noche de los Rábanos” (Night of the Radishes), showcasing intricately carved giant radish sculptures.',
    ],
    relatedIds: ['nativity_scenes', 'christmas_food_sweets'],
    sources: [{ name: 'Smithsonian Institution — Poinsettia', url: 'https://www.si.edu/' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_brazil',
    title: 'Brazil — Summer Lights & Ceia de Natal',
    category: 'around_world',
    countryCode: 'BR',
    historicalPeriod: 'Colonial Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Celebrated in warm Southern Hemisphere summer, Brazil pairs illuminated palm trees and floating lagoon trees with generous late-night Christmas Eve feasts.',
    quickFact:
      'Rio de Janeiro is famous for erecting towering floating Christmas trees illuminated over the Rodrigo de Freitas Lagoon.',
    explore: [
      'Families gather on December 24 for Ceia de Natal—featuring roast turkey, farofa (toasted cassava flour), rice with raisins, codfish (bacalhau), panettone, and rabanada (sweet French toast).',
      'Gift-giving often features “Amigo Secreto” (Secret Santa) exchanges alongside Papai Noel visits.',
    ],
    deepHistory: [
      'Portuguese heritage brought Nativity scenes (presépios) and Catholic Midnight Mass (Missa do Galo), later blended with Italian panettone traditions.',
    ],
    interestingFacts: [
      'Because December is peak summer in Brazil, Papai Noel is sometimes depicted playfully wearing lightweight summer attire in coastal parades.',
    ],
    relatedIds: ['country_italy', 'country_india'],
    sources: [{ name: 'Encyclopaedia Britannica — Brazil', url: 'https://www.britannica.com/place/Brazil' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_philippines',
    title: 'Philippines — Paról Lanterns & Simbang Gabi',
    category: 'around_world',
    countryCode: 'PH',
    historicalPeriod: '16th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    secondaryClass: 'RELIGIOUS_TRADITION',
    summary:
      'Home to one of the world’s longest festive seasons, starting with “Ber” months in September, glowing bamboo star lanterns (paról), and nine dawn Masses.',
    quickFact:
      'San Fernando, Pampanga, hosts the Giant Lantern Festival showcasing kaleidoscopic electric paról lanterns symbolizing the Star of Bethlehem.',
    explore: [
      'From December 16–24, churchgoers attend Simbang Gabi (early-dawn Masses), enjoying warm rice cakes such as bibingka and purple puto bumbong sold outside churches.',
      'After Midnight Mass on Christmas Eve, extended families gather for Noche Buena feasts with queso de bola, ham, and fruit salad.',
    ],
    deepHistory: [
      'Spanish Catholic heritage merged with Filipino bamboo craftsmanship and deeply community-centered family hospitality.',
    ],
    interestingFacts: [
      '“Paról” derives from the Spanish word “farol,” meaning lantern.',
    ],
    relatedIds: ['nativity_story', 'christmas_decorations_symbols'],
    sources: [{ name: 'Encyclopaedia Britannica — Philippines', url: 'https://www.britannica.com/place/Philippines' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_japan',
    title: 'Japan — Winter Illuminations & Strawberry Cake',
    category: 'around_world',
    countryCode: 'JP',
    historicalPeriod: 'Late 20th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Observed primarily as a joyful secular winter celebration focused on dazzling city light displays, romantic evenings, fluffy strawberry sponge cake, and fried chicken.',
    quickFact:
      'Christmas Day is not a national public holiday in Japan, yet sparkling winter illuminations fill major parks and avenues.',
    explore: [
      'A classic Japanese Christmas cake (kurisumasu kēki) is a light vanilla sponge layered with whipped cream and bright red strawberries.',
      'Following a wildly successful 1974 marketing campaign, millions of households pre-order holiday buckets of KFC fried chicken for Christmas Eve.',
    ],
    deepHistory: [
      'Christianity represents a small minority in Japan (whose churches hold peaceful Midnight Masses); the wider cultural holiday grew rapidly during Japan’s post-war economic boom.',
    ],
    interestingFacts: [
      'Beethoven’s Ninth Symphony (“Daiku”) is widely performed across Japan each December by huge community choirs.',
    ],
    relatedIds: ['christmas_food_sweets', 'victorian_christmas'],
    sources: [{ name: 'Encyclopaedia Britannica — Japan', url: 'https://www.britannica.com/place/Japan' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_australia',
    title: 'Australia — Summer Beach & Carols by Candlelight',
    category: 'around_world',
    countryCode: 'AU',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Warm December sunshine shapes uniquely Australian customs: outdoor Carols by Candlelight concerts, seafood barbecues, pavlova meringue, and beach gatherings.',
    quickFact:
      'Melbourne’s iconic outdoor “Carols by Candlelight” tradition began on Christmas Eve 1938.',
    explore: [
      'Many Australians pair traditional British-inspired foods (roast ham, pudding) with fresh prawns, cold salads, grilled seafood, and fruity pavlova topped with berries, mango, and passionfruit.',
      'December 26 (Boxing Day) brings major sporting traditions including the Sydney to Hobart Yacht Race and Boxing Day Test cricket.',
    ],
    deepHistory: [
      'Early European settlers adapted British winter imagery to Australian summers, inspiring songs like “Six White Boomers” and native Christmas bush blossoms.',
    ],
    interestingFacts: [
      'Some Australian families also celebrate “Christmas in July” during the cooler Southern Hemisphere winter.',
    ],
    relatedIds: ['country_nz', 'country_uk'],
    sources: [{ name: 'Encyclopaedia Britannica — Australia', url: 'https://www.britannica.com/place/Australia' }],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'country_nz',
    title: 'New Zealand — Pōhutukawa & Kiwi Summer',
    category: 'around_world',
    countryCode: 'NZ',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Celebrated in warm summer sunshine beneath crimson-blooming pōhutukawa trees (“New Zealand Christmas tree”), with barbecues, hāngī feasts, and pavlova.',
    quickFact:
      'The coastal pōhutukawa tree blooms brilliantly bright red across December, earning its beloved nickname.',
    explore: [
      'Families often gather outdoors at beaches or backyards for grilled seafood, lamb, summer salads, and crisp meringue pavlova crowned with kiwifruit and strawberries.',
      'Some Māori and multicultural communities incorporate hāngī earth-oven feasts and waiata songs into holiday gatherings.',
    ],
    deepHistory: [
      'New Zealand blends British holiday customs (Christmas crackers, Boxing Day) with Pacific summer warmth and relaxed outdoor family holidays.',
    ],
    interestingFacts: [
      'Christmas coincides closely with the start of New Zealand’s long summer school holiday.',
    ],
    relatedIds: ['country_australia', 'country_uk'],
    sources: [{ name: 'Encyclopaedia Britannica — New Zealand', url: 'https://www.britannica.com/place/New-Zealand' }],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY L: CHRISTMAS FOOD ====================
  {
    id: 'christmas_food_sweets',
    title: 'Christmas Food & Festive Baking Traditions',
    category: 'food',
    historicalPeriod: 'Medieval Era – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Spices, dried fruits, sugar, butter, and warm hospitality made holiday cakes, cookies, puddings, and feasts symbols of abundance during midwinter.',
    quickFact:
      'Medieval European fruitcakes and plum puddings evolved when dried fruits and imported spices (cinnamon, clove, nutmeg) were prized winter luxuries.',
    explore: [
      'European Classics: British steamed Christmas pudding and mince pies, German Dresden Stollen and spiced Lebkuchen gingerbread, Italian panettone and pandoro, and French Bûche de Noël.',
      'Indian Festive Table: Goan multi-layered coconut-milk bebinca, crispy kulkuls, rose cookies, neureos, Mangalorean kuswar platters, Kerala rich plum cake with appam & stew, and Anglo-Indian roast dinners.',
      'Americas & Asia: Mexican tamales and spiced ponche, Brazilian rabanada and farofa, Filipino bibingka & puto bumbong, and Japanese strawberry shortcake.',
    ],
    deepHistory: [
      'The tradition of leaving cookies for Santa gained traction during the Great Depression in the 1930s as parents encouraged children to show gratitude during difficult economic times.',
    ],
    interestingFacts: [
      'Elizabeth I of England is credited by folklore with requesting the first decorative shaped gingerbread figures at royal banquets.',
    ],
    relatedIds: ['country_india', 'country_germany', 'country_uk', 'country_italy'],
    sources: [
      { name: 'English Heritage — Historic Christmas Feasts', url: 'https://www.english-heritage.org.uk/' },
      { name: 'Encyclopaedia Britannica — Christmas', url: 'https://www.britannica.com/topic/Christmas' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY M: CHRISTMAS MUSIC ====================
  {
    id: 'carols_silent_night',
    title: 'Christmas Carols & “Silent Night” (1818)',
    category: 'music',
    historicalPeriod: 'Medieval Era – Present',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Originating as medieval dance-songs and seasonal hymns, Christmas carols blossomed in the 19th century—led by Austria’s beloved “Silent Night” (1818).',
    quickFact:
      '“Silent Night” (“Stille Nacht”) was first sung on Christmas Eve 1818 in Oberndorf, Austria, accompanied only by guitar.',
    explore: [
      'Young priest Joseph Mohr wrote the German poem in 1816 after the hardships of the Napoleonic Wars. On December 24, 1818, organist Franz Xaver Gruber composed the gentle melody so it could be sung at St. Nicholas’ Church.',
      'Translated into around 300 languages, it has been recognized by UNESCO’s Austrian Commission as intangible cultural heritage.',
    ],
    deepHistory: [
      'For decades many mistakenly attributed the tune to Haydn, Mozart, or Beethoven—until Gruber’s original signed arrangement manuscript was verified in 1997.',
      'Earlier carols like “The First Noel” and “O Come, All Ye Faithful” joined 19th-century hymns (“Hark! The Herald Angels Sing”) and 20th-century secular radio classics to create today’s rich holiday musical tapestry.',
    ],
    interestingFacts: [
      'The English phrase “carol” originally referred to a round dance accompanied by singing during medieval festivals.',
    ],
    relatedIds: ['advent_christmas_eve', 'victorian_christmas'],
    sources: [
      { name: 'Encyclopaedia Britannica Kids — Franz Xaver Gruber', url: 'https://kids.britannica.com/students/article/Franz-Xaver-Gruber/325330' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Listen to the music box in Town Square or pause menu.',
  },
];

import { EncyclopediaEntry } from './types';

export const ENCYCLOPEDIA_CORE_ENTRIES: EncyclopediaEntry[] = [
  // ==================== CATEGORY A: CHRISTMAS HISTORY ====================
  {
    id: 'what_is_christmas',
    title: 'What Is Christmas?',
    category: 'christmas_history',
    historicalPeriod: '4th Century CE – Present',
    evidenceClass: 'DOCUMENTED_HISTORY',
    secondaryClass: 'RELIGIOUS_TRADITION',
    summary:
      'An annual festival commemorating the birth of Jesus Christ, observed on December 25 by most Christians worldwide alongside widespread secular and cultural celebrations.',
    quickFact:
      'The English word “Christmas” comes from Old English “Cristes mæsse” (“Christ’s Mass”), recorded by 1038 CE.',
    explore: [
      'Christmas serves both as a central Christian liturgical feast celebrating the Nativity of Jesus and as a global cultural holiday centered on generosity, family gatherings, music, food, and winter light.',
      'Western churches and many Eastern churches celebrate on December 25, while several Orthodox churches following the Julian calendar celebrate on January 7, and the Armenian Apostolic Church observes January 6.',
    ],
    deepHistory: [
      'The name derives from Old English Cristes mæsse (Mass of Christ), reflecting the medieval Christian Eucharist held to honor Christ’s birth. In many European languages, names trace back to Latin natalis (birth) — such as Noël (French), Natale (Italian), and Navidad (Spanish) — or Germanic midwinter terms such as Weihnachten (German) and Jul (Nordic languages).',
      'Modern Christmas combines layers from distinct historical eras: early Christian theology, medieval feasting and caroling, Reformation-era shifts in Europe, Victorian domestic customs (decorated trees, printed cards), and 20th-century global media.',
    ],
    keyDates: [
      { date: '336 CE', event: 'Earliest documented Roman observance of Dec 25', certainty: 'certain' },
      { date: '1038 CE', event: 'Early recorded use of Old English “Cristes mæsse”', certainty: 'approximate' },
      { date: '19th century', event: 'Victorian revival shapes modern family Christmas', certainty: 'certain' },
    ],
    interestingFacts: [
      '“Xmas” is not modern slang stripping Christ from the word — “X” represents the Greek letter Chi (Χ), the first letter of Christos, used by scribes for over a millennium.',
      'Not everyone in any country celebrates Christmas; in pluralistic societies it sits alongside many other faiths and seasonal traditions.',
    ],
    relatedIds: ['december_25_origins', 'early_christmas_history', 'nativity_story', 'victorian_christmas'],
    sources: [
      { name: 'Encyclopaedia Britannica — Christmas', url: 'https://www.britannica.com/topic/Christmas' },
      { name: 'Smithsonian Institution', url: 'https://www.si.edu/' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Explore Town Square and read the Notice Board.',
  },
  {
    id: 'december_25_origins',
    title: 'Why December 25? Historical Theories',
    category: 'christmas_history',
    historicalPeriod: '2nd – 4th Century CE',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Neither the Gospels nor early Christian letters specify Jesus’ exact birthday. Historians examine two main scholarly theories for how December 25 was selected.',
    quickFact:
      'No ancient record proves Jesus was born on December 25; historians weigh both the “Calculation Theory” and the “Solar/Solstice Theory.”',
    explore: [
      'The Calculation Theory notes that several early Christian writers dated Jesus’ death (and, by a traditional belief that prophets died on the anniversary of their conception, his conception) to March 25. Counting nine months forward lands directly on December 25.',
      'The Solar/Solstice Theory suggests that December 25—widely treated as the winter solstice in the Roman Julian calendar and later linked with the festival of Sol Invictus—made a fitting symbolic date to honor Jesus as the “Light of the World.”',
    ],
    deepHistory: [
      'A frequent popular myth claims Christians simply moved Christmas onto Roman Saturnalia. Historically, Roman Saturnalia ran from December 17 to December 23, ending before December 25. Meanwhile, the earliest documented reference to a December 25 Christian feast is in the Chronograph of 354 CE (recording Rome’s liturgical calendar for 336 CE), which also lists “Natalis Invicti” (Birthday of the Unconquered [Sun]) on the same day.',
      'Historians disagree on which date came first or how strongly they influenced one another. Early Christian writer Hippolytus of Rome and later Augustine mention chronological calculations, while no ancient Christian author explicitly says December 25 was picked merely to replace a pagan feast — the first surviving claim of deliberate replacement appears in a 12th-century Syrian manuscript margin note.',
    ],
    keyDates: [
      { date: 'c. 195 CE', event: 'Clement of Alexandria records spring birth proposals', certainty: 'approximate' },
      { date: 'c. 274 CE', event: 'Emperor Aurelian promotes Sol Invictus cult in Rome', certainty: 'approximate' },
      { date: '336 CE', event: 'Roman church calendar lists Christ’s birth on Dec 25', certainty: 'certain' },
    ],
    interestingFacts: [
      'Eastern churches applying the same nine-month logic to April 6 arrived at January 6 (Epiphany), still celebrated as Christmas Day by the Armenian Apostolic Church.',
    ],
    relatedIds: ['what_is_christmas', 'early_christmas_history'],
    sources: [
      { name: 'Encyclopaedia Britannica — Christmas', url: 'https://www.britannica.com/topic/Christmas' },
      { name: 'Biblical Archaeology Review — How December 25 Became Christmas', url: 'https://www.biblicalarchaeology.org/' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'early_christmas_history',
    title: 'Early Christian & Medieval Christmas',
    category: 'christmas_history',
    historicalPeriod: '4th – 15th Century CE',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'From a modest Roman liturgical feast to the Twelve Days of feasting, charity, and royal coronations across medieval Europe.',
    quickFact:
      'Charlemagne was crowned Emperor of the Romans on Christmas Day in the year 800 CE.',
    explore: [
      'During the Middle Ages, Christmas became a twelve-day public season running from December 25 through Epiphany (January 6). Lords hosted feasts, communities held charitable giving, and outdoor mystery plays depicted biblical scenes.',
      'Not all periods celebrated uniformly: during the 1600s, English Puritans and early New England colonial authorities briefly restricted or banned boisterous Christmas festivities, viewing them as unruly or unbiblical.',
    ],
    deepHistory: [
      'By the late 4th century, the December 25 celebration had spread from Rome to Constantinople, Antioch, and Alexandria. Medieval European observances integrated solemn church liturgies (Midnight Mass, Christ’s Mass at dawn) with vibrant winter hospitality, mumming, wassailing, and hospitality toward tenants and the poor.',
      'In England, Parliament passed ordinances suppressing Christmas celebrations in 1647 under Oliver Cromwell. Following the Restoration of King Charles II in 1660, the holiday returned legally, though it remained quieter until the 19th-century Victorian revival.',
    ],
    keyDates: [
      { date: '800 CE', event: 'Charlemagne crowned on Christmas Day in Rome', certainty: 'certain' },
      { date: '1223 CE', event: 'Francis of Assisi stages live Nativity at Greccio', certainty: 'certain' },
      { date: '1647–1660', event: 'Christmas restricted during the English Commonwealth', certainty: 'certain' },
    ],
    interestingFacts: [
      'The medieval Twelve Days of Christmas gave rise to the 1780 English children’s memory-and-forfeits game song.',
    ],
    relatedIds: ['victorian_christmas', 'nativity_scenes', 'christmas_history_museum'],
    sources: [
      { name: 'English Heritage — Medieval & Tudor Christmas', url: 'https://www.english-heritage.org.uk/' },
      { name: 'Encyclopaedia Britannica — Christmas', url: 'https://www.britannica.com/topic/Christmas' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'victorian_christmas',
    title: 'Victorian & Modern Christmas',
    category: 'christmas_history',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Many familiar modern customs—decorated indoor trees, Christmas cards, crackers, gift-wrapping, and cozy family storytelling—crystallized during the Victorian era.',
    quickFact:
      'The 1840s saw Charles Dickens’ “A Christmas Carol” (1843), the first commercial Christmas card (1843), and Queen Victoria’s viral tree engraving (1848).',
    explore: [
      'As the Industrial Revolution expanded railways, printing presses, and postal services, middle-class families embraced Christmas as a warm domestic holiday centered on children, charity, and nostalgia.',
      'Today, Christmas operates in both religious forms (church services, Advent, charity) and secular forms (seasonal lights, gift exchange, winter markets, music, and travel).',
    ],
    deepHistory: [
      'In Britain, Tom Smith invented the bon-bon precursor to Christmas crackers in the late 1840s, Henry Cole commissioned the first commercial Christmas card in 1843, and German-born Prince Albert popularized the candle-lit spruce tree across society after an engraving of the royal family appeared in the Illustrated London News in 1848.',
      'In the United States, Christmas was declared a federal holiday in 1870. Over the 20th century, department stores, radio, cinema, and global travel helped blend European, American, and regional traditions into the diverse worldwide festival celebrated today.',
    ],
    interestingFacts: [
      'In the 19th century, roasted goose was far more common than turkey on British Christmas tables until turkeys became affordable near 1900.',
    ],
    relatedIds: ['christmas_cards', 'christmas_tree_britain_us', 'what_is_christmas'],
    sources: [
      { name: 'English Heritage — Victorian Christmas Traditions', url: 'https://www.english-heritage.org.uk/christmas/victorian-christmas-traditions/' },
      { name: 'Victoria and Albert Museum', url: 'https://www.vam.ac.uk/articles/the-first-christmas-card' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY B: NATIVITY & CHRISTIAN TRADITIONS ====================
  {
    id: 'nativity_story',
    title: 'The Nativity Story & Biblical Accounts',
    category: 'nativity',
    historicalPeriod: 'c. 6–4 BCE (recorded late 1st Century CE)',
    evidenceClass: 'RELIGIOUS_TRADITION',
    summary:
      'The story of Jesus’ birth in Bethlehem appears in the Gospels of Matthew and Luke, blending historical setting with profound theological meaning in Christianity.',
    quickFact:
      'Only the Gospel of Luke mentions shepherds and the manger; only the Gospel of Matthew mentions the Magi and the Star of Bethlehem.',
    explore: [
      'Luke’s Gospel describes Mary and Joseph traveling to Bethlehem, Jesus being laid in a feeding trough (manger), angels singing to shepherds in nearby fields, and no room in the lodging place (katalyma).',
      'Matthew’s Gospel recounts Magi (wise men/scholars from the East) following a star to honor the newborn king with gold, frankincense, and myrrh.',
    ],
    deepHistory: [
      'Later Christian art and Nativity plays naturally combined Matthew’s and Luke’s distinct accounts into one unified tableau—placing shepherds, angels, ox, donkey, and Magi together around a wooden stable.',
      'Crucially, the Bible never names the Magi (Melchior, Caspar, and Balthazar appear in later Christian tradition), nor does it state there were exactly three—that number derives from the three named gifts: gold, frankincense, and myrrh.',
    ],
    interestingFacts: [
      'The ox and donkey seen in Nativity scenes do not appear in Matthew or Luke; they entered Christian art from Old Testament imagery (Isaiah 1:3) and later tradition.',
    ],
    relatedIds: ['nativity_scenes', 'advent_christmas_eve', 'december_25_origins'],
    sources: [
      { name: 'Encyclopaedia Britannica — Nativity', url: 'https://www.britannica.com/topic/Nativity' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'nativity_scenes',
    title: 'Nativity Scenes (Crèche & Presepe)',
    category: 'nativity',
    historicalPeriod: '1223 CE – Present',
    evidenceClass: 'DOCUMENTED_HISTORY',
    secondaryClass: 'RELIGIOUS_TRADITION',
    summary:
      'From Francis of Assisi’s live cave manger in 1223 to handcrafted terracotta figurines in Italy, Goa, and homes around the globe.',
    quickFact:
      'St. Francis of Assisi staged the first documented living Nativity in Greccio, Italy, on Christmas Eve 1223.',
    explore: [
      'Working with local nobleman Giovanni Velita, Francis placed clean hay inside a manger alongside an ox and donkey inside a rocky grotto outside Greccio so villagers could witness the simplicity of Bethlehem.',
      'Sculptor Arnolfo di Cambio created the earliest surviving sculpted Nativity figures around 1283 in Rome.',
    ],
    deepHistory: [
      'Throughout the Renaissance and Baroque eras, Italian artisans in Naples developed elaborate presepe scenes populated not only by the Holy Family, but also by bakers, shepherds, musicians, and market stalls depicting everyday village life.',
      'Nativity cribs remain iconic worldwide—including vibrant community cribs built across neighborhoods in Goa, Kerala, and Mangaluru in India, and pesebres across Latin America.',
    ],
    interestingFacts: [
      'The English word “crèche” comes from the Old French word for manger or crib.',
    ],
    relatedIds: ['nativity_story', 'country_india', 'country_italy'],
    sources: [
      { name: 'Encyclopaedia Britannica — Creche', url: 'https://www.britannica.com/art/creche' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'advent_christmas_eve',
    title: 'Advent, Christmas Eve & Midnight Mass',
    category: 'nativity',
    historicalPeriod: '4th Century CE – Present',
    evidenceClass: 'RELIGIOUS_TRADITION',
    summary:
      'Advent marks four weeks of joyful preparation leading up to Christmas Eve vigils, candlelight services, and Midnight Mass.',
    quickFact:
      'Advent comes from the Latin “adventus,” meaning “coming” or “arrival.”',
    explore: [
      'Many churches light one candle each Sunday of Advent on an evergreen wreath, symbolizing hope, peace, joy, and love—often culminating in a white Christ candle on Christmas Eve.',
      'On December 24, Christians around the world gather for Midnight Mass, Lessons and Carols, or candlelight vigils celebrating the light arriving in midwinter darkness.',
    ],
    deepHistory: [
      'Paper Advent calendars with little opening doors began in Germany in the late 19th and early 20th centuries (popularized by printer Gerhard Lang), evolving into today’s widely enjoyed seasonal countdowns.',
    ],
    interestingFacts: [
      'Some countries—including Sweden, Norway, Germany, Poland, and Spain—celebrate the main family dinner and gift exchange on Christmas Eve rather than Christmas morning.',
    ],
    relatedIds: ['nativity_story', 'what_is_christmas', 'carols_silent_night'],
    sources: [
      { name: 'Encyclopaedia Britannica — Advent', url: 'https://www.britannica.com/topic/Advent' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY C: SAINT NICHOLAS ====================
  {
    id: 'saint_nicholas_bio',
    title: 'Saint Nicholas of Myra: History vs. Legend',
    category: 'saint_nicholas',
    historicalPeriod: '4th Century CE',
    evidenceClass: 'FOLKLORE_LEGEND',
    secondaryClass: 'DOCUMENTED_HISTORY',
    summary:
      'The real inspiration behind Santa Claus was likely a 4th-century Christian bishop in Myra (modern Demre, Turkey), remembered for secret generosity.',
    quickFact:
      'Very little is documented directly from Nicholas’s own lifetime; most famous stories of his miracles were written centuries later.',
    explore: [
      'Christian tradition remembers Bishop Nicholas for anonymous charity, protecting the vulnerable, and caring for sailors and children. His feast day is December 6.',
      'In the most famous legend, he anonymously tossed bags of gold through the window of an impoverished father so three daughters could marry rather than be sold into servitude. Stories say the gold landed in stockings or shoes drying by the hearth.',
    ],
    deepHistory: [
      'Encyclopaedia Britannica emphasizes that no surviving contemporary document confirms specific biographical episodes of Nicholas’s life, though early church tradition consistently associates him with Myra in Lycia (Asia Minor).',
      'In 1087, Italian merchants transported his relics from Myra to Bari, Italy—which is why he is also known as Nicholas of Bari—sparking widespread devotion across medieval Europe. After the Protestant Reformation, St. Nicholas’s feast faded in much of northern Europe except the Netherlands, where “Sinterklaas” thrived.',
    ],
    keyDates: [
      { date: '4th century CE', event: 'Bishop of Myra in Lycia (traditionally c. 270–343)', certainty: 'approximate' },
      { date: '1087 CE', event: 'Relics moved from Myra to Bari, Italy', certainty: 'certain' },
      { date: 'Dec 6', event: 'Feast day of Saint Nicholas observed across Europe', certainty: 'certain' },
    ],
    interestingFacts: [
      'Because he is linked to both sailors and anonymous dowry gifts, Saint Nicholas became patron saint of children, sailors, merchants, students, and pawnbrokers.',
    ],
    relatedIds: ['sinterklaas_evolution', 'santa_claus_overview', 'country_netherlands'],
    sources: [
      { name: 'Encyclopaedia Britannica — St. Nicholas', url: 'https://www.britannica.com/biography/Saint-Nicholas' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Meet Santa Claus or inspect the Notice Board.',
  },
  {
    id: 'sinterklaas_evolution',
    title: 'From Sinterklaas to Santa Claus',
    category: 'saint_nicholas',
    historicalPeriod: '16th – 19th Century',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Dutch settlers carried the feast of Sinterklaas across the Atlantic to New Amsterdam, where English pronunciation gradually formed the name “Santa Claus.”',
    quickFact:
      '“Santa Claus” is an English adaptation of the Dutch nickname “Sinterklaas” (short for Sint Nikolaas).',
    explore: [
      'In the Netherlands and Belgium, Sinterklaas is traditionally depicted as a dignified bishop wearing red ecclesiastical robes and a tall mitre, arriving by steamboat from Spain in mid-November ahead of St. Nicholas Eve (December 5).',
      'In 1809, New York author Washington Irving gently satirized Dutch St. Nicholas customs in “Knickerbocker’s History of New York,” describing a jolly figure sailing over treetops in a wagon.',
    ],
    deepHistory: [
      'By combining St. Nicholas generosity, Dutch Sinterklaas naming, English “Father Christmas” cheer, and American poetry and illustration, 19th-century New York transformed a December 6 bishop into a December 25 winter gift-bringer.',
    ],
    interestingFacts: [
      'Dutch children still traditionally leave shoes—sometimes stuffed with hay or carrots for Sinterklaas’s white horse—beside the hearth.',
    ],
    relatedIds: ['saint_nicholas_bio', 'moore_poem_1823', 'country_netherlands'],
    sources: [
      { name: 'Encyclopaedia Britannica — Santa Claus', url: 'https://www.britannica.com/topic/Santa-Claus' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY D: SANTA CLAUS ====================
  {
    id: 'santa_claus_overview',
    title: 'Santa Claus: Complete Cultural Evolution',
    category: 'santa_claus',
    historicalPeriod: '4th Century CE – Present',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    secondaryClass: 'FICTIONAL_MYTHOLOGY',
    summary:
      'Modern Santa Claus did not spring from a single author or corporation. He evolved across centuries from Saint Nicholas, European folklore, 19th-century poetry, and illustration.',
    quickFact:
      'Four major layers built modern Santa: St. Nicholas (generosity), Sinterklaas (name), Moore’s 1823 poem (sleigh & reindeer), and Nast/Sundblom (visual look).',
    explore: [
      'Before the late 1800s, illustrators drew Santa in many sizes and outfits—from tall stern bishops in robes, to tiny elf-like figures in yellow, tan, green, or fur coats.',
      'Gradually, the red fur-trimmed suit, snowy white beard, North Pole home, workshop, chimney entry, and naughty-and-nice list merged into a globally recognizable holiday icon.',
    ],
    deepHistory: [
      'Chimney legends connect back to Saint Nicholas folklore (tossing gold down a chimney into drying stockings) and older northern European hearth traditions. Letters to Santa grew in the 19th century as literacy and affordable postal delivery expanded.',
      'Today different nations blend Santa with local gift-bringers: Father Christmas (UK), Père Noël (France), Joulupukki (Finland), Babbo Natale (Italy), Papai Noel (Brazil), and Tomten/Jultomten (Sweden).',
    ],
    interestingFacts: [
      'No single company invented Santa Claus or his red suit—red appeared in Thomas Nast drawings and Victorian postcards decades before 1931.',
    ],
    relatedIds: ['moore_poem_1823', 'thomas_nast_santa', 'sundblom_coca_cola', 'saint_nicholas_bio'],
    sources: [
      { name: 'Encyclopaedia Britannica — Santa Claus', url: 'https://www.britannica.com/topic/Santa-Claus' },
      { name: 'Library of Congress', url: 'https://www.loc.gov/' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Speak directly with Santa Claus in the village.',
  },
  {
    id: 'moore_poem_1823',
    title: '“A Visit from St. Nicholas” (1823 Poem)',
    category: 'santa_claus',
    historicalPeriod: '1823 CE',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Better known by its opening line “’Twas the Night Before Christmas,” this 1823 poem gave the world Santa’s sleigh, rooftop landing, chimney descent, and eight named reindeer.',
    quickFact:
      'First published anonymously in the Troy Sentinel newspaper on December 23, 1823.',
    explore: [
      'Attributed to professor Clement Clarke Moore (who claimed authorship in 1844; some literary scholars also debate a competing claim for Henry Livingston Jr.), the poem pictured St. Nick as “chubby and plump, a right jolly old elf” with a miniature sleigh.',
      'It introduced the original eight reindeer names: Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Dunder, and Blixem (later standardized as Donner and Blitzen).',
    ],
    deepHistory: [
      'The poem cemented Christmas Eve (December 24) rather than St. Nicholas Eve (December 5) as the magical night of gift delivery across English-speaking culture, and described stockings hung by the chimney with care.',
    ],
    interestingFacts: [
      'In the original 1823 printing, the last two reindeer were spelled “Dunder and Blixem” (from Dutch words for thunder and lightning).',
    ],
    relatedIds: ['santa_claus_overview', 'eight_reindeer_and_myth', 'thomas_nast_santa'],
    sources: [
      { name: 'Library of Congress — A Visit from St. Nicholas', url: 'https://www.loc.gov/' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'thomas_nast_santa',
    title: 'Thomas Nast & the North Pole Workshop (1863–1886)',
    category: 'santa_claus',
    historicalPeriod: '1863–1886 CE',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'German-born political cartoonist Thomas Nast drew Santa Claus for Harper’s Weekly for over 20 years—creating the workshop, North Pole address, and classic red suit.',
    quickFact:
      'Nast’s 1866 illustration “Santa Claus and His Works” established Santa living at the North Pole, checking naughty-and-nice lists, and making toys.',
    explore: [
      'During the American Civil War (January 1863), Nast depicted Santa visiting Union army camps in patriotic stars-and-stripes garb.',
      'By 1881, Nast’s famous “Merry Old Santa Claus” wood engraving showed the round, cheerful, pipe-smoking bearded Santa with a sack overflowing with toys—instantly recognizable today.',
    ],
    deepHistory: [
      'Nast deliberately placed Santa’s home at the “North Pole” because it was then an unexplored, neutral frontier belonging to no nation—meaning every child around the globe could imagine a connection to him.',
    ],
    interestingFacts: [
      'Thomas Nast also popularized the modern political symbols of the American donkey and elephant.',
    ],
    relatedIds: ['sundblom_coca_cola', 'north_pole_geography', 'santa_claus_overview'],
    sources: [
      { name: 'Encyclopaedia Britannica — Santa Claus', url: 'https://www.britannica.com/topic/Santa-Claus' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'sundblom_coca_cola',
    title: 'Haddon Sundblom & Coca-Cola’s 1931 Santa Ads',
    category: 'santa_claus',
    historicalPeriod: '1931–1964 CE',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    summary:
      'Commercial artist Haddon Sundblom painted lifelike, warm Santa portraits for Coca-Cola starting in 1931—popularizing, NOT inventing, the red-suited Santa.',
    quickFact:
      'Myth busted: Coca-Cola did NOT invent Santa Claus or his red suit. Red-suited Santas appeared decades earlier in Nast’s work and postcards.',
    explore: [
      'Working from Clement Clarke Moore’s poem, Sundblom initially painted his retired salesman friend Lou Prentiss as Santa, and later painted himself using a mirror.',
      'His oil paintings ran in magazines like The Saturday Evening Post from 1931 to 1964, deeply influencing global advertising, greeting cards, and holiday cinema.',
    ],
    deepHistory: [
      'Fans scrutinised Sundblom’s paintings closely: one year readers wrote in because Santa’s belt appeared backwards (a mirror effect), and another year they asked what happened to Mrs. Claus when his wedding ring was missing.',
    ],
    interestingFacts: [
      'Before Sundblom, Norman Rockwell, J.C. Leyendecker, and Fred Mizen had already painted plump, red-suited Santas on American magazines.',
    ],
    relatedIds: ['thomas_nast_santa', 'santa_claus_overview'],
    sources: [
      { name: 'The Coca-Cola Company Archives — Haddon Sundblom', url: 'https://www.coca-colacompany.com/about-us/history/haddon-sundblom-and-the-coca-cola-santas' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY E: MRS. CLAUS ====================
  {
    id: 'mrs_claus_origins',
    title: 'Mrs. Claus: Literary & Folklore Origins',
    category: 'mrs_claus',
    historicalPeriod: '1849 CE – Present',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    summary:
      'A purely fictional Christmas character who emerged in 19th-century American stories and poetry as Santa’s warm, resourceful partner.',
    quickFact:
      'Mrs. Claus first appeared in print in James Rees’s 1849 short story “A Christmas Legend.”',
    explore: [
      'In 1889, poet Katharine Lee Bates (author of “America the Beautiful”) gave Mrs. Claus a lively speaking role in “Goody Santa Claus on a Sleigh Ride,” where she insists on joining Santa’s rooftop delivery!',
      'She has no single canonical first name in folklore—popular movies and specials have used names such as Jessica, Gertrude, or Martha.',
    ],
    deepHistory: [
      'Over the 20th and 21st centuries, books and films broadened her role from domestic baker and caretaker to an equal partner who manages logistics, advises Santa, keeps the gift ledger, and supports the workshop elves.',
    ],
    interestingFacts: [
      'Even in traditional Saint Nicholas history, Bishop Nicholas was celibate—Mrs. Claus belongs entirely to modern fictional Christmas mythology.',
    ],
    relatedIds: ['santa_claus_overview', 'santa_elves_lore'],
    sources: [
      { name: 'Encyclopaedia Britannica / American Literary Archives', url: 'https://www.britannica.com/topic/Santa-Claus' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Meet Mrs. Claus near Santa’s House or Workshop.',
  },

  // ==================== CATEGORY F: ELVES ====================
  {
    id: 'santa_elves_lore',
    title: 'Christmas Elves: Folklore to Toy Workshop',
    category: 'elves',
    historicalPeriod: '19th Century – Present',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    secondaryClass: 'FOLKLORE_LEGEND',
    summary:
      'Santa’s cheerful toy-making elves are modern fictional characters blended from older Scandinavian house spirits (tomte / nisse) and Victorian fairy tales.',
    quickFact:
      'In 1823, Santa himself was called “a right jolly old elf.” Separate workshop helper elves became widespread in the late 1800s.',
    explore: [
      'In Nordic folklore, the tomte (Sweden) or nisse (Norway/Denmark) is a tiny, bearded farm guardian who wears a pointed wool cap and expects a bowl of porridge on Christmas Eve in exchange for protecting the homestead.',
      'American magazine stories (such as Godey’s Lady’s Book in 1873) and illustrated books turned industrious elves into Santa’s bustling North Pole toy-makers.',
    ],
    deepHistory: [
      'Unlike medieval folklore elves—which could be mischievous, aloof, or uncanny—modern Christmas elves wear festive green or red tunics, pointed hats, and bells, embodying teamwork, craftsmanship, and generosity.',
    ],
    interestingFacts: [
      'Rudolph’s 1964 stop-motion TV special popularized the image of elves dreaming of other jobs (like Hermey wanting to be a dentist).',
    ],
    relatedIds: ['thomas_nast_santa', 'mrs_claus_origins', 'country_sweden'],
    sources: [
      { name: 'Encyclopaedia Britannica — Elf / Folklore', url: 'https://www.britannica.com/topic/elf-mythology' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Enter Santa’s Workshop to watch the elves at work.',
  },

  // ==================== CATEGORY G: REINDEER & RUDOLPH ====================
  {
    id: 'reindeer_biology',
    title: 'Real-World Reindeer (Rangifer tarandus)',
    category: 'reindeer',
    historicalPeriod: 'Living Arctic Species',
    evidenceClass: 'DOCUMENTED_HISTORY',
    summary:
      'Reindeer (called caribou in North America) are remarkably adapted Arctic and subarctic deer deeply tied to Indigenous herding cultures across northern Eurasia.',
    quickFact:
      'Reindeer are the only deer species in which both males and females grow antlers—and females usually keep theirs through winter!',
    explore: [
      'Found in Greenland, Scandinavia, Russia, Alaska, and Canada, reindeer eat lichens (“reindeer moss”), mosses, grasses, and woody twigs, digging beneath snow with broad, crescent-shaped hooves.',
      'Their dense two-layer fur traps insulating air, and special blood vessels in their noses warm icy Arctic air before it reaches their lungs.',
    ],
    deepHistory: [
      'Biologists note that a reindeer’s eye reflector layer (tapetum lucidum) shifts from golden in sunlit summers to deep blue during dim polar winters to capture far more scarce light.',
      'For millennia, Sámi people in Fennoscandia and Indigenous communities across Siberia have maintained respectful pastoral relationships with reindeer herds for transport, clothing, and sustenance.',
    ],
    interestingFacts: [
      'Reindeer hooves click when they walk because a tendon slides over a foot bone, helping herds stay together in heavy fog or snow.',
      'Real reindeer do NOT fly—flying reindeer belong exclusively to Christmas folklore and fictional mythology.',
    ],
    relatedIds: ['eight_reindeer_and_myth', 'rudolph_origin', 'north_pole_geography'],
    sources: [
      { name: 'Encyclopaedia Britannica — Reindeer', url: 'https://www.britannica.com/animal/reindeer' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Visit the Reindeer Stable at Santa’s Landing.',
  },
  {
    id: 'eight_reindeer_and_myth',
    title: 'Santa’s Eight Reindeer (Fictional Mythology)',
    category: 'reindeer',
    historicalPeriod: '1823 CE – Present',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    summary:
      'Dasher, Dancer, Prancer, Vixen, Comet, Cupid, Donner, and Blitzen debuted in the 1823 poem “A Visit from St. Nicholas.”',
    quickFact:
      'Biologically speaking, because males drop antlers in late autumn, antlered reindeer depicted on Christmas Eve would likely be female!',
    explore: [
      'The 1823 poem imagined a miniature flying sleigh led by eight nimble reindeer—an imaginative piece of Christmas mythology rather than real biology.',
      'Modern depictions scaled them up to full-sized Arctic reindeer wearing brass jingle-bell harnesses.',
    ],
    deepHistory: [
      'Before 1823, an 1821 New York children’s poem (“Old Santeclaus with Much Delight”) depicted a single unnamed reindeer pulling Santeclaus’s sleigh over snowy rooftops, paving the way for the iconic eight-reindeer team two years later.',
    ],
    interestingFacts: [
      'Flying reindeer do not appear in Saint Nicholas’s 4th-century history; they are purely a 19th-century North American literary invention.',
    ],
    relatedIds: ['reindeer_biology', 'rudolph_origin', 'moore_poem_1823'],
    sources: [
      { name: 'Library of Congress', url: 'https://www.loc.gov/' },
      { name: 'Encyclopaedia Britannica — Reindeer', url: 'https://www.britannica.com/animal/reindeer' },
    ],
    verifiedDate: '2026-12-24',
  },
  {
    id: 'rudolph_origin',
    title: 'Rudolph the Red-Nosed Reindeer (1939)',
    category: 'reindeer',
    historicalPeriod: '1939 CE – Present',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    summary:
      'Rudolph was created in 1939 by copywriter Robert L. May as a free holiday coloring booklet for Montgomery Ward department stores.',
    quickFact:
      'Montgomery Ward distributed 2.4 million free copies of the original Rudolph booklet during Christmas 1939!',
    explore: [
      'Tasked with writing an original story to save the store money on coloring books, Robert L. May drafted the tale of an outsider reindeer whose glowing red nose turns out to save Christmas Eve in dense fog.',
      'In 1949, May’s brother-in-law Johnny Marks set the story to music; Gene Autry’s recording became a global #1 hit, followed by the 1964 Rankin/Bass television special.',
    ],
    deepHistory: [
      'May originally considered naming the reindeer “Rollo” or “Reginald” before settling on “Rudolph” because of its gentle alliteration with “red-nosed reindeer.” In 1947, Montgomery Ward generously transferred the copyright directly to May.',
    ],
    interestingFacts: [
      'Rudolph is preserved as a beloved American pop-culture artifact in the Smithsonian Institution collections.',
    ],
    relatedIds: ['eight_reindeer_and_myth', 'reindeer_biology'],
    sources: [
      { name: 'Smithsonian Institution — Rudolph the Red-Nosed Reindeer', url: 'https://www.si.edu/collections/snapshot/rudolph-red-nosed-reindeer' },
    ],
    verifiedDate: '2026-12-24',
  },

  // ==================== CATEGORY H: NORTH POLE ====================
  {
    id: 'north_pole_geography',
    title: 'The Real North Pole vs. Santa’s Mythical Village',
    category: 'north_pole',
    historicalPeriod: 'Geography & 19th-Century Mythology',
    evidenceClass: 'DOCUMENTED_HISTORY',
    secondaryClass: 'FICTIONAL_MYTHOLOGY',
    summary:
      'The geographic North Pole lies in the middle of the Arctic Ocean on shifting sea ice—there is no landmass or real toy factory there.',
    quickFact:
      'Santa’s North Pole village is fictional mythology; in reality, the North Pole floats above ocean waters roughly 4,000 meters deep.',
    explore: [
      'Located at 90°N latitude, about 725 km (450 miles) north of Greenland, the geographic North Pole experiences one continuous sunrise/day in summer and one long polar night in winter.',
      'The broader Arctic region includes northern lands across Canada, Greenland, Norway, Sweden, Finland, Russia, and Alaska—home to polar bears, Arctic foxes, ringed seals, narwhals, belugas, and resilient human communities.',
    ],
    deepHistory: [
      'Why is Santa placed there? In the 1860s, Thomas Nast chose the North Pole because it remained unmapped and unowned by any nation, sparking wonder and fairness across cultures.',
      'Today, several real towns celebrate Santa lore tourism—most famously Rovaniemi in Finnish Lapland—while Canada Post assigns Santa the playful postal code H0H 0H0.',
    ],
    interestingFacts: [
      'The geographic North Pole differs from the magnetic North Pole, which slowly wanders over time.',
    ],
    relatedIds: ['thomas_nast_santa', 'reindeer_biology', 'country_finland'],
    sources: [
      { name: 'Encyclopaedia Britannica — North Pole', url: 'https://www.britannica.com/place/North-Pole' },
      { name: 'Encyclopaedia Britannica — Arctic', url: 'https://www.britannica.com/place/Arctic' },
    ],
    verifiedDate: '2026-12-24',
    unlockHint: 'Climb to Santa’s Landing overlook.',
  },
];

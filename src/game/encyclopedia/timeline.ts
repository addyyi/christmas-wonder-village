import { TimelineMilestone } from './types';

export const CHRISTMAS_TIMELINE: TimelineMilestone[] = [
  {
    id: 'tl_nativity',
    yearLabel: 'c. 6–4 BCE',
    sortYear: -5,
    certainty: 'approximate',
    title: 'Birth of Jesus in Bethlehem (Nativity)',
    category: 'nativity',
    evidenceClass: 'RELIGIOUS_TRADITION',
    description:
      'According to the Gospels of Matthew and Luke, Jesus was born in Bethlehem in Judea during the reign of King Herod the Great (who died around 4 BCE). No gospel records a calendar date or year.',
    significance:
      'Forms the theological and narrative foundation of the Christian celebration of Christmas.',
    source: {
      name: 'Encyclopaedia Britannica — Nativity',
      url: 'https://www.britannica.com/topic/Nativity',
    },
    relatedEntryId: 'nativity_story',
  },
  {
    id: 'tl_clement',
    yearLabel: 'c. 195–211 CE',
    sortYear: 200,
    certainty: 'approximate',
    title: 'Early Christian Debates on Jesus’ Birth Date',
    category: 'christmas_history',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Clement of Alexandria records scholars proposing spring dates such as May 20 or April 19–20, showing early Christians did not yet universally observe December 25.',
    significance:
      'Demonstrates that the December 25 observance emerged gradually over the third and fourth centuries.',
    source: {
      name: 'Encyclopaedia Britannica — Christmas',
      url: 'https://www.britannica.com/topic/Christmas',
    },
    relatedEntryId: 'december_25_origins',
  },
  {
    id: 'tl_nicholas',
    yearLabel: '4th Century CE',
    sortYear: 320,
    certainty: 'approximate',
    title: 'Saint Nicholas, Bishop of Myra',
    category: 'saint_nicholas',
    evidenceClass: 'FOLKLORE_LEGEND',
    description:
      'Christian tradition places Bishop Nicholas in Myra (modern Demre, Turkey). Contemporary historical documents about his specific life events are scarce, though his veneration spread rapidly after the 4th century.',
    significance:
      'Inspired European feast-day gift-giving (December 6), Dutch Sinterklaas, and eventually the modern figure of Santa Claus.',
    source: {
      name: 'Encyclopaedia Britannica — St. Nicholas',
      url: 'https://www.britannica.com/biography/Saint-Nicholas',
    },
    relatedEntryId: 'saint_nicholas_bio',
  },
  {
    id: 'tl_philocalian',
    yearLabel: '336 CE (copied 354 CE)',
    sortYear: 336,
    certainty: 'certain',
    title: 'Earliest Documented December 25 Feast in Rome',
    category: 'christmas_history',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'The Depositio Martyrum preserved inside the Chronograph of 354 CE records Christ’s birth being celebrated on VIII Kalends of January (December 25) in Rome.',
    significance:
      'Provides the oldest surviving documentary witness to a fixed December 25 Christmas celebration.',
    source: {
      name: 'Encyclopaedia Britannica — Christmas',
      url: 'https://www.britannica.com/topic/Christmas',
    },
    relatedEntryId: 'early_christmas_history',
  },
  {
    id: 'tl_charlemagne',
    yearLabel: '800 CE',
    sortYear: 800,
    certainty: 'certain',
    title: 'Coronation of Charlemagne on Christmas Day',
    category: 'christmas_history',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Pope Leo III crowned Charlemagne as Emperor of the Romans in St. Peter’s Basilica on December 25, 800.',
    significance:
      'Shows Christmas Day had become a major political and ceremonial date in medieval Europe.',
    source: {
      name: 'Encyclopaedia Britannica — Charlemagne',
      url: 'https://www.britannica.com/biography/Charlemagne',
    },
    relatedEntryId: 'medieval_christmas',
  },
  {
    id: 'tl_greccio',
    yearLabel: '1223 CE',
    sortYear: 1223,
    certainty: 'certain',
    title: 'First Living Nativity Scene at Greccio',
    category: 'nativity',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Francis of Assisi staged a live manger scene with hay, an ox, and a donkey in a cave near Greccio, Italy, during Christmas Eve Mass, recorded by biographer Thomas of Celano.',
    significance:
      'Sparked the enduring European and global tradition of church and home Nativity displays (presepe / crèche).',
    source: {
      name: 'Encyclopaedia Britannica — Creche',
      url: 'https://www.britannica.com/art/creche',
    },
    relatedEntryId: 'nativity_scenes',
  },
  {
    id: 'tl_paradise_tree',
    yearLabel: '16th–17th Century',
    sortYear: 1605,
    certainty: 'approximate',
    title: 'Indoor Decorated Christmas Trees in Germany',
    category: 'christmas_trees',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Records from the Upper Rhine region (including Strasbourg in 1605) describe evergreen firs brought indoors and adorned with paper roses, apples, wafers, and sweets.',
    significance:
      'Connects medieval “paradise tree” plays directly to the modern decorated Christmas tree.',
    source: {
      name: 'Encyclopaedia Britannica — Christmas tree',
      url: 'https://www.britannica.com/plant/Christmas-tree',
    },
    relatedEntryId: 'christmas_tree_history',
  },
  {
    id: 'tl_cologne_candy',
    yearLabel: '1670 (legendary)',
    sortYear: 1670,
    certainty: 'traditional',
    title: 'Cologne Choirmaster Candy Cane Legend',
    category: 'decorations',
    evidenceClass: 'FOLKLORE_LEGEND',
    description:
      'A popular story credits a Cologne Cathedral choirmaster with bending white sugar sticks into shepherd’s crooks in 1670. Historians have found no 17th-century contemporary record confirming the tale.',
    significance:
      'Illustrates the difference between widely repeated holiday folklore and documented confectionery history.',
    source: {
      name: 'Smithsonian Magazine / History',
      url: 'https://www.smithsonianmag.com/',
    },
    relatedEntryId: 'candy_cane_history',
  },
  {
    id: 'tl_queen_charlotte',
    yearLabel: '1800 CE',
    sortYear: 1800,
    certainty: 'certain',
    title: 'Queen Charlotte’s Christmas Tree at Windsor',
    category: 'christmas_trees',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'German-born Queen Charlotte, wife of King George III, set up the first well-documented Christmas tree in England at Queen’s Lodge, Windsor.',
    significance:
      'Preceded Prince Albert and Queen Victoria by four decades, proving the tradition arrived via German royal ties earlier than commonly believed.',
    source: {
      name: 'English Heritage — Christmas Greenery',
      url: 'https://www.english-heritage.org.uk/learn/histories/christmas-greenery-history/',
    },
    relatedEntryId: 'christmas_tree_britain_us',
  },
  {
    id: 'tl_silent_night',
    yearLabel: '1818 CE',
    sortYear: 1818,
    certainty: 'certain',
    title: 'First Performance of “Silent Night”',
    category: 'music',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'On Christmas Eve 1818 in Oberndorf, Austria, priest Joseph Mohr and organist Franz Xaver Gruber performed “Stille Nacht” for the first time with guitar accompaniment.',
    significance:
      'Became one of the most translated and recognized Christmas carols worldwide (later inscribed as UNESCO intangible cultural heritage in Austria).',
    source: {
      name: 'Encyclopaedia Britannica Kids — Franz Xaver Gruber',
      url: 'https://kids.britannica.com/students/article/Franz-Xaver-Gruber/325330',
    },
    relatedEntryId: 'carols_silent_night',
  },
  {
    id: 'tl_moore_poem',
    yearLabel: '1823 CE',
    sortYear: 1823,
    certainty: 'certain',
    title: '“A Visit from St. Nicholas” Published',
    category: 'santa_claus',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Published anonymously in the Troy Sentinel on December 23, 1823 (later attributed to Clement Clarke Moore, with some scholars also studying Henry Livingston Jr.). Introduced eight named flying reindeer and a sleigh landing on rooftops.',
    significance:
      'Transformed St. Nicholas from a stern European bishop into the cheerful rooftop gift-bringer of American folklore.',
    source: {
      name: 'Library of Congress — A Visit from St. Nicholas',
      url: 'https://www.loc.gov/',
    },
    relatedEntryId: 'moore_poem_1823',
  },
  {
    id: 'tl_first_card',
    yearLabel: '1843 CE',
    sortYear: 1843,
    certainty: 'certain',
    title: 'First Commercially Printed Christmas Card',
    category: 'decorations',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'Sir Henry Cole commissioned artist John Callcott Horsley in London to design a lithographed Christmas card; 1,000 copies were printed and hand-colored.',
    significance:
      'Launched the modern holiday greeting card industry, aided by Britain’s newly introduced Penny Post.',
    source: {
      name: 'Victoria and Albert Museum — First Christmas Card',
      url: 'https://www.vam.ac.uk/articles/the-first-christmas-card',
    },
    relatedEntryId: 'christmas_cards',
  },
  {
    id: 'tl_victorian_tree',
    yearLabel: '1848 CE',
    sortYear: 1848,
    certainty: 'certain',
    title: 'Royal Family Tree Engraving in Illustrated London News',
    category: 'christmas_history',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'An engraving showing Queen Victoria, Prince Albert, and their children around a decorated spruce at Windsor Castle circulated widely across Britain and North America.',
    significance:
      'Turned the Christmas tree into a defining symbol of Victorian family Christmas.',
    source: {
      name: 'English Heritage — Victorian Christmas Traditions',
      url: 'https://www.english-heritage.org.uk/christmas/victorian-christmas-traditions/',
    },
    relatedEntryId: 'victorian_christmas',
  },
  {
    id: 'tl_mrs_claus_origin',
    yearLabel: '1849 & 1889 CE',
    sortYear: 1849,
    certainty: 'certain',
    title: 'Mrs. Claus Enters Print Literature',
    category: 'mrs_claus',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    description:
      'James Rees’s 1849 short story “A Christmas Legend” contains one of the earliest print mentions of Santa’s wife. Katharine Lee Bates gave her a lively speaking role in the 1889 poem “Goody Santa Claus on a Sleigh Ride.”',
    significance:
      'Established Mrs. Claus as a lasting fictional companion in North Pole Christmas stories.',
    source: {
      name: 'Library of Congress / Literary Archives',
      url: 'https://www.loc.gov/',
    },
    relatedEntryId: 'mrs_claus_origins',
  },
  {
    id: 'tl_nast_santa',
    yearLabel: '1863–1886 CE',
    sortYear: 1863,
    certainty: 'certain',
    title: 'Thomas Nast Popularizes the North Pole & Red Suit',
    category: 'santa_claus',
    evidenceClass: 'DOCUMENTED_HISTORY',
    description:
      'German-born illustrator Thomas Nast drew Santa Claus for Harper’s Weekly over more than two decades, solidifying the North Pole residence, toy workshop, naughty-and-nice ledger, and red fur-trimmed suit.',
    significance:
      'Proves Santa’s red suit and North Pole workshop existed decades before Coca-Cola’s 1931 ad campaign.',
    source: {
      name: 'Encyclopaedia Britannica — Santa Claus',
      url: 'https://www.britannica.com/topic/Santa-Claus',
    },
    relatedEntryId: 'thomas_nast_santa',
  },
  {
    id: 'tl_sundblom',
    yearLabel: '1931–1964 CE',
    sortYear: 1931,
    certainty: 'certain',
    title: 'Haddon Sundblom’s Coca-Cola Santa Paintings',
    category: 'santa_claus',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    description:
      'Haddon Sundblom painted realistic, warm oil portraits of Santa Claus for Coca-Cola magazine advertisements from 1931 to 1964, building directly on Clement Clarke Moore’s poem and earlier red-suited depictions.',
    significance:
      'Did not invent Santa or the red suit, but heavily standardized his grandfatherly, rosy-cheeked global visual icon.',
    source: {
      name: 'The Coca-Cola Company Archives — Haddon Sundblom',
      url: 'https://www.coca-colacompany.com/about-us/history/haddon-sundblom-and-the-coca-cola-santas',
    },
    relatedEntryId: 'sundblom_coca_cola',
  },
  {
    id: 'tl_rudolph',
    yearLabel: '1939 CE',
    sortYear: 1939,
    certainty: 'certain',
    title: 'Rudolph the Red-Nosed Reindeer Created',
    category: 'reindeer',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    description:
      'Copywriter Robert L. May wrote the story of Rudolph for Montgomery Ward department stores in Chicago as a free holiday coloring booklet; 2.4 million copies were distributed in 1939.',
    significance:
      'Added a ninth fictional reindeer to the original eight named in the 1823 poem.',
    source: {
      name: 'Smithsonian Institution — Rudolph the Red-Nosed Reindeer',
      url: 'https://www.si.edu/collections/snapshot/rudolph-red-nosed-reindeer',
    },
    relatedEntryId: 'rudolph_origin',
  },
];

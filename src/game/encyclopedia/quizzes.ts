import { QuizQuestion, QuizTopicId } from './types';

export const QUIZ_TOPICS: { id: QuizTopicId; label: string; description: string }[] = [
  { id: 'history', label: 'Christmas History', description: 'Early records, dates, and Victorian customs' },
  { id: 'santa', label: 'Santa Claus', description: 'Evolution from folklore to modern illustration' },
  { id: 'saint_nicholas', label: 'Saint Nicholas', description: 'The 4th-century bishop of Myra and legends' },
  { id: 'reindeer', label: 'Reindeer & Rudolph', description: 'Arctic biology vs. Christmas mythology' },
  { id: 'world', label: 'Around the World', description: 'Global customs including India’s diversity' },
  { id: 'decorations', label: 'Decorations & Symbols', description: 'Trees, cards, candy canes, and Nativity' },
  { id: 'food', label: 'Festive Food', description: 'Traditional holiday dishes across cultures' },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // History
  {
    id: 'q_hist_1',
    topic: 'history',
    question: 'What is the earliest surviving document to list December 25 as the celebration of Christ’s birth in Rome?',
    options: [
      'The Gospel of Luke',
      'The Chronograph of 354 CE (Depositio Martyrum)',
      'The Magna Carta',
      'The Illustrated London News of 1848',
    ],
    correctIndex: 1,
    explanation:
      'The Depositio Martyrum preserved inside the Chronograph of 354 CE records a Roman observance of Christ’s birth on December 25 (referring to 336 CE). The Gospels do not give a calendar date.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica',
  },
  {
    id: 'q_hist_2',
    topic: 'history',
    question: 'What is the “Calculation Theory” for why early Christians chose December 25?',
    options: [
      'It matched the Roman festival of Saturnalia, which occurred on December 25.',
      'Some early Christians placed Jesus’ conception on March 25 and counted nine months forward to December 25.',
      'Astronomers calculated the exact planetary alignment in 336 CE.',
      'Pope Gregory XIII chose it during the 1582 calendar reform.',
    ],
    correctIndex: 1,
    explanation:
      'Historians discuss both the Calculation Theory (nine months after March 25) and the solar/solstice theory. Notably, Roman Saturnalia ran Dec 17–23, ending before December 25.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica & Biblical Scholarship',
  },
  {
    id: 'q_hist_3',
    topic: 'history',
    question: 'Which royal figure is credited with setting up the first documented Christmas tree in England in 1800?',
    options: [
      'Prince Albert',
      'Queen Elizabeth I',
      'Queen Charlotte (German-born wife of George III)',
      'King Henry VIII',
    ],
    correctIndex: 2,
    explanation:
      'Queen Charlotte introduced a decorated evergreen tree at Queen’s Lodge, Windsor in 1800. Prince Albert and Queen Victoria popularized the custom nationwide in the 1840s.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'English Heritage',
  },

  // Santa Claus
  {
    id: 'q_santa_1',
    topic: 'santa',
    question: 'Did Coca-Cola invent Santa Claus’s red suit in 1931?',
    options: [
      'Yes, Santa always wore green until 1931.',
      'No — illustrators such as Thomas Nast drew Santa in a red suit decades earlier.',
      'Yes, Haddon Sundblom invented the name Santa Claus too.',
      'No, the red suit was introduced by Robert L. May in 1939.',
    ],
    correctIndex: 1,
    explanation:
      'Haddon Sundblom’s 1931–1964 paintings helped standardize the warm, lifelike modern image of Santa, but red-suited Santas appeared earlier in 19th-century illustrations by Thomas Nast and others.',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    sourceName: 'Coca-Cola Archives & Britannica',
  },
  {
    id: 'q_santa_2',
    topic: 'santa',
    question: 'Which 1823 poem first popularized Santa arriving in a sleigh pulled by eight named reindeer?',
    options: [
      'A Christmas Carol',
      'A Visit from St. Nicholas (“’Twas the Night Before Christmas”)',
      'Goody Santa Claus on a Sleigh Ride',
      'Silent Night',
    ],
    correctIndex: 1,
    explanation:
      'Published anonymously in Troy, New York, on December 23, 1823 (commonly attributed to Clement Clarke Moore), the poem established the miniature sleigh and eight named reindeer.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Library of Congress',
  },
  {
    id: 'q_santa_3',
    topic: 'santa',
    question: 'Which 19th-century American cartoonist popularized the North Pole home and toy workshop in Harper’s Weekly?',
    options: ['Thomas Nast', 'John Callcott Horsley', 'Norman Rockwell', 'Charles Dickens'],
    correctIndex: 0,
    explanation:
      'Thomas Nast drew Santa Claus for Harper’s Weekly between 1863 and 1886, anchoring him at the North Pole with a workshop and a book of children’s behavior.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica',
  },

  // Saint Nicholas
  {
    id: 'q_nick_1',
    topic: 'saint_nicholas',
    question: 'Where did the historical bishop Saint Nicholas traditionally live during the 4th century?',
    options: [
      'Oslo, Norway',
      'Myra, Lycia (modern-day Demre, Turkey)',
      'Bethlehem, Judea',
      'Amsterdam, Netherlands',
    ],
    correctIndex: 1,
    explanation:
      'Saint Nicholas is associated with Myra in ancient Lycia (now Demre on Turkey’s Mediterranean coast). His feast day is celebrated on December 6.',
    evidenceClass: 'FOLKLORE_LEGEND',
    sourceName: 'Encyclopaedia Britannica',
  },
  {
    id: 'q_nick_2',
    topic: 'saint_nicholas',
    question: 'Which Dutch figure directly carried Saint Nicholas traditions into the English name “Santa Claus”?',
    options: ['Krampus', 'Sinterklaas', 'Belsnickel', 'La Befana'],
    correctIndex: 1,
    explanation:
      'Dutch settlers brought the tradition of Sinterklaas to New Amsterdam (New York). English speakers adapted “Sinterklaas” into “Santa Claus.”',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica',
  },

  // Reindeer
  {
    id: 'q_rein_1',
    topic: 'reindeer',
    question: 'How was Rudolph the Red-Nosed Reindeer created in 1939?',
    options: [
      'He appeared in Clement Clarke Moore’s 1823 poem.',
      'Copywriter Robert L. May wrote him for a Montgomery Ward department store holiday booklet.',
      'He comes from an ancient medieval Norwegian saga.',
      'He was named after a real sled reindeer at the North Pole.',
    ],
    correctIndex: 1,
    explanation:
      'Robert L. May wrote the story in 1939 for Montgomery Ward in Chicago; 2.4 million free copies were handed out to shoppers that Christmas season.',
    evidenceClass: 'FICTIONAL_MYTHOLOGY',
    sourceName: 'Smithsonian Institution',
  },
  {
    id: 'q_rein_2',
    topic: 'reindeer',
    question: 'What distinguishes real-world reindeer (Rangifer tarandus) from all other deer species?',
    options: [
      'They can fly during Arctic winters.',
      'Both male and female reindeer grow antlers, and females typically retain theirs through winter.',
      'They live exclusively on floating sea ice at the exact geographic North Pole.',
      'They hibernate underground for six months.',
    ],
    correctIndex: 1,
    explanation:
      'Reindeer are the only deer species where females also grow antlers. Males usually shed theirs after autumn, meaning antlered reindeer pictured on Christmas Eve would biologically be female (or young males)!',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica',
  },

  // World
  {
    id: 'q_world_1',
    topic: 'world',
    question: 'Which statement best describes Christmas traditions in India?',
    options: [
      'Every state celebrates identically with snow and gingerbread.',
      'Celebrations are deeply diverse regionally — from Goa’s kuswar and cribs to Kerala’s plum cake and appam, Kolkata’s Bow Barracks, and Northeast community choirs.',
      'Christmas is only celebrated in one coastal city.',
      'Paper stars and Midnight Mass are absent in India.',
    ],
    correctIndex: 1,
    explanation:
      'India has vibrant, regionally distinct Christian and cultural traditions, including St. Thomas Christian heritage in Kerala, Portuguese-influenced customs in Goa, Anglo-Indian celebrations in Kolkata, and choir gatherings across the Northeast.',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    sourceName: 'Indian Cultural Heritage Overview',
  },
  {
    id: 'q_world_2',
    topic: 'world',
    question: 'In Japan, what festive meal became a hugely popular secular Christmas Eve tradition since the 1970s?',
    options: ['Roast goose', 'KFC fried chicken and strawberry shortcake', 'Tamales', 'Bacalhau'],
    correctIndex: 1,
    explanation:
      'Following a successful 1974 marketing campaign, fried chicken alongside decorated Japanese strawberry sponge cake became a widespread contemporary custom in Japan.',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    sourceName: 'Smithsonian / Cultural Histories',
  },

  // Decorations
  {
    id: 'q_dec_1',
    topic: 'decorations',
    question: 'Who organized the first documented living Nativity scene in Greccio, Italy, in 1223?',
    options: ['Martin Luther', 'Francis of Assisi', 'Henry Cole', 'Thomas Nast'],
    correctIndex: 1,
    explanation:
      'Francis of Assisi created a live manger display with hay, an ox, and a donkey in a cave outside Greccio on Christmas Eve 1223.',
    evidenceClass: 'DOCUMENTED_HISTORY',
    sourceName: 'Encyclopaedia Britannica',
  },
  {
    id: 'q_dec_2',
    topic: 'decorations',
    question: 'How do historians evaluate the famous story that a Cologne choirmaster invented the candy cane in 1670?',
    options: [
      'It is proven by surviving 1670 cathedral receipts.',
      'It is popular folklore with no surviving 17th-century contemporary documentation.',
      'It actually happened in 1931 in Atlanta.',
      'It was written in the 1823 poem A Visit from St. Nicholas.',
    ],
    correctIndex: 1,
    explanation:
      'While sugar sticks existed in Europe, historians note there is no contemporary 17th-century record verifying the Cologne choirmaster tale. Red-and-white peppermint stripes grew popular around 1900.',
    evidenceClass: 'FOLKLORE_LEGEND',
    sourceName: 'Confectionery History & Smithsonian',
  },

  // Food
  {
    id: 'q_food_1',
    topic: 'food',
    question: 'Which traditional Goan Christmas dessert consists of multiple thin baked layers made with coconut milk, eggs, and ghee?',
    options: ['Panettone', 'Bebinca', 'Stollen', 'Bûche de Noël'],
    correctIndex: 1,
    explanation:
      'Bebinca is a beloved multi-layered Goan festive cake served alongside kuswar platters (such as kulkuls and neureos) during Christmas.',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    sourceName: 'Goan Culinary Heritage',
  },
  {
    id: 'q_food_2',
    topic: 'food',
    question: 'Which country is famous for the tall domed sweet Christmas bread “panettone”?',
    options: ['Italy', 'Sweden', 'Australia', 'Mexico'],
    correctIndex: 0,
    explanation:
      'Panettone originated in Milan, Italy, and is enjoyed across Italy and in countries with large Italian diasporas such as Brazil and Argentina.',
    evidenceClass: 'MODERN_CULTURAL_TRADITION',
    sourceName: 'Encyclopaedia Britannica',
  },
];

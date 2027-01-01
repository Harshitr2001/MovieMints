// Every title, person and review here is invented, and the pictures are generated drawings.

export const DEMO_PASSWORD = 'MovieMints@123';

const email = name => `${name}@moviemints.test`;

export const users = {
  admin: { name: 'Demo Admin', email: email('admin'), role: 'admin' },
  member: { name: 'Demo Member', email: email('member') },
  unverified: {
    name: 'New Member',
    email: email('new'),
    isVerified: false,
  },
  asha: { name: 'Asha', email: email('asha') },
  kabir: { name: 'Kabir', email: email('kabir') },
  meher: { name: 'Meher', email: email('meher') },
};

/** In the order of the numbered pictures in assets/avatars. */
export const actors = {
  ishani: {
    name: 'Ishani Talverkar',
    gender: 'female',
    about:
      'Trained in street theatre before moving to films. Known for quiet, watchful leads.',
  },
  rudransh: {
    name: 'Rudransh Pillaiwar',
    gender: 'male',
    about: 'A character actor who has played more station masters than anyone.',
  },
  kaveri: {
    name: 'Kaveri Ambalkar',
    gender: 'female',
    about: 'Writes and acts. Her scripts usually begin in a kitchen.',
  },
  nihal: {
    name: 'Nihal Barotiwala',
    gender: 'male',
    about: 'Came to films through college comedy and never lost the timing.',
  },
  sulochana: {
    name: 'Sulochana Devrukhe',
    gender: 'female',
    about: 'Four decades on stage and screen, most often as the sharpest aunt.',
  },
  devak: {
    name: 'Devak Rathviraj',
    gender: 'male',
    about: 'Director and writer of slow thrillers set far away from cities.',
  },
  oorja: {
    name: 'Oorja Kelharane',
    gender: 'female',
    about: 'A singer who now plays singers, and sometimes detectives.',
  },
  samarjit: {
    name: 'Samarjit Bhoslekar',
    gender: 'male',
    about: 'A former swimmer with a run of sea stories behind him.',
  },
  pallavika: {
    name: 'Pallavika Naironi',
    gender: 'female',
    about: 'Directs family dramas with large casts and very small houses.',
  },
  firoz: {
    name: 'Firoz Daruwalkar',
    gender: 'male',
    about:
      'Retired from banking at fifty to act. Plays honest men with secrets.',
  },
  tanvika: {
    name: 'Tanvika Sehranpuri',
    gender: 'female',
    about: 'Does her own stunts and prefers stories that need them.',
  },
  ahaan: {
    name: 'Ahaan Mirchandwar',
    gender: 'male',
    about: 'A writer first. Acts when nobody else fits the part.',
  },
};

/** Oldest first. The last ones open the home page. */
export const movies = [
  {
    title: 'Ret Ka Naksha',
    poster: 'ret-ka-naksha.jpg',
    status: 'private',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2025-11-14',
    genres: ['Adventure', 'Drama'],
    tags: ['desert', 'journey'],
    storyLine:
      'Three cousins follow a hand-drawn map across the dunes to find the well their grandfather never stopped talking about.',
    director: 'devak',
    writers: ['devak'],
    cast: [
      ['tanvika', 'Reva', true],
      ['samarjit', 'Jaitra', false],
    ],
  },
  {
    title: 'Masala Dabba Mornings',
    poster: 'masala-dabba-mornings.jpg',
    type: 'TV Series',
    language: 'Hindi',
    releaseDate: '2021-06-07',
    genres: ['Comedy', 'Family'],
    tags: ['food', 'family', 'kitchen'],
    storyLine:
      'A radio cook goes on air from her own kitchen every morning, and the neighbours refuse to stay out of the recipe.',
    director: 'pallavika',
    writers: ['kaveri'],
    cast: [
      ['sulochana', 'Shanta Tai', true],
      ['nihal', 'Bittu', false],
      ['kaveri', 'Meenal', false],
    ],
    reviews: { asha: [8, 'Warm and very funny. Do not watch it hungry.'] },
  },
  {
    title: 'Dhundhpur',
    poster: 'dhundhpur.jpg',
    type: 'Web Series',
    language: 'Hindi',
    releaseDate: '2022-10-21',
    genres: ['Horror', 'Mystery'],
    tags: ['mystery', 'village', 'night'],
    storyLine:
      'A census officer arrives in a village where every house is counted twice, and one of them is always lit.',
    director: 'devak',
    writers: ['devak', 'ahaan'],
    cast: [
      ['rudransh', 'Officer Madhav', true],
      ['oorja', 'Nandini', true],
    ],
    reviews: {
      kabir: [
        7,
        'The first four episodes are superb. The ending explains too much.',
      ],
      meher: [8, 'Scary without a single loud noise.'],
    },
  },
  {
    title: 'Amaltas Colony 12',
    poster: 'amaltas-colony-12.jpg',
    type: 'TV Series',
    language: 'Hindi',
    releaseDate: '2020-03-02',
    genres: ['Drama', 'Family'],
    tags: ['family', 'neighbours'],
    storyLine:
      'Twelve houses, one water tank and thirty years of unfinished arguments under the yellow trees.',
    director: 'pallavika',
    writers: ['pallavika', 'kaveri'],
    cast: [
      ['firoz', 'Mr. Batliwar', true],
      ['sulochana', 'Kamla Bua', true],
      ['ishani', 'Pihu', false],
    ],
    reviews: {
      meher: [9, 'Feels like visiting relatives you actually like.'],
      asha: [7, ''],
    },
  },
  {
    title: 'Pahadi Radio Club',
    poster: 'pahadi-radio-club.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2023-04-28',
    genres: ['Music', 'Drama'],
    tags: ['music', 'mountains', 'friendship'],
    storyLine:
      'Snow cuts off a hill town, so four schoolfriends repair an old transmitter and become its only station.',
    director: 'kaveri',
    writers: ['ahaan'],
    cast: [
      ['oorja', 'Simran', true],
      ['ahaan', 'Lobsang', false],
      ['firoz', 'Headmaster', false],
    ],
    reviews: {
      kabir: [8, 'The songs stay with you for days.'],
      asha: [9, 'Small story, big heart.'],
    },
  },
  {
    title: 'Midnight Tiffin Club',
    poster: 'midnight-tiffin-club.jpg',
    type: 'Web Series',
    language: 'Hindi',
    releaseDate: '2024-01-19',
    genres: ['Comedy', 'Drama'],
    tags: ['food', 'city', 'night'],
    storyLine:
      'Night-shift workers start swapping home-cooked tiffins on a rooftop. Then somebody begins leaving notes inside them.',
    director: 'kaveri',
    writers: ['kaveri'],
    cast: [
      ['nihal', 'Chirag', true],
      ['ishani', 'Zoya', true],
    ],
    reviews: {
      meher: [9, 'The rooftop scenes are lovely.'],
      kabir: [8, 'Light, honest and just the right length.'],
      asha: [8, ''],
    },
  },
  {
    title: 'Boats of Mandvaa',
    poster: 'boats-of-mandvaa.jpg',
    type: 'Film',
    language: 'Gujarati',
    releaseDate: '2022-08-12',
    genres: ['Drama', 'History'],
    tags: ['sea', 'family', 'journey'],
    storyLine:
      'The last boatbuilder of a harbour town agrees to build one more ship, on the condition that his son sails it.',
    director: 'samarjit',
    writers: ['firoz', 'samarjit'],
    cast: [
      ['firoz', 'Harjivan', true],
      ['samarjit', 'Kesar', true],
      ['tanvika', 'Rami', false],
    ],
    reviews: {
      meher: [9, 'Every frame could hang on a wall.'],
      kabir: [7, 'Slow at the start, worth the wait.'],
    },
  },
  {
    title: 'The Nilgiri Ledger',
    poster: 'the-nilgiri-ledger.jpg',
    type: 'Web Series',
    language: 'Tamil',
    releaseDate: '2024-09-06',
    genres: ['Crime', 'Thriller'],
    tags: ['mystery', 'mountains'],
    storyLine:
      'An auditor finds the same signature in forty years of tea estate accounts. The man who signed them died in the first.',
    director: 'devak',
    writers: ['ahaan'],
    cast: [
      ['oorja', 'Inspector Yazhini', true],
      ['firoz', 'The estate manager', false],
      ['rudransh', 'Selvan', false],
    ],
    reviews: {
      asha: [9, 'Accounting has never been this tense.'],
      kabir: [9, 'Watched all of it in one night.'],
    },
  },
  {
    title: 'The Mango Heist',
    poster: 'the-mango-heist.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2023-05-26',
    genres: ['Comedy', 'Crime'],
    tags: ['food', 'heist', 'village'],
    storyLine:
      'One prize-winning tree, one very proud landlord and a family who have waited eleven summers for a taste.',
    director: 'pallavika',
    writers: ['ahaan', 'kaveri'],
    cast: [
      ['nihal', 'Guddu', true],
      ['sulochana', 'Amma', true],
      ['rudransh', 'The landlord', false],
    ],
    reviews: {
      asha: [8, 'The ladder scene alone is worth the ticket.'],
      kabir: [7, 'Silly in the best way.'],
      meher: [8, ''],
    },
  },
  {
    title: 'Aakhri Signal',
    poster: 'aakhri-signal.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2024-02-09',
    genres: ['Thriller', 'Mystery'],
    tags: ['train', 'night', 'mystery'],
    storyLine:
      'On his final night shift a signalman stops a train that is on no timetable, and its passengers ask him what year it is.',
    director: 'devak',
    writers: ['devak'],
    cast: [
      ['rudransh', 'Baburao', true],
      ['tanvika', 'The passenger', true],
    ],
    reviews: {
      kabir: [9, 'I kept guessing until the last minute.'],
      meher: [8, 'Two actors, one cabin, no dull moment.'],
    },
  },
  {
    title: 'Paper Lantern Nagar',
    poster: 'paper-lantern-nagar.jpg',
    type: 'Film',
    language: 'Marathi',
    releaseDate: '2024-10-31',
    genres: ['Family', 'Drama'],
    tags: ['festival', 'family', 'city'],
    storyLine:
      'A lantern maker has one week to light a whole neighbourhood, and a granddaughter who would rather sell it all online.',
    director: 'pallavika',
    writers: ['pallavika'],
    cast: [
      ['sulochana', 'Aaji', true],
      ['ishani', 'Tara', true],
      ['ahaan', 'Omkar', false],
    ],
    reviews: {
      asha: [9, 'Took my mother. We both cried.'],
      meher: [8, 'Beautiful to look at, and the grandmother steals the film.'],
      kabir: [8, ''],
    },
  },
  {
    title: 'Monsoon Junction',
    poster: 'monsoon-junction.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2024-07-12',
    genres: ['Romance', 'Drama'],
    tags: ['train', 'rain', 'journey'],
    storyLine:
      'Floods hold a long-distance train at a tiny station for three days. Two strangers share the only dry bench.',
    director: 'kaveri',
    writers: ['kaveri', 'ahaan'],
    cast: [
      ['ishani', 'Anvi', true],
      ['samarjit', 'Vihan', true],
      ['rudransh', 'The station master', false],
    ],
    reviews: {
      asha: [
        9,
        'A love story with patience. The rain deserves its own credit.',
      ],
      kabir: [8, 'Lovely chemistry, and a great station master.'],
      meher: [9, 'I wanted the train to stay there.'],
      member: [8, 'Simple and charming.'],
    },
  },
];

// Titles, credits and release dates are real and were checked on Wikipedia and Wikidata.
// Storylines, pictures, reviews and ratings are made up for this demo.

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
  asha: { name: 'Asha (demo)', email: email('asha') },
  kabir: { name: 'Kabir (demo)', email: email('kabir') },
  meher: { name: 'Meher (demo)', email: email('meher') },
};

const women = [
  'Ahsaas Channa',
  'Aneet Padda',
  'Ashwiny Iyer Tiwari',
  'Deepika Padukone',
  'Diana Penty',
  'Geetanjali Kulkarni',
  'Kalki Koechlin',
  'Katrina Kaif',
  'Kriti Sanon',
  'Neena Gupta',
  'Radhika Madan',
  'Ratna Pathak Shah',
  'Reema Kagti',
  'Rupali Ganguly',
  'Seema Pahwa',
  'Supriya Pathak',
  'Vaishali Kasaravalli',
  'Vandana Pathak',
  'Zoya Akhtar',
];

// Gender could not be confirmed in the sources, so it is left open.
const unconfirmed = [
  'Aatish Kapadia',
  'Abhishek Yadav',
  'Amrit Raj Gupta',
  'Chandan Kumar',
  'Chandan Roy',
  'Deepak Kumar Mishra',
  'Faisal Malik',
  'Master Manjunath',
  'Nikhil Vijay',
  'Pooja Ladha Surti',
  'Raghav Subbu',
  'Ranjan Raj',
  'Sankalp Sadanah',
  'Saurabh Khanna',
  'Shreyas Jain',
  'Vaibhav Raj Gupta',
];

/** Oldest first. The last ones open the home page. `tmdb` is the title's address on themoviedb.org. */
export const movies = [
  {
    title: 'Zindagi Na Milegi Dobara',
    tmdb: 'movie/61202',
    poster: 'zindagi-na-milegi-dobara.jpg',
    status: 'private',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2011-07-15',
    genres: ['Comedy', 'Drama'],
    tags: ['friendship', 'road trip', 'spain'],
    storyLine:
      'Three old schoolfriends drive across Spain before one of them marries. Each has to face something he has been avoiding.',
    director: 'Zoya Akhtar',
    writers: ['Zoya Akhtar', 'Reema Kagti'],
    cast: [
      ['Hrithik Roshan', 'Arjun Saluja', true],
      ['Abhay Deol', 'Kabir Dewan', true],
      ['Farhan Akhtar', 'Imran Qureshi', true],
      ['Katrina Kaif', 'Laila', false],
      ['Kalki Koechlin', 'Natasha Arora', false],
    ],
  },
  {
    title: 'Malgudi Days',
    tmdb: 'tv/15211',
    poster: 'malgudi-days.jpg',
    type: 'TV Series',
    language: 'Hindi',
    releaseDate: '1986-09-24',
    genres: ['Drama', 'Comedy'],
    tags: ['small town', 'childhood'],
    storyLine:
      'Everyday stories from the small town of Malgudi, adapted from the work of R. K. Narayan. Many follow a schoolboy named Swami.',
    director: 'Shankar Nag',
    writers: [],
    cast: [
      ['Master Manjunath', 'Swami', true],
      ['Girish Karnad', 'W. T. Srinivasan', false],
      ['Vaishali Kasaravalli', "Swami's mother", false],
    ],
    reviews: {
      asha: [9, 'Gentle stories that I still go back to.'],
    },
  },
  {
    title: 'Khichdi',
    tmdb: 'tv/91511',
    poster: 'khichdi.jpg',
    type: 'TV Series',
    language: 'Hindi',
    releaseDate: '2002-09-10',
    genres: ['Comedy', 'Family'],
    tags: ['sitcom', 'family'],
    storyLine:
      'The Parekhs share one ageing family house and very little common sense. The head of the family would like some peace, and never gets it.',
    director: 'Aatish Kapadia',
    writers: ['Aatish Kapadia'],
    cast: [
      ['Supriya Pathak', 'Hansa Parekh', true],
      ['Rajeev Mehta', 'Praful Parekh', true],
      ['Anang Desai', 'Tulsidas Parekh', true],
      ['Vandana Pathak', 'Jayshree Parekh', false],
      ['Jamnadas Majethia', 'Himanshu Seth', false],
    ],
    reviews: {
      kabir: [8, 'The word games get me every time.'],
      meher: [8, ''],
    },
  },
  {
    title: 'Sarabhai vs Sarabhai',
    tmdb: 'tv/4165',
    poster: 'sarabhai-vs-sarabhai.jpg',
    type: 'TV Series',
    language: 'Hindi',
    releaseDate: '2004-11-01',
    genres: ['Comedy', 'Family'],
    tags: ['sitcom', 'family', 'mumbai'],
    storyLine:
      'A well-to-do family in South Mumbai lives across the hall from its married son. Manners, thrift and poetry collide every day.',
    director: 'Deven Bhojani',
    writers: ['Aatish Kapadia'],
    cast: [
      ['Satish Shah', 'Indravadan Sarabhai', true],
      ['Ratna Pathak Shah', 'Maya Sarabhai', true],
      ['Sumeet Raghavan', 'Sahil Sarabhai', false],
      ['Rupali Ganguly', 'Monisha Sarabhai', true],
      ['Rajesh Kumar', 'Rosesh Sarabhai', false],
    ],
    reviews: {
      asha: [9, 'Sharp writing and a wonderful family to visit.'],
      meher: [9, 'The dinner table scenes are the best part.'],
    },
  },
  {
    title: 'Kota Factory',
    tmdb: 'tv/89113',
    poster: 'kota-factory.jpg',
    type: 'Web Series',
    language: 'Hindi',
    releaseDate: '2019-04-16',
    genres: ['Comedy', 'Drama'],
    tags: ['students', 'friendship'],
    storyLine:
      'Sixteen-year-old Vaibhav moves to Kota to prepare for the IIT entrance exam. He finds long days, good friends and a teacher who listens.',
    director: 'Raghav Subbu',
    writers: ['Saurabh Khanna', 'Abhishek Yadav'],
    cast: [
      ['Mayur More', 'Vaibhav Pandey', true],
      ['Jitendra Kumar', 'Jeetu Bhaiya', true],
      ['Ranjan Raj', 'Balmukund Meena', false],
      ['Alam Khan', 'Uday Gupta', false],
      ['Ahsaas Channa', 'Shivangi Ranawat', false],
    ],
    reviews: {
      kabir: [8, 'Black and white suits the story well.'],
      asha: [8, ''],
    },
  },
  {
    title: 'Gullak',
    tmdb: 'tv/90966',
    poster: 'gullak.jpg',
    type: 'Web Series',
    language: 'Hindi',
    releaseDate: '2019-06-27',
    genres: ['Comedy', 'Drama', 'Family'],
    tags: ['family', 'small town'],
    storyLine:
      'Small stories from the home of the Mishra family, told by the clay piggy bank that has been listening all along.',
    director: 'Amrit Raj Gupta',
    writers: ['Nikhil Vijay'],
    cast: [
      ['Jameel Khan', 'Santosh Mishra', true],
      ['Geetanjali Kulkarni', 'Shanti Mishra', true],
      ['Vaibhav Raj Gupta', 'Anand Mishra', false],
      ['Harsh Mayar', 'Aman Mishra', false],
    ],
    reviews: {
      meher: [9, 'It sounds exactly like a family at home.'],
      asha: [8, 'Short, warm episodes.'],
    },
  },
  {
    title: 'Panchayat',
    tmdb: 'tv/101352',
    poster: 'panchayat.jpg',
    type: 'Web Series',
    language: 'Hindi',
    releaseDate: '2020-04-03',
    genres: ['Comedy', 'Drama'],
    tags: ['village', 'small town', 'friendship'],
    storyLine:
      'With few job offers, an engineering graduate becomes the secretary of a village council in Phulera. He slowly finds his place there.',
    director: 'Deepak Kumar Mishra',
    writers: ['Chandan Kumar'],
    cast: [
      ['Jitendra Kumar', 'Abhishek Tripathi', true],
      ['Raghubir Yadav', 'Brij Bhushan Dubey', true],
      ['Neena Gupta', 'Manju Devi', true],
      ['Chandan Roy', 'Vikas Shukla', false],
      ['Faisal Malik', 'Prahlad Pandey', false],
    ],
    reviews: {
      kabir: [9, 'Calm, funny and full of small details.'],
      meher: [8, 'I did not want to leave the village.'],
      asha: [9, ''],
    },
  },
  {
    title: 'Bareilly Ki Barfi',
    tmdb: 'movie/467106',
    poster: 'bareilly-ki-barfi.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2017-08-18',
    genres: ['Comedy', 'Drama', 'Romance'],
    tags: ['small town', 'books', 'romance'],
    storyLine:
      'In Bareilly, Bitti finds a novel whose heroine is just like her and sets out to meet its author. The man who really wrote it is not ready to say so.',
    director: 'Ashwiny Iyer Tiwari',
    writers: ['Nitesh Tiwari', 'Shreyas Jain'],
    cast: [
      ['Kriti Sanon', 'Bitti Mishra', true],
      ['Ayushmann Khurrana', 'Chirag Dubey', true],
      ['Rajkummar Rao', 'Pritam Vidrohi', true],
      ['Pankaj Tripathi', 'Narottam Mishra', false],
      ['Seema Pahwa', 'Susheela Mishra', false],
    ],
    reviews: {
      asha: [8, 'Sweet, funny and very rewatchable.'],
      meher: [8, 'The family scenes feel so familiar.'],
      kabir: [7, ''],
    },
  },
  {
    title: 'Shiddat',
    tmdb: 'movie/824744',
    poster: 'shiddat.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2021-10-01',
    genres: ['Drama', 'Romance'],
    tags: ['romance', 'journey', 'sea'],
    storyLine:
      'Jaggi falls for Kartika and refuses to let a border or a sea end the story. His journey also tests a couple he once looked up to.',
    director: 'Kunal Deshmukh',
    writers: ['Dheeraj Rattan', 'Pooja Ladha Surti', 'Shridhar Raghavan'],
    cast: [
      ['Sunny Kaushal', 'Jaggi', true],
      ['Radhika Madan', 'Kartika Singh', true],
      ['Mohit Raina', 'Gautam Sehgal', false],
      ['Diana Penty', 'Ira Sharma Sehgal', false],
    ],
    reviews: {
      kabir: [8, 'The songs carry the long journey well.'],
      asha: [8, 'Big feelings from start to finish.'],
      meher: [8, ''],
    },
  },
  {
    title: 'Saiyaara',
    tmdb: 'movie/1241634',
    poster: 'saiyaara.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2025-07-18',
    genres: ['Musical', 'Romance', 'Drama'],
    tags: ['music', 'romance'],
    storyLine:
      'Krish has the voice and Vaani has the words. Writing songs together brings them close, and then life asks much more of them.',
    director: 'Mohit Suri',
    writers: ['Sankalp Sadanah', 'Rohan Shankar'],
    cast: [
      ['Ahaan Panday', 'Krish Kapoor', true],
      ['Aneet Padda', 'Vaani Batra', true],
      ['Varun Badola', 'Ashok Kapoor', false],
    ],
    reviews: {
      meher: [9, 'I had the title song on repeat for a week.'],
      asha: [8, 'The music and the story fit together nicely.'],
      kabir: [8, ''],
    },
  },
  {
    title: 'Yeh Jawaani Hai Deewani',
    tmdb: 'movie/185008',
    poster: 'yeh-jawaani-hai-deewani.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2013-05-31',
    genres: ['Comedy', 'Romance'],
    tags: ['friendship', 'romance', 'mountains', 'journey'],
    storyLine:
      'A mountain trek turns four young people into close friends. Years later a wedding brings them together again, with different dreams.',
    director: 'Ayan Mukerji',
    writers: ['Ayan Mukerji', 'Hussain Dalal'],
    cast: [
      ['Ranbir Kapoor', 'Kabir "Bunny" Thapar', true],
      ['Deepika Padukone', 'Naina Talwar', true],
      ['Aditya Roy Kapur', 'Avinash "Avi" Arora', false],
      ['Kalki Koechlin', 'Aditi Mehra', false],
    ],
    reviews: {
      asha: [9, 'Makes me want to call my friends and pack a bag.'],
      kabir: [8, 'The trek is my favourite part.'],
      meher: [9, 'I watch it before every holiday.'],
    },
  },
  {
    title: 'Tamasha',
    tmdb: 'movie/339274',
    poster: 'tamasha.jpg',
    type: 'Film',
    language: 'Hindi',
    releaseDate: '2015-11-27',
    genres: ['Drama', 'Romance'],
    tags: ['romance', 'stories', 'journey'],
    storyLine:
      'Two strangers meet in Corsica and agree to share only made-up stories. Back home, Tara looks for the man she met behind the one Ved has become.',
    director: 'Imtiaz Ali',
    writers: ['Imtiaz Ali'],
    cast: [
      ['Ranbir Kapoor', 'Ved Vardhan Sahni', true],
      ['Deepika Padukone', 'Tara Maheshwari', true],
      ['Piyush Mishra', 'The storyteller', false],
      ['Javed Sheikh', 'Brij Mohan Sahni', false],
    ],
    reviews: {
      asha: [9, 'A film about telling your own story. It stayed with me.'],
      kabir: [8, 'The Corsica scenes and the songs are lovely.'],
      meher: [9, 'Even better the second time.'],
      member: [8, 'I liked how it plays with stories inside the story.'],
    },
  },
];

const joinWords = words =>
  words.length > 1
    ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`
    : words[0];

const describe = name => {
  const jobs = {
    actor: movies.some(({ cast }) => cast.some(([actor]) => actor === name)),
    director: movies.some(({ director }) => director === name),
    writer: movies.some(({ writers }) => writers.includes(name)),
  };
  const text = joinWords(Object.keys(jobs).filter(job => jobs[job]));
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
};

const findGender = name => {
  if (unconfirmed.includes(name)) return 'unspecified';
  return women.includes(name) ? 'female' : 'male';
};

const names = new Set(
  movies.flatMap(({ director, writers, cast }) => [
    director,
    ...writers,
    ...cast.map(([name]) => name),
  ])
);

/** Everyone credited above, described only by the work they are listed for. */
export const people = [...names].map(name => ({
  name,
  gender: findGender(name),
  about: describe(name),
}));

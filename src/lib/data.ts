// Movie and genre data for Netflix clone streaming application

export interface Movie {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  videoUrl: string;
  genre: string;
  year: number;
  rating: number;
  duration?: string;
  cast?: string[];
  director?: string;
  maturityRating?: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
}

export interface Genre {
  id: string;
  name: string;
  description?: string;
}

// Genre definitions
export const genres: Genre[] = [
  { id: 'action', name: 'Action', description: 'High-octane thrills and adventure' },
  { id: 'comedy', name: 'Comedy', description: 'Laugh-out-loud entertainment' },
  { id: 'drama', name: 'Drama', description: 'Compelling stories and characters' },
  { id: 'horror', name: 'Horror', description: 'Spine-chilling scares' },
  { id: 'romance', name: 'Romance', description: 'Love stories and relationships' },
  { id: 'sci-fi', name: 'Sci-Fi', description: 'Science fiction and futuristic tales' },
  { id: 'thriller', name: 'Thriller', description: 'Edge-of-your-seat suspense' },
  { id: 'documentary', name: 'Documentary', description: 'Real stories and facts' },
  { id: 'animation', name: 'Animation', description: 'Animated adventures for all ages' },
  { id: 'crime', name: 'Crime', description: 'Criminal underworld stories' },
  { id: 'fantasy', name: 'Fantasy', description: 'Magical worlds and creatures' },
  { id: 'mystery', name: 'Mystery', description: 'Puzzles and investigations' }
];

// Complete movie collection
export const allMovies: Movie[] = [
  // Featured Movies
  {
    id: 1,
    title: "Stranger Things",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.",
    imageUrl: "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    genre: "sci-fi",
    year: 2016,
    rating: 8.7,
    duration: "51m",
    cast: ["Millie Bobby Brown", "Finn Wolfhard", "David Harbour"],
    director: "The Duffer Brothers",
    maturityRating: "TV-14",
    isFeatured: true,
    isTrending: true
  },
  {
    id: 2,
    title: "The Crown",
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    genre: "drama",
    year: 2016,
    rating: 8.6,
    duration: "58m",
    cast: ["Claire Foy", "Olivia Colman", "Imelda Staunton"],
    director: "Peter Morgan",
    maturityRating: "TV-MA",
    isFeatured: true
  },
  {
    id: 3,
    title: "Ozark",
    description: "A financial advisor drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    genre: "crime",
    year: 2017,
    rating: 8.4,
    duration: "60m",
    cast: ["Jason Bateman", "Laura Linney", "Sofia Hublitz"],
    director: "Bill Dubuque",
    maturityRating: "TV-MA",
    isFeatured: true,
    isTrending: true
  },

  // Trending Movies
  {
    id: 4,
    title: "Wednesday",
    description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends at Nevermore Academy.",
    imageUrl: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    genre: "mystery",
    year: 2022,
    rating: 8.1,
    duration: "45m",
    cast: ["Jenna Ortega", "Emma Myers", "Hunter Doohan"],
    director: "James Lovato",
    maturityRating: "TV-14",
    isTrending: true,
    isNew: true
  },
  {
    id: 5,
    title: "Money Heist",
    description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
    imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    genre: "thriller",
    year: 2017,
    rating: 8.2,
    duration: "70m",
    cast: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño"],
    director: "Álex Pina",
    maturityRating: "TV-MA",
    isTrending: true
  },
  {
    id: 6,
    title: "Squid Game",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games for a tempting prize, but the stakes are deadly.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    genre: "thriller",
    year: 2021,
    rating: 8.0,
    duration: "60m",
    cast: ["Lee Jung-jae", "Park Hae-soo", "Wi Ha-jun"],
    director: "Hwang Dong-hyuk",
    maturityRating: "TV-MA",
    isTrending: true
  },

  // Popular Movies
  {
    id: 7,
    title: "Breaking Bad",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.",
    imageUrl: "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    genre: "crime",
    year: 2008,
    rating: 9.5,
    duration: "47m",
    cast: ["Bryan Cranston", "Aaron Paul", "Anna Gunn"],
    director: "Vince Gilligan",
    maturityRating: "TV-MA"
  },
  {
    id: 8,
    title: "The Office",
    description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.",
    imageUrl: "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    genre: "comedy",
    year: 2005,
    rating: 8.9,
    duration: "22m",
    cast: ["Steve Carell", "John Krasinski", "Jenna Fischer"],
    director: "Greg Daniels",
    maturityRating: "TV-14"
  },
  {
    id: 9,
    title: "Friends",
    description: "Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    genre: "comedy",
    year: 1994,
    rating: 8.9,
    duration: "22m",
    cast: ["Jennifer Aniston", "Courteney Cox", "Lisa Kudrow"],
    director: "David Crane",
    maturityRating: "TV-14"
  },

  // New Releases
  {
    id: 10,
    title: "Glass Onion",
    description: "Tech billionaire Miles Bron invites his friends for a getaway on his private Greek island. When someone turns up dead, Detective Benoit Blanc is put on the case.",
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    genre: "mystery",
    year: 2022,
    rating: 7.2,
    duration: "139m",
    cast: ["Daniel Craig", "Edward Norton", "Janelle Monáe"],
    director: "Rian Johnson",
    maturityRating: "PG-13",
    isNew: true
  },
  {
    id: 11,
    title: "The Witcher",
    description: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world where people often prove more wicked than beasts.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    genre: "fantasy",
    year: 2019,
    rating: 8.2,
    duration: "60m",
    cast: ["Henry Cavill", "Anya Chalotra", "Freya Allan"],
    director: "Lauren Schmidt Hissrich",
    maturityRating: "TV-MA",
    isNew: true
  },
  {
    id: 12,
    title: "Enola Holmes",
    description: "When Enola Holmes-Sherlock's teen sister-discovers her mother missing, she sets off to find her, becoming a super-sleuth in her own right.",
    imageUrl: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
    genre: "mystery",
    year: 2020,
    rating: 6.6,
    duration: "123m",
    cast: ["Millie Bobby Brown", "Henry Cavill", "Sam Claflin"],
    director: "Harry Bradbeer",
    maturityRating: "PG-13",
    isNew: true
  },

  // Additional Content
  {
    id: 13,
    title: "Dark",
    description: "A family saga with a supernatural twist, set in a German town, where the disappearance of two young children exposes the relationships among four families.",
    imageUrl: "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    genre: "sci-fi",
    year: 2017,
    rating: 8.8,
    duration: "60m",
    cast: ["Louis Hofmann", "Oliver Masucci", "Jördis Triebel"],
    director: "Baran bo Odar",
    maturityRating: "TV-MA"
  },
  {
    id: 14,
    title: "Bridgerton",
    description: "Wealth, lust, and betrayal set in the backdrop of Regency era England, seen through the eyes of the powerful Bridgerton family.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    genre: "romance",
    year: 2020,
    rating: 7.3,
    duration: "60m",
    cast: ["Nicola Coughlan", "Jonathan Bailey", "Adjoa Andoh"],
    director: "Chris Van Dusen",
    maturityRating: "TV-MA"
  },
  {
    id: 15,
    title: "The Umbrella Academy",
    description: "A dysfunctional family of superheroes comes together to solve the mystery of their father's death, the threat of the apocalypse and more.",
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    genre: "action",
    year: 2019,
    rating: 7.9,
    duration: "60m",
    cast: ["Elliot Page", "Tom Hopper", "David Castañeda"],
    director: "Steve Blackman",
    maturityRating: "TV-14"
  },
  {
    id: 16,
    title: "Narcos",
    description: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar, as well as the many other drug kingpins who plagued the country.",
    imageUrl: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    genre: "crime",
    year: 2015,
    rating: 8.8,
    duration: "49m",
    cast: ["Wagner Moura", "Boyd Holbrook", "Pedro Pascal"],
    director: "Chris Brancato",
    maturityRating: "TV-MA"
  },
  {
    id: 17,
    title: "Black Mirror",
    description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.",
    imageUrl: "https://images.unsplash.com/photo-1489599735734-79b4169c4388?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    genre: "sci-fi",
    year: 2011,
    rating: 8.8,
    duration: "60m",
    cast: ["Various", "Anthology Cast"],
    director: "Charlie Brooker",
    maturityRating: "TV-MA"
  },
  {
    id: 18,
    title: "The Queen's Gambit",
    description: "Orphaned at the tender age of nine, prodigious introvert Beth Harmon discovers and masters the game of chess in 1960s USA.",
    imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    genre: "drama",
    year: 2020,
    rating: 8.5,
    duration: "60m",
    cast: ["Anya Taylor-Joy", "Chloe Pirrie", "Bill Camp"],
    director: "Scott Frank",
    maturityRating: "TV-MA"
  },
  {
    id: 19,
    title: "Lupin",
    description: "Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father for an injustice inflicted by a wealthy family.",
    imageUrl: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    genre: "thriller",
    year: 2021,
    rating: 7.5,
    duration: "45m",
    cast: ["Omar Sy", "Ludivine Sagnier", "Clotilde Hesme"],
    director: "George Kay",
    maturityRating: "TV-14"
  },
  {
    id: 20,
    title: "Emily in Paris",
    description: "A young American woman from the Midwest is hired by a marketing firm in Paris to provide them with an American perspective on things.",
    imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
    genre: "romance",
    year: 2020,
    rating: 6.8,
    duration: "30m",
    cast: ["Lily Collins", "Philippine Leroy-Beaulieu", "Ashley Park"],
    director: "Darren Star",
    maturityRating: "TV-MA"
  }
];

// Category-specific exports
export const featuredMovies = allMovies.filter(movie => movie.isFeatured);
export const trendingMovies = allMovies.filter(movie => movie.isTrending);
export const popularMovies = allMovies.filter(movie => movie.rating >= 8.5);
export const newReleases = allMovies.filter(movie => movie.isNew);

// Alias exports for consistency with other data files
export const seedMovies = allMovies;
export const seedGenres = genres;

// Helper functions for data access
export const getMovieById = (id: number): Movie | undefined => {
  return allMovies.find(movie => movie.id === id);
};

export const getMoviesByGenre = (genre: string): Movie[] => {
  return allMovies.filter(movie => movie.genre === genre);
};

export const searchMovies = (query: string): Movie[] => {
  const lowercaseQuery = query.toLowerCase();
  return allMovies.filter(movie => 
    movie.title.toLowerCase().includes(lowercaseQuery) ||
    movie.description.toLowerCase().includes(lowercaseQuery) ||
    movie.genre.toLowerCase().includes(lowercaseQuery) ||
    movie.cast?.some(actor => actor.toLowerCase().includes(lowercaseQuery))
  );
};

export const getRandomMovies = (count: number): Movie[] => {
  const shuffled = [...allMovies].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};
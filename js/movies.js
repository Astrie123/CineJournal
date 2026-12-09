const CINE_MOVIES = [
  {
    id: "hungergames",
    title: "The Hunger Games: Sunrise on the Reaping",
    year: 2026,
    director: "Francis Lawrence",
    genre: "Sci-Fi",
    mood: "Thrilling",
    poster: "images/hungergames.jpg",
    defaultRating: 5,
    synopsis: "Return to the world of Panem 24 years before the events of The Hunger Games, starting on the morning of the reaping of the 50th Hunger Games—the Second Quarter Quell."
  },
  {
    id: "parasite",
    title: "Parasite",
    year: 2019,
    director: "Bong Joon-ho",
    genre: "Thriller",
    mood: "Mind-Bending",
    poster: "images/parasite.jpg",
    defaultRating: 5,
    synopsis: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan."
  },
  {
    id: "12angrymen",
    title: "12 Angry Men",
    year: 1957,
    director: "Sidney Lumet",
    genre: "Drama",
    mood: "Intense",
    poster: "images/12angrymen.jpg",
    defaultRating: 5,
    synopsis: "A dissenting juror in a murder trial slowly manages to convince the others that the case is not as obviously clear as it seemed in court."
  },
  {
    id: "spiderverse",
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    director: "Joaquim Dos Santos",
    genre: "Animation",
    mood: "Fun",
    poster: "images/spiderverse.jpg",
    defaultRating: 5,
    synopsis: "Miles Morales catapults across the Multiverse, encountering a team of Spider-People charged with protecting its very existence."
  },
  {
    id: "godzilla",
    title: "Godzilla Minus One",
    year: 2023,
    director: "Takashi Yamazaki",
    genre: "Action",
    mood: "Thrilling",
    poster: "images/godzilla.jpg",
    defaultRating: 4,
    synopsis: "Post-war Japan is at its lowest point when a new crisis emerges in the form of a giant monster baptized in the power of the atomic bomb."
  },
  {
    id: "pastlives",
    title: "Past Lives",
    year: 2023,
    director: "Celine Song",
    genre: "Drama",
    mood: "Tearjerker",
    poster: "images/pastlives.jpg",
    defaultRating: 4,
    synopsis: "Nora and Hae Sung, two deeply connected childhood friends, are wrested apart after Nora's family emigrates from South Korea and reunite two decades later."
  }
];

function getMovieData(movie) {
  const saved = JSON.parse(localStorage.getItem(`cinejournal_movie_${movie.id}`));
  return {
    rating: saved ? saved.rating : movie.defaultRating,
    reviews: saved ? saved.reviews : []
  };
}

function getWatchlist() {
  return JSON.parse(localStorage.getItem("cinejournal_watchlist")) || [];
}

function toggleWatchlist(movieId) {
  let list = getWatchlist();
  if (list.includes(movieId)) {
    list = list.filter(id => id !== movieId);
  } else {
    list.push(movieId);
  }
  localStorage.setItem("cinejournal_watchlist", JSON.stringify(list));
  return list;
}

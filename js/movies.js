const CINE_MOVIES = [
  {
    id: "hungergames",
    title: "The Hunger Games: Sunrise on the Reaping",
    year: 2026,
    director: "Francis Lawrence",
    genre: "Sci-Fi",
    mood: "Thrilling",
    poster: "../hungergames.jpg",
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
    poster: "../Parasite.jpg",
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
    poster: "../12angrymen.jpg",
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
    poster: "../spiderverse.jpg",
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
    poster: "../godzilla.jpg",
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
    poster: "../PastLives.jpg",
    defaultRating: 4,
    synopsis: "Nora and Hae Sung, two deeply connected childhood friends, are wrested apart after Nora's family emigrates from South Korea and reunite two decades later."
  },
  {
    id: "dunepartthree",
    title: "Dune: Part Three",
    year: 2026,
    director: "Denis Villeneuve",
    genre: "Adventure",
    mood: "Epic",
    poster: "../dunepartthree.jpg",
    defaultRating: 4,
    synopsis: "Set nearly two decades after Paul Atreides takes control of the empire, he faces the consequences of his power as new enemies, betrayal, and rebellion threaten his rule. With the fate of the universe at stake, Paul must confront his past and the difficult choices that will shape humanity's future."
},
{
    id: "thekardashians",
    title: "The Kardashians",
    year: 2022,
    director: "Ben Winston",
    genre: "Reality TV",
    mood: "Dramatic",
    poster: "../thekardashians.jpg",
    defaultRating: 4,
    synopsis: "The series follows the lives of the Kardashian-Jenner family as they balance fame, family relationships, businesses, and personal challenges. It gives viewers a closer look at their everyday lives and experiences in the spotlight."
},
{
    id: "100daysofdeception",
    title: "100 Days of Deception",
    year: 2024,
    director: "Yoo In-shik and Kim Yoon-jin",
    genre: "Drama",
    mood: "Suspenseful",
    poster: "../100daysofdeception.jpg",
    defaultRating: 4,
    synopsis: "A story filled with lies, secrets, and unexpected twists, where relationships are tested by deception. As the truth slowly unfolds, the characters must face the consequences of their choices."
},
{
    id: "steps",
    title: "Steps",
    year: 2026,
    director: "Alyce Tzue and John Ripa",
    genre: "Animation",
    mood: "Magical",
    poster: "../steps.jpg",
    defaultRating: 4,
    synopsis: "A fresh twist on the classic Cinderella story, following her misunderstood stepsisters, Lilith and Margot. After a magical incident disrupts the kingdom, Lilith teams up with Cinderella on an unexpected adventure to save the kingdom, repair their relationship, and discover that everyone deserves their own happily-ever-after."
},
{
    id: "72hours",
    title: "72 Hours",
    year: 2026,
    director: "Tim Story",
    genre: "Comedy",
    mood: "Chaotic",
    poster: "../72hours.jpg",
    defaultRating: 4,
    synopsis: "A 40-year-old advertising executive named Joe accidentally joins a group of young men for a wild three-day bachelor party in Miami. Hoping to save his career and prove he can still fit in with the younger generation, he finds himself caught in a series of unexpected and hilarious adventures."
},
{
    id: "life",
    title: "Life",
    year: 2017,
    director: "Daniel Espinosa",
    genre: "Thriller",
    mood: "Suspenseful",
    poster: "../life.jpg",
    defaultRating: 4,
    synopsis: "A team of astronauts aboard the International Space Station discovers a living organism from Mars. As the organism rapidly evolves and becomes increasingly dangerous, the crew struggles to survive and prevent it from reaching Earth."
},
{
    id: "moanaliveaction",
    title: "Moana",
    year: 2026,
    director: "Thomas Kail",
    genre: "Fantasy",
    mood: "Magical",
    poster: "../moanaliveaction.jpg",
    defaultRating: 4,
    synopsis: "Moana answers the Ocean's call and sets sail beyond the reef of her island, Motunui, for the first time. Together with the demigod Maui, she embarks on a dangerous but exciting journey to restore prosperity to her people and discover her true identity."
},
{
    id: "deadpoolwolverine",
    title: "Deadpool & Wolverine",
    year: 2024,
    director: "Shawn Levy",
    genre: "Action",
    mood: "Exciting",
    poster: "../deadpoolwolverine.jpg",
    defaultRating: 4,
    synopsis: "Deadpool is pulled into a dangerous mission to protect his universe from destruction. He teams up with a reluctant Wolverine, and together they face unexpected challenges, enemies, and adventures that could change their world forever."
},
{
    id: "avengersdoomsday",
    title: "Avengers: Doomsday",
    year: 2026,
    director: "Anthony Russo, Joe Russo",
    genre: "Sci-Fi",
    mood: "Intense",
    poster: "../avengersdoomsday.jpg",
    defaultRating: 4,
    synopsis: "Heroes from three different universes are brought together as they face a powerful threat that could put existence itself in danger. As their worlds collide, they must unite and fight to protect the future of the multiverse."
},
{
    id: "dig",
    title: "Dig",
    year: 2022,
    director: "K. Asher Levin",
    genre: "Thriller",
    mood: "Suspenseful",
    poster: "../dig.jpg",
    defaultRating: 4,
    synopsis: "A widowed father and his daughter are taken hostage by a dangerous couple who want to uncover something hidden beneath a property. Forced to work together, they must overcome their differences and find a way to escape while uncovering the secrets buried underground."
},
{
    id: "eastofeden",
    title: "East of Eden",
    year: 1955,
    director: "Elia Kazan",
    genre: "Drama",
    mood: "Heartbreaking",
    poster: "../eastofeden.jpg",
    defaultRating: 4,
    synopsis: "The story follows Cal Trask, a troubled young man who struggles to earn his father's love and acceptance while competing with his favored brother. As family secrets and personal conflicts unfold, their relationships are tested by jealousy, love, and rejection."
},
{
    id: "godzillaxkongsupernova",
    title: "Godzilla x Kong: Supernova",
    year: 2027,
    director: "Grant Sputore",
    genre: "Action",
    mood: "Epic",
    poster: "../godzillaxkongsupernova.jpg",
    defaultRating: 4,
    synopsis: "Godzilla and Kong face a powerful cosmic threat after mysterious crystalline meteors crash onto Earth. As Kong becomes infected by a dangerous force, the two Titans must overcome unexpected challenges to prevent a global catastrophe and save humanity."
},
{
    id: "damsel",
    title: "Damsel",
    year: 2024,
    director: "Juan Carlos Fresnadillo",
    genre: "Fantasy",
    mood: "Empowering",
    poster: "../damsel.jpg",
    defaultRating: 4,
    synopsis: "A young woman named Elodie agrees to marry a prince, but soon discovers that the royal family has a dark secret. After being betrayed and offered as a sacrifice to a fire-breathing dragon, she must rely on her courage and intelligence to survive and escape."
},
{
    id: "avatarthewayofwater",
    title: "Avatar: The Way of Water",
    year: 2022,
    director: "James Cameron",
    genre: "Fantasy",
    mood: "Epic",
    poster: "../avatarthewayofwater.jpg",
    defaultRating: 4,
    synopsis: "Set more than a decade after the first film, Jake Sully and Neytiri must protect their family from new threats. Forced to leave their home, they seek refuge with the Metkayina clan, where they discover a new world beneath Pandora's oceans and face challenges that test their courage, unity, and love for one another."
},
{
    id: "avatarfireandash",
    title: "Avatar: Fire and Ash",
    year: 2025,
    director: "James Cameron",
    genre: "Fantasy",
    mood: "Suspenseful",
    poster: "../avatarfireandash.jpg",
    defaultRating: 4,
    synopsis: "Jake Sully and Neytiri return to Pandora with their family, still grieving a recent loss. Their journey takes an unexpected turn when they encounter the Ash People, a new Na'vi clan with a different way of life. As conflicts arise, the Sully family must face new challenges and fight to protect their loved ones."
},
{
    id: "projecthailmary",
    title: "Project Hail Mary",
    year: 2026,
    director: "Phil Lord and Christopher Miller",
    genre: "Sci-Fi",
    mood: "Emotional",
    poster: "../projecthailmary.jpg",
    defaultRating: 4,
    synopsis: "A science teacher named Ryland Grace wakes up alone aboard a spaceship with no memory of how he got there. As he slowly remembers his mission, he discovers that he must solve a mysterious threat causing the sun to lose its energy. With an unexpected friendship and his scientific knowledge, he must find a way to save Earth and humanity."
},
{
    id: "theodyssey",
    title: "The Odyssey",
    year: 2026,
    director: "Christopher Nolan",
    genre: "Action",
    mood: "Intense",
    poster: "../theodyssey.jpg",
    defaultRating: 4,
    synopsis: "After the Trojan War, Odysseus begins a dangerous journey across the seas to return home to Ithaca and reunite with his family. Along the way, he faces mythical creatures, powerful gods, and unexpected challenges that test his courage, strength, and determination."
},
{
    id: "thecolony",
    title: "The Colony",
    year: 2021,
    director: "Tim Fehlbaum",
    genre: "Thriller",
    mood: "Dark",
    poster: "../thecolony.jpg",
    defaultRating: 4,
    synopsis: "Set in a future where Earth has become nearly uninhabitable, a woman returns from space to investigate the planet's condition. She discovers surviving communities struggling to stay alive, forcing her to face difficult choices about humanity's future."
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

function getWatchedList() {
  return JSON.parse(localStorage.getItem("cinejournal_watched")) || [];
}

function toggleWatched(movieId) {
  let list = getWatchedList();
  if (list.includes(movieId)) {
    list = list.filter(id => id !== movieId);
  } else {
    list.push(movieId);
  }
  localStorage.setItem("cinejournal_watched", JSON.stringify(list));
  return list;
}

/* ---------- Top 4 Favorites ---------- */
function getFavorites() {
  return JSON.parse(localStorage.getItem("cinejournal_favorites")) || [];
}

function toggleFavorite(movieId) {
  let favs = getFavorites();
  if (favs.includes(movieId)) {
    favs = favs.filter(id => id !== movieId);
  } else {
    if (favs.length >= 4) {
      return { ok: false, message: "You can only showcase up to 4 favorites. Remove one first!" };
    }
    favs.push(movieId);
  }
  localStorage.setItem("cinejournal_favorites", JSON.stringify(favs));
  return { ok: true, favs };
}

/* ---------- Review Likes ---------- */
function toggleReviewLike(movieId, reviewIndex) {
  const key = `cinejournal_movie_${movieId}`;
  const movie = CINE_MOVIES.find(m => m.id === movieId);
  const saved = JSON.parse(localStorage.getItem(key)) || {
    rating: movie ? movie.defaultRating : 4,
    reviews: []
  };

  const review = saved.reviews[reviewIndex];
  if (!review) return;

  review.likes = (review.likes || 0) + (review.likedByMe ? -1 : 1);
  review.likedByMe = !review.likedByMe;

  localStorage.setItem(key, JSON.stringify(saved));
  return saved.reviews;
}

/* ---------- Delete Review ---------- */
function deleteReview(movieId, reviewIndex) {
  const key = `cinejournal_movie_${movieId}`;
  const movie = CINE_MOVIES.find(m => m.id === movieId);
  const saved = JSON.parse(localStorage.getItem(key)) || {
    rating: movie ? movie.defaultRating : 4,
    reviews: []
  };

  saved.reviews.splice(reviewIndex, 1);
  localStorage.setItem(key, JSON.stringify(saved));
  return saved.reviews;
}

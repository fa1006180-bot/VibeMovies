const API_KEY = "আপনার_TMDB_API_KEY";
const API_URL = "https://api.themoviedb.org/3";
const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

let movies = [];

async function loadMovies() {
    try {
        const response = await fetch(
            `${API_URL}/trending/movie/week?api_key=${API_KEY}`
        );

        const data = await response.json();

        movies = data.results;

        renderTMDBMovies(movies, "movieGrid");
        renderTMDBMovies(movies.slice(0, 6), "trendingMovies");

    } catch (error) {
        console.error("Movie loading error:", error);
    }
}

function renderTMDBMovies(list, containerId) {

    const container = document.getElementById(containerId);

    container.innerHTML = "";

    list.forEach(movie => {

        const poster = movie.poster_path
            ? IMAGE_URL + movie.poster_path
            : "https://via.placeholder.com/500x750";

        container.innerHTML += `
            <div class="movie-card">

                <img src="${poster}" alt="${movie.title}">

                <div class="movie-info">

                    <h3>${movie.title}</h3>

                    <p>${movie.release_date || "N/A"}</p>

                    <p class="rating">
                        ⭐ ${movie.vote_average.toFixed(1)}
                    </p>

                </div>

            </div>
        `;
    });
}


loadMovies();


let currentMovie = null;


/* Render Movies */

function renderMovies(list, containerId) {

  const container = document.getElementById(containerId);

  container.innerHTML = "";

  if (list.length === 0) {

    container.innerHTML =
      "<p style='color:#aaa'>No movies found.</p>";

    return;
  }

  list.forEach(movie => {

    container.innerHTML += `

      <div class="movie-card" onclick="openMovie(${movie.id})">

        <img src="${movie.poster}" alt="${movie.title}">

        <div class="movie-info">

          <h3>${movie.title}</h3>

          <p>${movie.genre} • ${movie.year}</p>

          <p class="rating">⭐ ${movie.rating}</p>

        </div>

      </div>

    `;

  });

}


/* Initial Load */

renderMovies(movies, "movieGrid");

renderMovies(
  movies.slice(0, 6),
  "trendingMovies"
);


/* Open Movie */

function openMovie(id) {

  const movie = movies.find(m => m.id === id);

  currentMovie = movie;

  document.getElementById("modalPoster").src = movie.poster;

  document.getElementById("modalTitle").textContent =
    movie.title;

  document.getElementById("modalMeta").textContent =
    `${movie.genre} • ${movie.year} • ⭐ ${movie.rating}`;

  document.getElementById("modalDescription").textContent =
    movie.description;

  document.getElementById("movieModal")
    .classList.remove("hidden");

}


/* Close */

function closeModal() {

  document.getElementById("movieModal")
    .classList.add("hidden");

}


/* Search */

async function searchMovies() {

    const query = document
        .getElementById("searchInput")
        .value
        .trim();

    if (!query) return;

    try {

        const response = await fetch(
            `${API_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        );

        const data = await response.json();

        document
            .getElementById("searchSection")
            .classList.remove("hidden");

        renderTMDBMovies(
            data.results,
            "searchResults"
        );

        document
            .getElementById("searchSection")
            .scrollIntoView();

    } catch (error) {

        console.error("Search error:", error);

    }
}


/* Search Enter Key */

document.getElementById("searchInput")
  .addEventListener("keydown", function(e) {

    if (e.key === "Enter") {
      searchMovies();
    }

  });


/* Genre Filter */

function filterGenre() {

  const genre =
    document.getElementById("genreSelect").value;

  if (genre === "all") {

    renderMovies(movies, "movieGrid");

  } else {

    const filtered =
      movies.filter(movie => movie.genre === genre);

    renderMovies(filtered, "movieGrid");

  }

}


/* Watchlist */

function getWatchlist() {

  return JSON.parse(
    localStorage.getItem("watchlist") || "[]"
  );

}


function addCurrentToWatchlist() {

  if (!currentMovie) return;

  let list = getWatchlist();

  if (!list.includes(currentMovie.id)) {

    list.push(currentMovie.id);

    localStorage.setItem(
      "watchlist",
      JSON.stringify(list)
    );

    alert("Added to Watchlist ❤️");

    renderWatchlist();

  } else {

    alert("Already in Watchlist");

  }

}


function renderWatchlist() {

  const ids = getWatchlist();

  const list = movies.filter(movie =>
    ids.includes(movie.id)
  );

  renderMovies(list, "watchlistGrid");

}


renderWatchlist();


/* Trailer Demo */

function playMovie() {

  if (!currentMovie) return;

  alert(
    `"${currentMovie.title}" trailer player will open here.`
  );

}


/* Scroll */

function scrollToMovies() {

  document.getElementById("movies")
    .scrollIntoView();

}
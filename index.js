// ===============================
// TMDB AUTH OPTIONS
// ===============================
const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMTA0Njg4YmE2YTE3MGVmMTVjNjJhODg3NDg5MWVhZSIsInN1YiI6IjY5OGVlMmJjZThlMTBhYzU0ODMwNWJkNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.7fYkdhlTNQG-CdMDmXUMfO2s-JVc7Wtu-Ozlt5fbXmI",
  },
};

// ===============================
// GLOBAL VARIABLES
// ===============================
const API_BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

let page = 1;
let totalPages = 1;
let isLoading = false;
let isSearching = false;

const movieContainer = document.getElementById("toprated-container");
const searchInput = document.getElementById("search-input");

// ===============================
// FETCH POPULAR MOVIES
// ===============================
async function fetchPopularMovies() {
  if (isLoading || page > totalPages) return;

  isLoading = true;

  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/popular?language=en-US&page=${page}`,
      options
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    totalPages = data.total_pages;

    renderMovies(data.results);
    page++;
  } catch (error) {
    console.error("Error fetching movies:", error);
  } finally {
    isLoading = false;
  }
}

// ===============================
// SEARCH MOVIES
// ===============================
async function searchMovies(query) {
  if (isLoading) return;

  isLoading = true;

  try {
    const response = await fetch(
      `${API_BASE_URL}/search/movie?language=en-US&query=${encodeURIComponent(query)}`,
      options
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    movieContainer.innerHTML = ""; // clear previous movies
    renderMovies(data.results);

  } catch (error) {
    console.error("Error searching movies:", error);
  } finally {
    isLoading = false;
  }
}

// ===============================
// RENDER MOVIES
// ===============================
function renderMovies(movies) {
  movies.forEach((movie) => {
    const movieCard = document.createElement("article");
    movieCard.classList.add("card");

    movieCard.innerHTML = `
      <div class="poster" data-id="${movie.id}"></div>
      <div class="card-body">
        <p class="title">${movie.title}</p>
        <div class="meta">
          <span>⭐ ${movie.vote_average.toFixed(1)}</span>
        </div>
      </div>
    `;

    const poster = movieCard.querySelector(".poster");

    if (movie.poster_path) {
      poster.style.backgroundImage = `url(${IMAGE_BASE_URL}${movie.poster_path})`;
    } else {
      poster.style.backgroundColor = "#333";
    }

    poster.style.backgroundSize = "cover";
    poster.style.backgroundPosition = "center";
    poster.style.backgroundRepeat = "no-repeat";
    poster.style.cursor = "pointer";

    poster.addEventListener("click", () => {
      fetchMovieDetails(movie.id);
    });

    movieContainer.appendChild(movieCard);
  });
}

// ===============================
// FETCH MOVIE DETAILS
// ===============================
async function fetchMovieDetails(movieId) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/movie/${movieId}?language=en-US&append_to_response=videos,credits,similar`,
      options
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Movie Details:", data);
  } catch (error) {
    console.error("Error fetching movie details:", error);
  }
}

// ===============================
// INFINITE SCROLL
// ===============================
function handleScroll() {
  if (isSearching) return; // 🔒 stop infinite scroll while searching

  const { scrollTop, scrollHeight, clientHeight } = document.documentElement;

  if (scrollTop + clientHeight >= scrollHeight - 100) {
    fetchPopularMovies();
  }
}

window.addEventListener("scroll", handleScroll);

// ===============================
// SEARCH INPUT LISTENER
// ===============================
searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim();

  if (query.length > 0) {
    isSearching = true;
    searchMovies(query);
  } else {
    // Back to trending movies
    isSearching = false;
    page = 1;
    totalPages = 1;
    movieContainer.innerHTML = "";
    fetchPopularMovies();
  }
});

// ===============================
// INITIAL LOAD
// ===============================
window.addEventListener("load", fetchPopularMovies);
# CineVerse – Movie Recommendations

## Project Overview
**CineVerse** is a web application that allows users to browse trending and top-rated movies from **TMDB (The Movie Database)**. The app dynamically fetches movie data and displays it in an interactive, visually appealing grid. Users can search for movies by title, view movie details, and enjoy an infinite scroll experience for trending movies.

---

## Features

### 1. Trending Movies
- Displays popular movies fetched from TMDB.
- Shows poster image, title, and rating for each movie.
- Supports infinite scrolling to load more movies automatically.
- Clicking on a poster logs detailed movie information to the console.

### 2. Search Functionality
- Users can search for movies using the search input.
- Infinite scrolling is **temporarily disabled** while searching.
- Results update dynamically as the user types.
- Clearing the search input restores the trending movies list and re-enables infinite scroll.

### 3. Movie Details
- Fetches detailed information from TMDB including:
  - Videos
  - Credits
  - Similar movies
- Currently logs data to the console for development purposes.

---

## Technical Specifications

### 1. HTML Structure
- `index.html` includes:
  - Header with brand and search input
  - Hero section with title, description, and popular genres
  - Trending section (`#trending`) dynamically filled by JS
  - Top-rated section (static/optional)
  - Footer

### 2. JavaScript Logic
- `index.js` handles:
  - API communication with TMDB using `fetch()` and Bearer token authentication
  - Rendering movie cards dynamically
  - Infinite scroll for trending movies
  - Search functionality that disables infinite scroll during queries
  - Clickable movie posters that fetch movie details

### 3. API Details
- **Base URL:** `https://api.themoviedb.org/3`
- **Image Base URL:** `https://image.tmdb.org/t/p/w500`
- **Endpoints used:**
  - `/movie/popular` – Fetch trending/popular movies
  - `/search/movie` – Search movies by title
  - `/movie/{movie_id}?append_to_response=videos,credits,similar` – Fetch detailed movie info
- **Authentication:** Bearer token passed in headers (`Authorization`)

### 4. Global Variables
| Variable | Purpose |
|----------|---------|
| `page` | Tracks the current page number for infinite scrolling |
| `totalPages` | Total available pages returned by TMDB |
| `isLoading` | Prevents multiple simultaneous API calls |
| `isSearching` | Indicates if a search is active (disables infinite scroll) |
| `movieContainer` | Container element to append movie cards |
| `searchInput` | Input element for searching movies |

### 5. Infinite Scroll Logic
- Triggered on `scroll` event.
- Calls `fetchPopularMovies()` when near the bottom of the page.
- Disabled when `isSearching` is `true`.

### 6. Search Logic
- Listens to input events on the search bar.
- Trims input and checks if non-empty:
  - `true` → search movies, set `isSearching = true`
  - `false` → reset trending movies, set `isSearching = false`
- Dynamically clears and updates the movie container.

---

## File Structure
# CineVerse – Movie Recommendations

## Project Overview
**CineVerse** is a web application that allows users to browse trending and top-rated movies from **TMDB (The Movie Database)**. The app dynamically fetches movie data and displays it in an interactive, visually appealing grid. Users can search for movies by title, view movie details, and enjoy an infinite scroll experience for trending movies.

---

## Features

### 1. Trending Movies
- Displays popular movies fetched from TMDB.
- Shows poster image, title, and rating for each movie.
- Supports infinite scrolling to load more movies automatically.
- Clicking on a poster logs detailed movie information to the console.

### 2. Search Functionality
- Users can search for movies using the search input.
- Infinite scrolling is **temporarily disabled** while searching.
- Results update dynamically as the user types.
- Clearing the search input restores the trending movies list and re-enables infinite scroll.

### 3. Movie Details
- Fetches detailed information from TMDB including:
  - Videos
  - Credits
  - Similar movies
- Currently logs data to the console for development purposes.

---

## Technical Specifications

### 1. HTML Structure
- `index.html` includes:
  - Header with brand and search input
  - Hero section with title, description, and popular genres
  - Trending section (`#trending`) dynamically filled by JS
  - Top-rated section (static/optional)
  - Footer

### 2. JavaScript Logic
- `index.js` handles:
  - API communication with TMDB using `fetch()` and Bearer token authentication
  - Rendering movie cards dynamically
  - Infinite scroll for trending movies
  - Search functionality that disables infinite scroll during queries
  - Clickable movie posters that fetch movie details

### 3. API Details
- **Base URL:** `https://api.themoviedb.org/3`
- **Image Base URL:** `https://image.tmdb.org/t/p/w500`
- **Endpoints used:**
  - `/movie/popular` – Fetch trending/popular movies
  - `/search/movie` – Search movies by title
  - `/movie/{movie_id}?append_to_response=videos,credits,similar` – Fetch detailed movie info
- **Authentication:** Bearer token passed in headers (`Authorization`)

### 4. Global Variables
| Variable | Purpose |
|----------|---------|
| `page` | Tracks the current page number for infinite scrolling |
| `totalPages` | Total available pages returned by TMDB |
| `isLoading` | Prevents multiple simultaneous API calls |
| `isSearching` | Indicates if a search is active (disables infinite scroll) |
| `movieContainer` | Container element to append movie cards |
| `searchInput` | Input element for searching movies |

### 5. Infinite Scroll Logic
- Triggered on `scroll` event.
- Calls `fetchPopularMovies()` when near the bottom of the page.
- Disabled when `isSearching` is `true`.

### 6. Search Logic
- Listens to input events on the search bar.
- Trims input and checks if non-empty:
  - `true` → search movies, set `isSearching = true`
  - `false` → reset trending movies, set `isSearching = false`
- Dynamically clears and updates the movie container.

---

## File Structure
# CineVerse – Movie Recommendations

## Project Overview
**CineVerse** is a web application that allows users to browse trending and top-rated movies from **TMDB (The Movie Database)**. The app dynamically fetches movie data and displays it in an interactive, visually appealing grid. Users can search for movies by title, view movie details, and enjoy an infinite scroll experience for trending movies.

---

## Features

### 1. Trending Movies
- Displays popular movies fetched from TMDB.
- Shows poster image, title, and rating for each movie.
- Supports infinite scrolling to load more movies automatically.
- Clicking on a poster logs detailed movie information to the console.

### 2. Search Functionality
- Users can search for movies using the search input.
- Infinite scrolling is **temporarily disabled** while searching.
- Results update dynamically as the user types.
- Clearing the search input restores the trending movies list and re-enables infinite scroll.

### 3. Movie Details
- Fetches detailed information from TMDB including:
  - Videos
  - Credits
  - Similar movies
- Currently logs data to the console for development purposes.

---

## Technical Specifications

### 1. HTML Structure
- `index.html` includes:
  - Header with brand and search input
  - Hero section with title, description, and popular genres
  - Trending section (`#trending`) dynamically filled by JS
  - Top-rated section (static/optional)
  - Footer

### 2. JavaScript Logic
- `index.js` handles:
  - API communication with TMDB using `fetch()` and Bearer token authentication
  - Rendering movie cards dynamically
  - Infinite scroll for trending movies
  - Search functionality that disables infinite scroll during queries
  - Clickable movie posters that fetch movie details

### 3. API Details
- **Base URL:** `https://api.themoviedb.org/3`
- **Image Base URL:** `https://image.tmdb.org/t/p/w500`
- **Endpoints used:**
  - `/movie/popular` – Fetch trending/popular movies
  - `/search/movie` – Search movies by title
  - `/movie/{movie_id}?append_to_response=videos,credits,similar` – Fetch detailed movie info
- **Authentication:** Bearer token passed in headers (`Authorization`)

### 4. Global Variables
| Variable | Purpose |
|----------|---------|
| `page` | Tracks the current page number for infinite scrolling |
| `totalPages` | Total available pages returned by TMDB |
| `isLoading` | Prevents multiple simultaneous API calls |
| `isSearching` | Indicates if a search is active (disables infinite scroll) |
| `movieContainer` | Container element to append movie cards |
| `searchInput` | Input element for searching movies |

### 5. Infinite Scroll Logic
- Triggered on `scroll` event.
- Calls `fetchPopularMovies()` when near the bottom of the page.
- Disabled when `isSearching` is `true`.

### 6. Search Logic
- Listens to input events on the search bar.
- Trims input and checks if non-empty:
  - `true` → search movies, set `isSearching = true`
  - `false` → reset trending movies, set `isSearching = false`
- Dynamically clears and updates the movie container.

---

## File Structure
/CineVerse
│
├─ index.html # Main HTML file
├─ index.js # JavaScript logic for fetching and rendering movies
├─ styles.css # CSS styling for layout and design
├─ README.md # Project documentation
└─ SPECIFICATION.md # Detailed technical specification of the app
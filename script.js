const movieContainer = document.getElementById("movie-sections");
const API_KEY = "4a55dcc5";

const categories = [
  { title: "Trending Now", search: "Avengers" },
  { title: "Top Rated Action", search: "John Wick" },
  { title: "Science Fiction Worlds", search: "Interstellar" },
  { title: "Superhero Universe", search: "Spider-Man" },
  { title: "Fantasy & Magic", search: "Harry Potter" },
  { title: "Popular Classics", search: "The Godfather" },
  { title: "Heartfelt Romance", search: "Notebook" },
  { title: "Adventure Thrills", search: "Indiana Jones" },
  { title: "Comedy Specials", search: "The Office" },
  { title: "Chilling Horror", search: "Conjuring" },
  { title: "Epic Dramas", search: "Gladiator" },
  { title: "Animated Hits", search: "Toy Story" },
  { title: "Crime & Mystery", search: "Sherlock Holmes" },
  { title: "War Legends", search: "Saving Private Ryan" },
  { title: "Family Favorites", search: "Frozen" },
  { title: "Space Adventures", search: "Star Trek" },
  { title: "Musical Moments", search: "La La Land" },
  { title: "Mind-Bending Thrillers", search: "Inception" },
  { title: "Biographical Films", search: "Steve Jobs" },
  { title: "Classic Bollywood", search: "Sholay" },
  { title: "Pakistani Cinema", search: "Maula Jatt" },
  { title: "Documentary Picks", search: "Planet Earth" },
  { title: "Sports Stories", search: "Rocky" },
];

async function fetchAllMovies(searchTerm, pages = 2) {
  let allMovies = [];
  for (let page = 1; page <= pages; page++) {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${searchTerm}&page=${page}`
    );
    const data = await res.json();
    if (data.Response === "True") {
      allMovies = allMovies.concat(data.Search);
    } else break;
  }
  return allMovies.filter((m) => m.Poster && m.Poster !== "N/A");
}

async function loadMovies() {
  movieContainer.innerHTML = "";
  for (const cat of categories) {
    const movies = await fetchAllMovies(cat.search);
    if (movies.length > 0) createSection(cat.title, movies);
  }
}

function createSection(title, movies) {
  const sectionDiv = document.createElement("div");
  sectionDiv.classList.add("row");

  const heading = document.createElement("h2");
  heading.textContent = title;

  const leftBtn = document.createElement("button");
  leftBtn.classList.add("scroll-btn", "left");
  leftBtn.innerHTML = "&#10094;";

  const rightBtn = document.createElement("button");
  rightBtn.classList.add("scroll-btn", "right");
  rightBtn.innerHTML = "&#10095;";

  const row = document.createElement("div");
  row.classList.add("movie-row");

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${movie.Poster}" alt="${movie.Title}">
      <div class="card-title">${movie.Title}</div>
    `;
    card.addEventListener("click", () => {
      window.location.href = `movie.html?id=${movie.imdbID}`;
    });
    row.appendChild(card);
  });

  sectionDiv.appendChild(heading);
  sectionDiv.appendChild(leftBtn);
  sectionDiv.appendChild(row);
  sectionDiv.appendChild(rightBtn);
  movieContainer.appendChild(sectionDiv);

  leftBtn.addEventListener("click", () =>
    row.scrollBy({ left: -500, behavior: "smooth" })
  );
  rightBtn.addEventListener("click", () =>
    row.scrollBy({ left: 500, behavior: "smooth" })
  );
}

document.getElementById("searchBtn").addEventListener("click", async () => {
  const query = document.getElementById("searchInput").value.trim();
  const heroSection = document.querySelector(".hero-section");

  movieContainer.innerHTML = "";

  if (query) {
    if (heroSection) heroSection.style.display = "none";

    const movies = await fetchAllMovies(query, 5);
    if (movies.length > 0) {
      const sectionDiv = document.createElement("div");
      sectionDiv.classList.add("search-grid");

      const heading = document.createElement("h2");
      heading.textContent = `Search Results for "${query}"`;
      sectionDiv.appendChild(heading);

      const grid = document.createElement("div");
      grid.classList.add("movie-grid");

      movies.forEach((movie) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <img src="${movie.Poster}" alt="${movie.Title}">
          <div class="card-title">${movie.Title}</div>
        `;
        card.addEventListener("click", () => {
          window.location.href = `movie.html?id=${movie.imdbID}`;
        });
        grid.appendChild(card);
      });

      sectionDiv.appendChild(grid);
      movieContainer.appendChild(sectionDiv);
    } else {
      movieContainer.innerHTML = `<h2 style="color:gray;">No results found for "${query}"</h2>`;
    }
  } else {
    if (heroSection) heroSection.style.display = "block";
    loadMovies();
  }
});

loadMovies();

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  header.style.background =
    window.scrollY > 50 ? "rgba(0,0,0,0.95)" : "rgba(0,0,0,0.85)";
});

function scrollToMovies() {
  const content = document.querySelector(".content");
  if (content) {
    window.scrollTo({
      top: content.offsetTop,
      behavior: "smooth",
    });
  }
}

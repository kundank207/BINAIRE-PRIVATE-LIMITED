let moviesContainer = document.getElementById("movies");
let searchInput = document.getElementById("search");
let topShowDiv = document.getElementById("topShow");

let allMovies = [];
let displayMovies = [];
let visibleCount = 20;


function login() {
    document.getElementById("auth").style.display = "none";
    document.getElementById("app").style.display = "block";
}

async function getMovies() {
    let res = await fetch("https://api.tvmaze.com/shows");
    let data = await res.json();

    allMovies = data;
    displayMovies = data;

    showTopShow(data[0]);
    showMovies();
}

function showTopShow(movie) {
    topShowDiv.innerHTML = `
        <h3>${movie.name}</h3>
        <img src="${movie.image ? movie.image.medium : ''}">
    `;
}


function showMovies() {
    moviesContainer.innerHTML = "";

    let movies = displayMovies.slice(0, visibleCount);

    if (movies.length === 0) {
        moviesContainer.innerHTML = "<p>No movies found</p>";
        return;
    }

    movies.forEach(movie => {
        let div = document.createElement("div");
        div.classList.add("movie");

        div.innerHTML = `
            <img src="${movie.image ? movie.image.medium : ''}">
            <p>${movie.name}</p>
        `;

        moviesContainer.appendChild(div);
    });
}


function filterCategory(type) {
    visibleCount = 20;

    if (type === "all") {
        displayMovies = allMovies;

    } else if (type === "show") {
        displayMovies = allMovies.filter(m => 
            m.type && m.type.toLowerCase() === "show"
        );

    } else if (type === "movie") {
        // API limitation fallback
        displayMovies = allMovies.slice(0, 50);
    }

    showMovies();
}


let timeout;

searchInput.addEventListener("input", function () {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
        let value = searchInput.value.toLowerCase();

        displayMovies = allMovies.filter(m =>
            m.name.toLowerCase().includes(value) ||
            String(m.id).includes(value) ||
            (m.premiered && m.premiered.toLowerCase().includes(value))
        );

        visibleCount = 20;
        showMovies();
    }, 500);
});


window.addEventListener("scroll", () => {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        visibleCount += 20;
        showMovies();
    }
});

getMovies();
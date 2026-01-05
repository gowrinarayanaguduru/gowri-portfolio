// Function to Play a Movie
function playMovie(movieName) {
    localStorage.setItem("currentMovie", movieName);
    window.location.href = "play.html";
}

// Load Movie on Player Page
document.addEventListener("DOMContentLoaded", function () {
    let movieTitle = localStorage.getItem("currentMovie");
    if (document.getElementById("movieTitle") && movieTitle) {
        document.getElementById("movieTitle").textContent = movieTitle;
        document.getElementById("moviePlayer").src = `movies/${movieTitle}.mp4`;
    }
});

// User Login System (Simulated)
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", async function (event) {
            event.preventDefault();

            const username = document.getElementById("username").value;
            const password = document.getElementById("password").value;
            const errorMessage = document.getElementById("errorMessage");

            try {
                const response = await fetch("http://localhost:3000/login", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ username, password })
                });

                const data = await response.json();

                if (response.ok) {
                    alert("Login successful!");
                    localStorage.setItem("loggedInUser", username);
                    window.location.href = "index.html"; // Redirect to home
                } else {
                    errorMessage.textContent = data.message;
                }
            } catch (error) {
                errorMessage.textContent = "Server error! Please try again.";
            }
        });
    }
});


// Logout User
function logoutUser() {
    localStorage.removeItem("loggedInUser");
    alert("Logged Out Successfully!");
    window.location.href = "index.html";
}

// Add Movie to Watchlist
function addToWatchlist(movieName, movieImage) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    
    let exists = watchlist.find(movie => movie.name === movieName);
    if (!exists) {
        watchlist.push({ name: movieName, image: movieImage });
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        alert("Added to Watchlist!");
    } else {
        alert("Already in Watchlist!");
    }
}

// Load Watchlist
function loadWatchlist() {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    let watchlistGrid = document.getElementById("watchlistGrid");
    watchlistGrid.innerHTML = "";

    watchlist.forEach(movie => {
        let movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");
        movieCard.innerHTML = `
            <img src="${movie.image}" alt="${movie.name}">
            <p>${movie.name}</p>
            <button onclick="playMovie('${movie.name}')">Watch Now</button>
        `;
        watchlistGrid.appendChild(movieCard);
    });
}

// Search Functionality
document.addEventListener("DOMContentLoaded", function () {
    const searchInput = document.getElementById("search");
    const movies = document.querySelectorAll(".movie-card");

    searchInput.addEventListener("input", function () {
        const searchValue = searchInput.value.toLowerCase();

        movies.forEach(movie => {
            const title = movie.querySelector("p").textContent.toLowerCase();
            if (title.includes(searchValue)) {
                movie.style.display = "block"; // Show matching movies
            } else {
                movie.style.display = "none"; // Hide non-matching movies
            }
        });
    });
});

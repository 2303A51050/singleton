/* ------------------------------------------------------
   SINGLETON 1: User Manager
------------------------------------------------------ */
class UserManager {
  constructor() {
    if (UserManager.instance) return UserManager.instance;
    this.username = null;
    UserManager.instance = this;
  }

  login(name) {
    this.username = name;
  }

  isLoggedIn() {
    return this.username !== null;
  }
}

/* ------------------------------------------------------
   SINGLETON 2: Movie Manager (Static Movie Data)
------------------------------------------------------ */
class MovieManager {
  constructor() {
    if (MovieManager.instance) return MovieManager.instance;

    this.movies = [
      {
        title: "Avengers Endgame",
        price: 300,
        img: "https://images.justwatch.com/poster/118339636/s718/avengers-endgame.jpg"
      },
      {
        title: "KGF 3",
        price: 250,
        img: "https://i.ytimg.com/vi/vIYF64Z6ufE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDfFvJoZbacD77NPNFadw7EFTyYvg"
      },
      {
        title: "Jawan 2",
        price: 280,
        img: "https://i.ytimg.com/vi/gJaOE0VjQQ0/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCU8a4HMMKwSyLDxP3kHy4j9Pvk8A"
      },
      {
        title: "IPL Final",
        price: 500,
        img: "https://upload.wikimedia.org/wikipedia/en/a/ac/Tata_IPL_2025_final_poster.jpeg"
      }
    ];

    MovieManager.instance = this;
  }
}


/* ------------------------------------------------------
   SINGLETON 3: Booking Manager
------------------------------------------------------ */
class BookingManager {
  constructor() {
    if (BookingManager.instance) return BookingManager.instance;
    this.bookings = [];
    BookingManager.instance = this;
  }

  addBooking(movie, count, user) {
    const entry = {
      user,
      movie,
      count,
      total: movie.price * count,
      time: new Date().toLocaleString()
    };
    this.bookings.push(entry);
  }

  getHistory() {
    if (this.bookings.length === 0) return "No bookings yet...";

    return this.bookings.map((b, i) =>
      `${i + 1}. ${b.user} booked ${b.count} tickets for ${b.movie.title} (₹${b.total}) at ${b.time}`
    ).join("\n");
  }
}

/* ------------------------------------------------------
   SINGLETON 4: Theme Manager
------------------------------------------------------ */
class ThemeManager {
  constructor() {
    if (ThemeManager.instance) return ThemeManager.instance;
    this.theme = "light";
    ThemeManager.instance = this;
  }

  toggle() {
    this.theme = this.theme === "light" ? "dark" : "light";
    document.body.classList.toggle("dark");
  }
}

/* ------------------------------------------------------
   APP LOGIC
------------------------------------------------------ */

const userManager = new UserManager();
const movieManager = new MovieManager();
const bookingManager = new BookingManager();
const themeManager = new ThemeManager();

function loginUser() {
  const name = document.getElementById("username").value.trim();

  if (name === "") {
    alert("Please enter your name!");
    return;
  }

  userManager.login(name);
  document.getElementById("loginStatus").innerText = "Logged in as: " + name;
}

function loadMovies() {
  const movieSelect = document.getElementById("movieSelect");
  const movieList = document.getElementById("movieList");

  movieManager.movies.forEach(movie => {
    // dropdown
    const option = document.createElement("option");
    option.textContent = `${movie.title} (₹${movie.price})`;
    option.value = movie.title;
    movieSelect.appendChild(option);

    // card view
    movieList.innerHTML += `
      <div class="movie-card">
        <img src="${movie.img}">
        <h3>${movie.title}</h3>
        <p>Price: ₹${movie.price}</p>
      </div>`;
  });
}

function updatePrice() {
  const movieTitle = document.getElementById("movieSelect").value;
  const count = document.getElementById("ticketCount").value;

  const movie = movieManager.movies.find(m => m.title === movieTitle);
  document.getElementById("totalPrice").innerText = movie.price * count;
}

function bookTicket() {
  if (!userManager.isLoggedIn()) {
    alert("Please login first!");
    return;
  }

  const movieTitle = document.getElementById("movieSelect").value;
  const count = parseInt(document.getElementById("ticketCount").value);

  const movie = movieManager.movies.find(m => m.title === movieTitle);

  bookingManager.addBooking(movie, count, userManager.username);

  document.getElementById("bookingHistory").innerText =
    bookingManager.getHistory();

  updatePrice();
}

function toggleTheme() {
  themeManager.toggle();
}

loadMovies();
updatePrice();

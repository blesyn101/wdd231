// Discover Grid List
import { places } from "../data/discoverplaces.mjs";

const discoverContainer = document.querySelector("#discover-grid");


// function to display  the places
function displayPlaces(places) {
  discoverContainer.innerHTML = "";

  places.forEach((place) => {
    const dcard = document.createElement("div");
    dcard.classList.add("dcard");

    dcard.innerHTML = `
        <h2 class="card-title">${place.name}</h2>
        <figure><img src="images/${place.image}" alt="${place.name}" width="300" height="200" loading="lazy"></figure>
        <p>${place.description}</p>
        <address>${place.address}</address>
        <button>learn more</button>
        `;

    discoverContainer.appendChild(dcard);
  });
}

displayPlaces(places);

// Local storage for user visit
function displayVisitMessage() {
  // milliseconds to days constant = 1000 ms/s * 60 s/m * 60 m/h * 24 h/day
  const msToDays = 86400000;

  // retieve previous visit
  const lastVisit = localStorage.getItem("lastVisit");
  const message = document.querySelector("#visit-message");
  const now = Date.now();

  if (!lastVisit) {
    message.textContent = "Welcome! Let us know if you have any questions.";
  } else {
    const days = Math.floor((now - Number(lastVisit)) / msToDays);
    if (days < 1) {
      message.textContent = "Back so soon! Awesome!";
    } else if (days == 1) {
      message.textContent = "You visited 1 day ago"
    }
    else {
      message.textContent = `You last visited ${days} days ago.`;
    }
  }
  localStorage.setItem("lastVisit", now)
}
displayVisitMessage();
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
const lastVisit = document.querySelector("#visit-message");
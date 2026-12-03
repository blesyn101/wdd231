// Discover Grid List
import { places } from "../data/discoverplaces.mjs";

const discoverContainer = document.querySelector("#discover-grid");


// function to display  the places
function displayPlaces(places) {
  discoverContainer.innerHTML = "";

  places.forEach((place) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <h2 class="card-title">${place.name}</h2>
        <figure><img src="images/${place.image}" alt="${place.name}" width="300" height="200" loading="lazy"></figure>
        <p>${place.description}</p>
        <address>${place.address}</address>
        <button>learn more</button>
        `;

    discoverContainer.appendChild(card);
  });
}

displayPlaces(places);

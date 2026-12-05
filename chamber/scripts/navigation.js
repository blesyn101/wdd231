// Mobile Menu Navigation
const menubutton = document.querySelector("#menu");
const navigation = document.querySelector(".navigation");

menubutton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menubutton.classList.toggle("open");
});

// Display current year
const currentYear = document.querySelector("#currentyear");

currentYear.textContent = new Date().getFullYear();

// Display last modified date
const lastModified = document.querySelector("#lastModified");

lastModified.textContent = `Last Modification: ${document.lastModified}`;
console.log(lastModified);

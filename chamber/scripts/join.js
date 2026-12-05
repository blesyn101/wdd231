// const timestamp = document.querySelector("#timestamp");

timestamp.value = new Date().toISOString();

const today = new Date();
const currentyear = document.getElementById("currentyear");
const lastModified = document.getElementById("lastModified");

currentyear.textContent = today.getFullYear();
lastModified.textContent = document.lastModified;
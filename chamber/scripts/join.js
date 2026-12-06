// generates and stores the timestamp
const timestamp = document.querySelector("#timestamp");
timestamp.value = new Date().toISOString();


const openModalNP = document.querySelector("#np-modal");
const openModalBronze = document.querySelector("#bronze-modal");
const openModalSilver = document.querySelector("#silver-modal");
const openModalGold = document.querySelector("#gold-modal");

const dialogNP = document.querySelector("#np-info");
const dialogBronze = document.querySelector("#bronze-info");
const dialogSilver = document.querySelector("#silver-info");
const dialogGold = document.querySelector("#gold-info"); 

const closeModal = document.querySelectorAll(".closeModal");

openModalNP.addEventListener("click", (event) => {
    event.preventDefault();
    
    dialogNP.showModal();
});

openModalBronze.addEventListener("click", (event) => {
  event.preventDefault();

  dialogBronze.showModal();
});

openModalSilver.addEventListener("click", (event) => {
  event.preventDefault();

  dialogSilver.showModal();
});

openModalGold.addEventListener("click", (event) => {
  event.preventDefault();

  dialogGold.showModal();
});

closeModal.forEach((button) => {
    button.addEventListener("click", () => {
        const dialogBox = button.closest("dialog")
        dialogBox.close();
    })
});

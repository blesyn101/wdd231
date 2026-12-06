// Get the information from the url
const myInfo = new URLSearchParams(window.location.search);

// display the subitted information
document.querySelector("#first").textContent = myInfo.get("firstName");
document.querySelector("#last").textContent = myInfo.get("lastName");
document.querySelector("#email").textContent = myInfo.get("email");
document.querySelector("#phone").textContent = myInfo.get("phone");
document.querySelector("#title").textContent = myInfo.get("title");
document.querySelector("#organization").textContent = myInfo.get("business-name");

// Get and display timestamp
const time = document.querySelector("#timestamp");
const submittedTime = myInfo.get("timestamp");

if (submittedTime) {
    time.textContent = new Date(submittedTime).toLocaleString();   
}

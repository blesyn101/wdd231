

const myInfo = new URLSearchParams(window.location.search);
console.log(myInfo);

console.log(myInfo.get("first"));
console.log(myInfo.get("last"));
console.log(myInfo.get("phone"));
console.log(myInfo.get("email"));
console.log(myInfo.get("message"));

document.querySelector("#results").innerHTML = `
<h1>Thank You for Contacting Us!</h1>
<p>Message from <strong> ${myInfo.get("first")} ${myInfo.get("last")} </strong> has been received</p>
<p>We will contact you at <strong>${myInfo.get("phone")} ${myInfo.get("email")} </strong> with response to your message <strong> ${myInfo.get("message")} </strong></p>
`;

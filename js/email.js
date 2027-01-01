// Builds the address in the browser so bots don't find it in the HTML
const link = document.getElementById("email");
const address = link.dataset.user + "@" + link.dataset.domain;

link.href = "mailto:" + address;
link.textContent = address;

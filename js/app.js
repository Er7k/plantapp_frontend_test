const logInBtn = document.getElementById("log-in-button");
const title = document.getElementById("title-container");
const logInContainer = document.getElementById("log-in-container");

logInBtn.addEventListener("click", () => {
  title.classList.add("moveDown");
  logInContainer.classList.add("fadeOut");
  setTimeout(temp,4000);
})

function temp() {

}
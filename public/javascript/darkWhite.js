let darkMode = false;

function toggleDarkMode() {
  darkMode = !darkMode;
  document.getElementById('app').style.backgroundColor = darkMode ? 'black' : 'white';
  document.getElementById('app').style.color = darkMode ? 'white' : 'black';
}


// remove white highlights
const inputs = document.querySelectorAll(".signupDark-input input");

inputs.forEach(input => {

  input.addEventListener("mouseover", () => {
    input.style.color = "white";
    input.style.background = "transparent";
  });
  input.addEventListener("mouseout", () => {
    input.style.color = "white";
    input.style.background = "transparent";
  });
});

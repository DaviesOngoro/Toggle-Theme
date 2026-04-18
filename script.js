// Set default theme
document.body.classList.add("light");

// THEME TOGGLE
document.getElementById("themeToggle").onclick = function () {
  if (document.body.classList.contains("light")) {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
  }
};

// FADE-IN ANIMATION
const cards = document.querySelectorAll(".card");

window.onload = function () {
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("show");
    }, index * 300);
  });
};
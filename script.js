
const entrance = document.getElementById("entrance");
const mainContent = document.getElementById("mainContent");
const password = document.getElementById("password");
const enterButton = document.getElementById("enterButton");
const error = document.getElementById("error");

// SENHA
const correctPassword = "Minha cacheada";

function enterSite() {
  if (password.value.trim() === correctPassword) {

    error.textContent = "";

    entrance.classList.add("hidden");
    mainContent.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    startPetals();
    observeSections();

  } else {
    error.textContent = "Essa não é a senha correta. Tente novamente. ♡";

    password.value = "";
    password.focus();
  }
}

enterButton.addEventListener("click", enterSite);

password.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    enterSite();
  }
});

// PÉTALAS
function startPetals() {
  const container = document.getElementById("petals");

  for (let i = 0; i < 22; i++) {
    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = ["✿", "❀", "♡", "·"][Math.floor(Math.random() * 4)];

    petal.style.left = Math.random() * 100 + "%";
    petal.style.animationDuration = (8 + Math.random() * 12) + "s";
    petal.style.animationDelay = (Math.random() * 10) + "s";
    petal.style.fontSize = (10 + Math.random() * 15) + "px";

    container.appendChild(petal);
  }
}

// ANIMAÇÃO AO ROLAR
function observeSections() {
  const sections = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  sections.forEach(section => {
    observer.observe(section);
  });
}

// VOLTAR AO INÍCIO
document.getElementById("restart").addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

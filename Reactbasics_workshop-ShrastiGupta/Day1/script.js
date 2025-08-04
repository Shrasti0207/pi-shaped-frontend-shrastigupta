// script.js

const toggleBtn = document.getElementById("toggleMode");
const body = document.body;

// Dark Mode Toggle
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark");
  toggleBtn.textContent = body.classList.contains("dark") ? "☀️" : "🌙";
});

// Form Validation
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email) {
    formMessage.textContent = "❗ Name and email are required.";
    formMessage.style.color = "crimson";
  } else {
    formMessage.textContent = "✅ Message sent successfully!";
    formMessage.style.color = "green";
    form.reset();
  }
});

// Projects
const projects = [
  {
    title: "✨ Project One",
    description: "A simple web app built using HTML, CSS, JS."
  },
  {
    title: "📝 Todo App",
    description: "A Todo app with local storage and priority tags."
  },
  {
    title: "🌐 Responsive Portfolio",
    description: "A sleek personal website with animations and dark mode."
  }
];

const projectList = document.getElementById("projectList");

projects.forEach((proj) => {
  const card = document.createElement("div");
  card.classList.add("project-card");
  card.innerHTML = `
    <h3>${proj.title}</h3>
    <p>${proj.description}</p>
  `;
  projectList.appendChild(card);
});

// Experience Calculator
const calcBtn = document.getElementById("calcExpBtn");
const expResult = document.getElementById("expResult");

calcBtn.addEventListener("click", () => {
  const startYear = 2022;
  const currentYear = new Date().getFullYear();
  const years = currentYear - startYear;
  expResult.textContent = `👩‍💻 Coding experience: ${years} year${years > 1 ? 's' : ''}`;
});

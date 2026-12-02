// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// ============================================================

var MY_NAME = "abdulwahid mahat";
var MY_BRANCH = "1st Year Engineering Student";
var MY_BIO = "Curious builder exploring web development, AI, and creative tech.";

// Colors (try "#f59e0b", "#ef4444", "#3b82f6" for THEME_COLOR)
var THEME_COLOR = "#14b8a6";
var BACKGROUND_COLOR = "#090d16";
var CARD_COLOR = "#111827";

// Your links
var GITHUB_URL = "https://github.com/your-username";
var LINKEDIN_URL = "https://www.linkedin.com/in/your-username";

// Lists: keep each item inside "" and separate items with a comma
var SKILLS = ["HTML5", "CSS3", "JavaScript", "Git & GitHub", "VS Code", "REST APIs"];

var HOBBIES = ["🏏 Cricket", "♟️ Chess", "🎨 Poster Design", "🤖 Robotics & Tinkering", "🎵 Music"];

// Format: "Title | Description"
var PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

// ============================================================
// === STOP! You don't need to change anything below. ===
// ============================================================

// Apply colors to the whole page
var root = document.documentElement.style;
root.setProperty("--accent", THEME_COLOR);
root.setProperty("--bg", BACKGROUND_COLOR);
root.setProperty("--card", CARD_COLOR);

// Fill in text
document.title = MY_NAME + " | Portfolio";
document.getElementById("navName").textContent = MY_NAME;
document.getElementById("heroName").textContent = MY_NAME;
document.getElementById("branch").textContent = MY_BRANCH;
document.getElementById("bio").textContent = MY_BIO;
document.getElementById("footerName").textContent = "© " + new Date().getFullYear() + " " + MY_NAME;
document.getElementById("githubLink").href = GITHUB_URL;
document.getElementById("linkedinLink").href = LINKEDIN_URL;

// Skills
var skillsBox = document.getElementById("skillsList");
SKILLS.forEach(function (skill) {
  var pill = document.createElement("span");
  pill.className = "pill";
  pill.textContent = skill;
  skillsBox.appendChild(pill);
});

// Projects: split "Title | Description"
var projectsBox = document.getElementById("projectsList");
PROJECTS.forEach(function (item) {
  var parts = item.split("|");
  var title = parts[0].trim();
  var description = parts.slice(1).join("|").trim();

  var card = document.createElement("div");
  card.className = "card";
  var h3 = document.createElement("h3");
  h3.textContent = title;
  var p = document.createElement("p");
  p.textContent = description;
  card.appendChild(h3);
  card.appendChild(p);
  projectsBox.appendChild(card);
});

// Hobbies
var hobbiesBox = document.getElementById("hobbiesList");
function addHobbyCard(text) {
  var card = document.createElement("div");
  card.className = "card";
  card.textContent = text;
  hobbiesBox.appendChild(card);
}
HOBBIES.forEach(addHobbyCard);

// "+ Add Hobby" button (also works with the Enter key)
var hobbyInput = document.getElementById("hobbyInput");
function addHobbyFromInput() {
  var text = hobbyInput.value.trim();
  if (text === "") return;
  addHobbyCard(text);
  hobbyInput.value = "";
}
document.getElementById("addHobbyBtn").addEventListener("click", addHobbyFromInput);
hobbyInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addHobbyFromInput();
});

// Mobile menu
var navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", function () {
  navLinks.classList.toggle("open");
});
navLinks.addEventListener("click", function () {
  navLinks.classList.remove("open");
});

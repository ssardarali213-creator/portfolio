// 1. Dark mode button
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
});

// 2. Typing effect
const typing = document.getElementById("typing");
const words = ["student", "C++ learner", "web developer in training"];
let wordIndex = 0;
let letterIndex = 0;

function type() {
  const word = words[wordIndex];
  letterIndex++;
  typing.textContent = word.slice(0, letterIndex);

  if (letterIndex < word.length) {
    setTimeout(type, 100);               // next letter
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    letterIndex = 0;
    setTimeout(type, 1500);              // next word
  }
}
type();

// 3. Show the chosen file name
const fileInput = document.getElementById("file");
const fileName = document.getElementById("fileName");
fileInput.addEventListener("change", function () {
  fileName.textContent = fileInput.files.length ? "Selected: " + fileInput.files[0].name : "";
});

// 4. Form message
const form = document.getElementById("contactForm");
form.addEventListener("submit", function (event) {
  event.preventDefault();                // stop the page reloading
  const name = document.getElementById("name").value.trim();
  document.getElementById("status").textContent =
    "Thank you " + name + "! This is a practice form, so nothing was sent.";
  form.reset();
  fileName.textContent = "";
});
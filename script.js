
// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});


// ANIMATED HERO TEXT
const words = [
  "Computer Science Student",
  "Future Developer",
  "Technology Enthusiast",
  "Creative Learner"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    letterIndex--;
  } else {
    letterIndex++;
  }

  typing.textContent = currentWord.substring(0, letterIndex);

  let speed = deleting ? 45 : 90;

  if (!deleting && letterIndex === currentWord.length) {
    deleting = true;
    speed = 1300;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();


// ROBOT INTRODUCTION
const speakBtn = document.getElementById("speakBtn");
const stopBtn = document.getElementById("stopBtn");
const robotMessage = document.getElementById("robotMessage");

const introduction =
  "Hello! Welcome to Mohit Kumar Yadav's portfolio. " +
  "Mohit is a first year Bachelor of Science Honours Computer Science student " +
  "at Tribhuvan College, a centre of Nalanda University. " +
  "He is passionate about technology, programming, artificial intelligence " +
  "and web development. He enjoys learning new things and exploring technology. " +
  "His goal is to become a skilled software developer and create innovative " +
  "digital solutions. Thank you for visiting his portfolio!";

speakBtn.addEventListener("click", () => {

  robotMessage.textContent = introduction;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(introduction);

    speech.lang = "en-IN";
    speech.rate = 0.9;
    speech.pitch = 1.05;
    speech.volume = 1;

    window.speechSynthesis.speak(speech);
  } else {
    robotMessage.textContent =
      "Your browser does not support voice playback. " + introduction;
  }
});

stopBtn.addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  robotMessage.textContent =
    "Voice stopped. Click Meet Mohit whenever you want to hear my introduction again.";
});

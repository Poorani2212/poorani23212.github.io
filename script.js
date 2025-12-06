// Typing effect text
const textArray = [
  "Java Full Stack Developer",
  "Android & Web App Developer",
  "Android Studio • Java • Dart",
  "Zoho Creator (Deluge) Developer"
];

let textIndex = 0;
let charIndex = 0;
const typingSpan = document.getElementById("typing");

function type() {
  if (!typingSpan) return;

  typingSpan.textContent = textArray[textIndex].slice(0, charIndex++);

  if (charIndex > textArray[textIndex].length) {
    // pause at end
    setTimeout(() => {
      charIndex = 0;
      textIndex = (textIndex + 1) % textArray.length;
    }, 1000);
  }
  setTimeout(type, 120);
}

type();

// Set current year in footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Scroll reveal animation
const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {
  threshold: 0.15
};

const revealOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // animate once
    }
  });
};

const observer = new IntersectionObserver(revealOnScroll, observerOptions);

revealElements.forEach(el => observer.observe(el));

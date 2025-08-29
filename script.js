const textElement = document.getElementById("animatedText");
const textArray = [
  "I build modern websites.",
  "I create responsive web apps.",
  "I design with passion & code with logic."
];
let textIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  currentText = textArray[textIndex];
  if (!isDeleting && charIndex <= currentText.length) {
    textElement.textContent = currentText.substring(0, charIndex++);
    setTimeout(typeEffect, 100);
  } else if (isDeleting && charIndex >= 0) {
    textElement.textContent = currentText.substring(0, charIndex--);
    setTimeout(typeEffect, 50);
  } else {
    if (!isDeleting) {
      isDeleting = true;
      setTimeout(typeEffect, 1000);
    } else {
      isDeleting = false;
      textIndex = (textIndex + 1) % textArray.length;
      setTimeout(typeEffect, 200);
    }
  }
}













document.addEventListener("DOMContentLoaded", typeEffect);



const slides = document.querySelectorAll(".slide");
const nextBtn = document.querySelector(".next-btn");

let current = 0;

nextBtn.addEventListener("click", () => {
  slides[current].classList.remove("active");

  current++;

  if (current >= slides.length) {
    current = 0;
  }

  slides[current].classList.add("active");
});
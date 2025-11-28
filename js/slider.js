function initSlider(sectionId) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const track = section.querySelector(".slider__track");
  const cards = Array.from(section.querySelectorAll(".slider__card"));
  const prevBtn = section.querySelector(".slider__arrow--prev");
  const nextBtn = section.querySelector(".slider__arrow--next");
  const dots = Array.from(section.querySelectorAll(".slider__dot"));

  const totalSlides = cards.length;
  let currentIndex = 1;

  function updateSlider(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;

    cards.forEach((card) => {
      card.classList.remove("slider__card--main", "slider__card--side");
      card.classList.add("slider__card--side");
    });

    const prevIndex = (index - 1 + totalSlides) % totalSlides;
    const nextIndex = (index + 1) % totalSlides;

    cards[index].classList.remove("slider__card--side");
    cards[index].classList.add("slider__card--main");

    cards[prevIndex].classList.add("slider__card--side");
    cards[nextIndex].classList.add("slider__card--side");

    track.innerHTML = "";
    if (window.innerWidth > 992) {
      track.appendChild(cards[prevIndex]);
      track.appendChild(cards[index]);
      track.appendChild(cards[nextIndex]);
    } else {
      track.appendChild(cards[index]);
    }

    dots.forEach((dot) => dot.classList.remove("slider__dot--active"));
    if (dots[index]) {
      dots[index].classList.add("slider__dot--active");
    }

    currentIndex = index;
  }

  function goNext() {
    updateSlider(currentIndex + 1);
  }

  function goPrev() {
    updateSlider(currentIndex - 1);
  }

  if (nextBtn) nextBtn.addEventListener("click", goNext);
  if (prevBtn) prevBtn.addEventListener("click", goPrev);

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => updateSlider(idx));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goNext();
    } else if (e.key === "ArrowRight") {
      goPrev();
    }
  });

  window.addEventListener("resize", () => {
    updateSlider(currentIndex);
  });

  updateSlider(currentIndex);
}

document.addEventListener("DOMContentLoaded", function () {
  initSlider("slider-section");
});

document.addEventListener("DOMContentLoaded", () => {
  const rangeInput = document.getElementById("rangeInput");
  const rangeValue = document.getElementById("rangeValue");

  if (!rangeInput || !rangeValue) return;

  const updateValue = () => {
    rangeValue.textContent = rangeInput.value;
  };

  updateValue();
  rangeInput.addEventListener("input", updateValue);
});

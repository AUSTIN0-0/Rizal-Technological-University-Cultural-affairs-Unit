const header = document.getElementById("main-header");

let lastScroll = 0;
let ticking = false;
const delta = 10; // min scroll before action
const headerHeight = header.offsetHeight;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      const currentScroll = window.scrollY;

      // Ignore tiny scrolls
      if (Math.abs(currentScroll - lastScroll) > delta) {
        if (currentScroll > lastScroll && currentScroll > headerHeight) {
          // Scroll Down → Hide header
          header.style.transform = `translateY(-${headerHeight}px)`;
        } else if (currentScroll + window.innerHeight < document.body.scrollHeight) {
          // Scroll Up → Show header
          header.style.transform = "translateY(0)";
        }
        lastScroll = currentScroll;
      }

      ticking = false;
    });
    ticking = true;
  }
});

// =============================
// CAROUSEL (SAFE + AUTO SLIDE)
// =============================
const carouselInner = document.querySelector(".carousel-inner");
const slides = document.querySelectorAll(".carousel-item");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const indicators = document.querySelectorAll(".indicator");

let currentIndex = 0;

// Prevent errors if carousel doesn't exist
if (carouselInner && slides.length > 0) {

  function updateCarousel() {
    carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;

    indicators.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentIndex);
    });
  }

  // Next button
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    });
  }

  // Prev button
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    });
  }

  // Auto slide
  setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
  }, 5000);

  // Init
  updateCarousel();
}

const items = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
  items.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
});


const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

toggle.addEventListener("click", () => {
  toggle.classList.toggle("active");
  menu.classList.toggle("active");
});

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    menu.classList.remove("active");
    toggle.classList.remove("active");
  });
});

const dropdownToggle = document.getElementById("dropdown-toggle");
const dropdownMenu = document.getElementById("dropdown-menu");

dropdownToggle.addEventListener("click", () => {
  dropdownMenu.classList.toggle("show");
});

document.addEventListener("click", (e) => {
  if (!dropdownToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove("show");
  }
});
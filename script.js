// Smooth scroll effect for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Simple fade-in animation on scroll
const elements = document.querySelectorAll(".section, .card, .gallery-grid img");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
      observer.unobserve(entry.target);
    }
  });
});
elements.forEach(el => observer.observe(el));

// ===== Extra Enhancements =====

// Navbar shrink on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("shrink");
  } else {
    navbar.classList.remove("shrink");
  }
});

// Back-to-top button
const backToTop = document.createElement("button");
backToTop.innerText = "↑";
backToTop.id = "backToTop";
document.body.appendChild(backToTop);

backToTop.style.cssText = `
  position: fixed; bottom: 20px; right: 20px;
  padding: 10px 15px; border: none; border-radius: 50%;
  background: #004466; color: white; font-size: 18px;
  cursor: pointer; display: none; box-shadow: 0 3px 6px rgba(0,0,0,0.3);
`;

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

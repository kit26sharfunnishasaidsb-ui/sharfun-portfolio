
// Footer year
document.querySelectorAll(".main-footer").forEach((footer) => {
  const year = document.createElement("span");
  year.className = "footer-year";
  year.textContent = `© ${new Date().getFullYear()}`;
  footer.appendChild(year);
});

// Smooth page entrance
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("page-loaded");
});

// Active navigation link
const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".navbar a").forEach((link) => {
  const linkPage = link.getAttribute("href");

  link.classList.toggle("active", linkPage === currentPage);
});

// Reveal cards when scrolling
const revealElements = document.querySelectorAll(".info-card");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

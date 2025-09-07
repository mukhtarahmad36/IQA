// Simple JS for navigation highlight and smooth scroll
window.onload = function () {
  const links = document.querySelectorAll("nav ul li a");
  links.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });

  // Hamburger menu functionality
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("open");
    });
    // Close menu on link click (for small screens)
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", function () {
        if (window.innerWidth < 576) {
          navMenu.classList.remove("open");
        }
      });
    });
  }
};

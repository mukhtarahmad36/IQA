// Simple JS for navigation highlight and smooth scroll
window.onload = function () {
  const links = document.querySelectorAll("nav ul li a");
  links.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });
};

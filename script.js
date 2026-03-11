// Initialize animations when DOM is elements are loaded
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        // Adjust for fixed navbar height
        const navHeight = document.querySelector(".navbar").offsetHeight;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Intersection Observer for scroll animations
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15, // Triggers when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Optional: stop observing once animated to keep it visible
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Get all elements with the animate-on-scroll class and observe them
  const animatedElements = document.querySelectorAll(".animate-on-scroll");
  animatedElements.forEach((el) => observer.observe(el));

  // Navbar scroll effect (add background/shrink on scroll)
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.paddingTop = "1rem";
      navbar.style.paddingBottom = "1rem";
      navbar.style.boxShadow = "0 10px 30px -10px rgba(0,0,0,0.5)";
    } else {
      navbar.style.paddingTop = "1.5rem";
      navbar.style.paddingBottom = "1.5rem";
      navbar.style.boxShadow = "none";
    }
  });
});

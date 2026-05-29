document.addEventListener("DOMContentLoaded", function () {
  const fadeElements = document.querySelectorAll(".js-fade-trigger");

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15 
  };

  const fadeObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-active");
        fadeObserver.unobserve(entry.target); 
      }
    });
  }, observerOptions);

  fadeElements.forEach(function (el) {
    fadeObserver.observe(el);
  });
});
(function() {
  function initFadeAnimation() {
    const fadeElements = document.querySelectorAll(".js-fade-trigger");
    
    if (!('IntersectionObserver' in window)) {
      fadeElements.forEach(function(el) {
        el.classList.add("is-active");
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.1 /* 10%画面に入ったらふわっと出す */
    };

    const fadeObserver = new IntersectionObserver(function(entries, observer) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-active");
          fadeObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(function(el) {
      fadeObserver.observe(el);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFadeAnimation);
  } else {
    initFadeAnimation();
  }
})();
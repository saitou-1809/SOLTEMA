document.addEventListener('DOMContentLoaded', function() {
  
  // --- 1. 初回読み込み時のフェードインアニメーション制御 ---
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const fadeElements = document.querySelectorAll('.fade-up-element');
  fadeElements.forEach(el => observer.observe(el));

  // --- 2. 背景スライドショーの切り替え制御 ---
  const slides = document.querySelectorAll('.js-slide');
  if (slides.length > 1) {
    let currentIndex = 0;
    setInterval(() => {
      slides[currentIndex].classList.remove('active');
      currentIndex = (currentIndex + 1) % slides.length;
      slides[currentIndex].classList.add('active');
    }, 5000); // 5秒ごとに次の画像へフェードイン
  }
});
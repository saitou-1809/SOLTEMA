(function() {
  function initPhilosophyModule() {
    const fadeItems = document.querySelectorAll(".js-fade-item");
    const phSlides = document.querySelectorAll('.js-philosophy-slide');
    let slideTimer = null;

    if (fadeItems.length === 0) return;

    // --- スライドショーを開始させる関数 ---
    function startSlideshow() {
      if (phSlides.length > 1 && !slideTimer) {
        let currentPhIndex = 0;
        slideTimer = setInterval(() => {
          phSlides[currentPhIndex].classList.remove('active');
          currentPhIndex = (currentPhIndex + 1) % phSlides.length;
          phSlides[currentPhIndex].classList.add('active');
        }, 5000); 
      }
    }

    // --- 【完全独立】スクロール侵入検知 ---
    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        rootMargin: "0px 0px -10% 0px", // 💡 パーツが画面下端から10%入ったらその場でトリガー
        threshold: 0.05
      };

      const fadeObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            // 💡 画面に見えたものから「その場で即座に」アクティブ化
            entry.target.classList.add("is-active"); 
            
            // 写真エリアが見えたらスライドショーをON
            if (entry.target.classList.contains('philosophy-photo-placeholder')) {
              startSlideshow();
            }
            
            // 出現し終わったパーツは個別で監視を終了
            fadeObserver.unobserve(entry.target);
          }
        });
      }, observerOptions);

      // 3つのパーツすべてを個別に監視登録
      fadeItems.forEach(item => fadeObserver.observe(item));
    } else {
      // フォールバック
      fadeItems.forEach(item => item.classList.add("is-active"));
      startSlideshow();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPhilosophyModule);
  } else {
    initPhilosophyModule();
  }
})();
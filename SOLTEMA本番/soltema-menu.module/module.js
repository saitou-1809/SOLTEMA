document.addEventListener("DOMContentLoaded", function () {
  const section = document.querySelector(".js-fade-trigger");
  const menuSlides = document.querySelectorAll('.js-menu-slide');
  let menuSlideTimer = null;

  if (!section) return;

  // --- スライドショーを開始する関数 ---
  function startMenuSlideshow() {
    if (menuSlides.length > 1 && !menuSlideTimer) {
      let currentMenuIndex = 0;
      
      // 💡 画面に見えてから初めて5秒の計測がスタートします
      menuSlideTimer = setInterval(() => {
        menuSlides[currentMenuIndex].classList.remove('active');
        currentMenuIndex = (currentMenuIndex + 1) % menuSlides.length;
        menuSlides[currentMenuIndex].classList.add('active');
      }, 5000);
    }
  }

  // --- スクロールフェードイン ＆ 表示検知 ---
  const observerOptions = {
    root: null,           
    rootMargin: "0px",
    threshold: 0.15       /* 15%画面に入ってきたら発動 */
  };

  const fadeObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // 1. セクションをふわっと出現させる
        entry.target.classList.add("is-active");
        
        // 2. 💡 出現完了と同時にスライドタイマーをキック！
        startMenuSlideshow();
        
        // 3. 監視を解除
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeObserver.observe(section);
});
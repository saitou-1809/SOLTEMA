document.addEventListener("DOMContentLoaded", function () {
  const footerSection = document.querySelector(".js-fade-trigger");
  const footerSlides = document.querySelectorAll('.js-footer-bg-slide');
  let footerSlideTimer = null;

  if (!footerSection) return;

  // --- フッター背景スライドショーを開始する関数 ---
  function startFooterSlideshow() {
    if (footerSlides.length > 1 && !footerSlideTimer) {
      let currentFooterIndex = 0;
      
      // フッターが表示されてから初めて5秒のカウントダウンを開始
      footerSlideTimer = setInterval(() => {
        footerSlides[currentFooterIndex].classList.remove('active');
        currentFooterIndex = (currentFooterIndex + 1) % footerSlides.length;
        footerSlides[currentFooterIndex].classList.add('active');
      }, 5000);
    }
  }

  // --- スクロールフェードイン ＆ 表示検知の監視 ---
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1 /* フッターが10%画面に見えたら発動 */
  };

  const fadeObserver = new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // 1. フッターをふわっとフェードインさせる
        entry.target.classList.add("is-active");
        
        // 2. 💡 フェードインと同時に背景スライドショーを開始！
        startFooterSlideshow();
        
        // 3. 監視を解除
        fadeObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeObserver.observe(footerSection);
});
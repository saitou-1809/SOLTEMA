document.addEventListener('DOMContentLoaded', function() {
  
  // === 1. 【PC・スマホ共通】スクロール停止時のみヘッダーを表示させる制御 ===
  const header = document.querySelector('.js-scroll-header');
  let scrollTimeout;

  if (header) {
    window.addEventListener('scroll', function() {
      // スクロール操作中は「is-scrolling」クラスを入れて一時的にヘッダーを隠す
      if (!header.classList.contains('is-scrolling')) {
        header.classList.add('is-scrolling');
      }

      // タイマーをリセットし、静止するまで処理を遅らせる
      clearTimeout(scrollTimeout);

      // スクロールが完全に止まってから250ミリ秒後にフワッとヘッダーを戻す
      scrollTimeout = setTimeout(function() {
        header.classList.remove('is-scrolling');
      }, 250);
    }, { passive: true });
  }

  // === 2. 📱スマホ限定：ハンバーガーメニューの開閉ギミック ===
  const trigger = document.querySelector('.js-menu-trigger');
  const closeBtn = document.querySelector('.js-menu-close');
  const navMenu = document.querySelector('.js-nav-menu');
  const body = document.body;

  if (trigger && navMenu) {
    // 開く
    trigger.addEventListener('click', function() {
      navMenu.classList.add('is-open');
      body.style.overflow = 'hidden'; // 背後のコンテンツのスクロールを止める
    });

    // 閉じる（Xボタン）
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        navMenu.classList.remove('is-open');
        body.style.overflow = ''; // スクロール固定解除
      });
    }

    // メニュー内のリンクを踏んだら自動で閉じる
    const links = navMenu.querySelectorAll('.styled-menu-span');
    links.forEach(function(link) {
      link.addEventListener('click', function() {
        navMenu.classList.remove('is-open');
        body.style.overflow = '';
      });
    });
  }

  // === 3. 初回フェードインアップ制御 ===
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
});
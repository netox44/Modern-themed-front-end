document.addEventListener('DOMContentLoaded', () => {

  /* ======================
     AUTH LOGIC (FIXED)
  ====================== */

  const overlay = document.querySelector('.auth-overlay');
  const panel = document.querySelector('.auth-panel');
  const loginForm = document.querySelector('.login-form');
  const signupForm = document.querySelector('.signup-form');
  const closeBtn = document.querySelector('.auth-close');
  const body = document.body;

  function openAuth(type = 'login') {
    overlay.classList.add('show');
    body.style.overflow = 'hidden';

    if (type === 'signup') {
      signupForm.classList.add('active');
      loginForm.classList.remove('active');
    } else {
      loginForm.classList.add('active');
      signupForm.classList.remove('active');
    }
  }

  function closeAuth() {
    overlay.classList.remove('show');
    body.style.overflow = '';
  }

  document.querySelectorAll('.open-login').forEach(btn => {
    btn.addEventListener('click', () => openAuth('login'));
  });

  document.querySelectorAll('.open-signup').forEach(btn => {
    btn.addEventListener('click', () => openAuth('signup'));
  });

  closeBtn.addEventListener('click', closeAuth);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeAuth();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAuth();
  });

  /* SWITCH INSIDE MODAL */
  document.addEventListener('click', e => {
    if (e.target.classList.contains('switch-to-signup')) {
      openAuth('signup');
    }
    if (e.target.classList.contains('switch-to-login')) {
      openAuth('login');
    }
  });

  /* ======================
     GLOBAL → LOGIN REDIRECT
  ====================== */

  document.addEventListener('click', e => {
    const trigger = e.target.closest('.pricing-start, .cta-btn');
    if (!trigger) return;
    e.preventDefault();
    openAuth('login');
  });

  /* ======================
     LOGIN / SIGNUP SUCCESS
  ====================== */

  loginForm.addEventListener('submit', e => {
    e.preventDefault();
    loginForm.classList.add('success');
    setTimeout(closeAuth, 800);
  });

  signupForm.addEventListener('submit', e => {
    e.preventDefault();
    signupForm.classList.add('success');
    setTimeout(closeAuth, 800);
  });

  /* ======================
     VIDEO REEL (UNCHANGED)
  ====================== */

  const reelTrack = document.querySelector('.reel-track');
  const reelItems = document.querySelectorAll('.reel-item');
  const leftArrow = document.querySelector('.left-arrow');
  const rightArrow = document.querySelector('.right-arrow');

  if (reelItems.length) {
    let currentIndex = 0;
    const gap = 24;
    const itemWidth = reelItems[0].offsetWidth + gap;

    function visibleItems() {
      return Math.floor(
        document.querySelector('.video-reel').offsetWidth / itemWidth
      );
    }

    function updateReel() {
      reelTrack.style.transform = `translateX(-${currentIndex * itemWidth}px)`;
    }

    rightArrow.addEventListener('click', () => {
      const maxIndex = reelItems.length - visibleItems();
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateReel();
    });

    leftArrow.addEventListener('click', () => {
      const maxIndex = reelItems.length - visibleItems();
      currentIndex = currentIndex > 0 ? currentIndex - 1 : maxIndex;
      updateReel();
    });

    setInterval(() => {
      const maxIndex = reelItems.length - visibleItems();
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateReel();
    }, 10000);
  }

  /* ======================
     PRICING TOGGLE (SAFE)
  ====================== */

  const toggleButtons = document.querySelectorAll('.toggle-btn');
  const prices = document.querySelectorAll('.price');
  const notes = document.querySelectorAll('.price-note');

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {

      toggleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const plan = btn.dataset.plan;

      prices.forEach(price => {
        const value = price.dataset[plan];
        const span = price.querySelector('span');
        price.firstChild.textContent = value + ' ';
        span.textContent =
          plan === 'annual'
            ? '/month billed annually'
            : '/month';
      });

      notes.forEach(note => {
        note.textContent = note.dataset[plan];
      });
    });
  });

});

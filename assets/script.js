
/* ==========================================
   SE'TENA TIERRA HUMEDA
   WEBSITE INTERACTIONS
========================================== */


/* ==========================================
   1. MOBILE HAMBURGER MENU
========================================== */

document.addEventListener('DOMContentLoaded', function () {

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  if (menuButton && navigation) {

    menuButton.addEventListener('click', function () {

      const isOpen = navigation.classList.toggle('open');

      menuButton.textContent = isOpen ? '×' : '☰';
      menuButton.setAttribute('aria-expanded', isOpen);

    });

    // Close menu when selecting a page

    navigation.querySelectorAll('a').forEach(function (link) {

      link.addEventListener('click', function () {

        navigation.classList.remove('open');

        menuButton.textContent = '☰';
        menuButton.setAttribute('aria-expanded', 'false');

      });

    });

  }


  /* ==========================================
     2. HEADER BACKGROUND ON SCROLL
  ========================================== */

  const header = document.querySelector('.site-header');

  function updateHeader() {

    if (header) {

      header.classList.toggle(
        'scrolled',
        window.scrollY > 50
      );

    }

  }

  window.addEventListener('scroll', updateHeader);
  updateHeader();


  /* ==========================================
     3. AUTOMATIC PHOTO GALLERIES
  ========================================== */

  document.querySelectorAll('.gallery-track').forEach(function (track) {

    if (track.dataset.loopReady === 'true') return;

    const originalContent = track.innerHTML.trim();

    if (originalContent !== '') {

      track.innerHTML += originalContent;

      track.dataset.loopReady = 'true';

    }

  });


  /* ==========================================
     4. AUTOMATIC GOOGLE REVIEWS CAROUSEL
  ========================================== */

  document.querySelectorAll('.reviews-track').forEach(function (track) {

    if (track.dataset.loopReady === 'true') return;

    const originalContent = track.innerHTML.trim();

    if (originalContent !== '') {

      track.innerHTML += originalContent;

      track.dataset.loopReady = 'true';

    }

  });


  /* ==========================================
     5. PAUSE MOVEMENT WHEN HOVERING
  ========================================== */

  document.querySelectorAll(
    '.photo-gallery, .reviews-section'
  ).forEach(function (area) {

    const track = area.querySelector(
      '.gallery-track, .reviews-track'
    );

    if (!track) return;

    area.addEventListener('mouseenter', function () {
      track.style.animationPlayState = 'paused';
    });

    area.addEventListener('mouseleave', function () {
      track.style.animationPlayState = 'running';
    });

  });


  /* ==========================================
     6. GOOGLE REVIEWS LOADING PLACEHOLDER
  ========================================== */

  const reviewsContainer = document.getElementById('google-reviews');

  if (reviewsContainer) {

    console.log(
      'Google Reviews section ready for API integration.'
    );

  }

});

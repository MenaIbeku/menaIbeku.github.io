
/* ==========================================
   MENA IBEKU — PERSONAL PORTFOLIO
   JAVASCRIPT INTERACTIONS
========================================== */

// Check the user's motion preferences.
const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;


/* ==========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   2. MOBILE NAVIGATION
========================================== */

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');

if (toggle && links) {

  // Open or close the navigation menu.
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');

    toggle.setAttribute(
      'aria-expanded',
      String(isOpen)
    );

    toggle.textContent = isOpen ? '×' : '☰';
  });

  // Close the menu when a link is selected.
  links.querySelectorAll('a').forEach((link) => {

    link.addEventListener('click', () => {
      links.classList.remove('open');

      toggle.setAttribute(
        'aria-expanded',
        'false'
      );

      toggle.textContent = '☰';
    });

  });

  // Close the menu when Escape is pressed.
  document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape') {
      links.classList.remove('open');

      toggle.setAttribute(
        'aria-expanded',
        'false'
      );

      toggle.textContent = '☰';
    }

  });

}


/* ==========================================
   3. SCROLL REVEAL ANIMATIONS
========================================== */

const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && !reducedMotion) {

  const observer = new IntersectionObserver(
    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          // Animate each element only once.
          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.09
    }
  );

  revealItems.forEach((element) => {
    observer.observe(element);
  });

} else {

  // Display elements immediately when motion is reduced.
  revealItems.forEach((element) => {
    element.classList.add('visible');
  });

}


/* ==========================================
   4. CURSOR GLOW
========================================== */

if (!reducedMotion) {

  const glow = document.querySelector('.cursor-glow');

  if (glow) {

    window.addEventListener(
      'pointermove',
      (event) => {

        glow.style.left = event.clientX + 'px';
        glow.style.top = event.clientY + 'px';

      },
      {
        passive: true
      }
    );

  }

}


/* ==========================================
   5. ANIMATED STAR BACKGROUND
========================================== */

const canvas = document.getElementById('stars');

if (canvas) {

  const ctx = canvas.getContext('2d');

  if (ctx) {

    let dots = [];
    let width = 0;
    let height = 0;

    /* --------------------------------------
       5.1 RESIZE CANVAS
    -------------------------------------- */

    function resize() {

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';

      ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
      );

      // Generate a responsive number of stars.
      const starCount = Math.min(
        95,
        Math.floor((width * height) / 13000)
      );

      dots = Array.from(
        { length: starCount },
        () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.3 + 0.25,
          alpha: Math.random() * 0.35 + 0.1,
          velocity: Math.random() * 0.15 + 0.04
        })
      );

      // Draw static stars for reduced-motion users.
      if (reducedMotion) {
        drawStars(false);
      }

    }


    /* --------------------------------------
       5.2 DRAW STARS
    -------------------------------------- */

    function drawStars(animate = true) {

      ctx.clearRect(0, 0, width, height);

      for (const star of dots) {

        ctx.beginPath();

        ctx.arc(
          star.x,
          star.y,
          star.r,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(132, 201, 220, ${star.alpha})`;

        ctx.fill();

        if (animate) {

          // Slowly move stars upward.
          star.y -= star.velocity;

          // Wrap stars back to the bottom.
          if (star.y < 0) {
            star.y = height;
          }

        }

      }

    }


    /* --------------------------------------
       5.3 ANIMATION LOOP
    -------------------------------------- */

    function frame() {

      drawStars(true);

      requestAnimationFrame(frame);

    }


    /* --------------------------------------
       5.4 INITIALIZATION
    -------------------------------------- */

    resize();

    window.addEventListener(
      'resize',
      resize,
      {
        passive: true
      }
    );

    if (!reducedMotion) {
      requestAnimationFrame(frame);
    }

  }

}

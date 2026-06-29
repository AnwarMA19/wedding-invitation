/**
 * Wedding Invitation Script
 * Abdul Muthalief & Ashika | 05 July 2026
 * All animations, interactions, and logic
 */

'use strict';

// ─── Wait for config & DOM ────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const cfg = window.WEDDING_CONFIG || {};

  // ── Init all modules ──────────────────────────────────
  initParticles();
  initTapToOpen();
  initScrollReveal();
  initCountdown(cfg);
  initScratchCard();
  initGallery(cfg);
  initLightbox();
  applyConfig(cfg);
});

/* ══════════════════════════════════════════════════════════
   CONFIG APPLY
   ══════════════════════════════════════════════════════════ */
function applyConfig(cfg) {
  // Update CSS variables from config
  if (cfg.colors) {
    const root = document.documentElement;
    const c = cfg.colors;
    if (c.gold) root.style.setProperty('--gold', c.gold);
    if (c.goldLight) root.style.setProperty('--gold-light', c.goldLight);
    if (c.ivory) root.style.setProperty('--ivory', c.ivory);
    if (c.charcoal) root.style.setProperty('--charcoal', c.charcoal);
  }
}

/* ══════════════════════════════════════════════════════════
   GOLD PARTICLES
   ══════════════════════════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animId;
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Reduce particles on mobile for performance
  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
  const PARTICLE_COUNT = isMobile ? 40 : 70;

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 1.8 + 0.4;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = -Math.random() * 0.4 - 0.1;
      this.opacity = Math.random() * 0.6 + 0.1;
      this.twinkleSpeed = Math.random() * 0.015 + 0.005;
      this.twinkleOffset = Math.random() * Math.PI * 2;
      this.life = 1;
      this.decay = Math.random() * 0.002 + 0.0005;
      this.isGold = Math.random() > 0.3;
    }
    update(t) {
      this.x += this.speedX;
      this.y += this.speedY;
      this.life -= this.decay;
      this.currentOpacity = this.opacity * this.life * (0.6 + 0.4 * Math.sin(t * this.twinkleSpeed + this.twinkleOffset));
      if (this.life <= 0 || this.y < -10) this.reset();
    }
    draw(ctx) {
      const gold = this.isGold ? `rgba(212,175,55,${this.currentOpacity})` : `rgba(255,245,180,${this.currentOpacity * 0.7})`;
      ctx.beginPath();
      if (this.size > 1.2) {
        // Star shape for larger particles
        drawStar(ctx, this.x, this.y, this.size * 1.5, this.size * 0.6, 4);
        ctx.fillStyle = gold;
        ctx.fill();
      } else {
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = gold;
        ctx.fill();
      }
    }
  }

  function drawStar(ctx, cx, cy, outerR, innerR, points) {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const angle = (i * Math.PI) / points - Math.PI / 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = new Particle();
    p.y = Math.random() * H; // Distribute initially
    particles.push(p);
  }

  let t = 0;
  let lastTime = 0;

  function animate(timestamp) {
    const delta = timestamp - lastTime;
    if (delta < 16) { // Cap at ~60fps
      animId = requestAnimationFrame(animate);
      return;
    }
    lastTime = timestamp;

    ctx.clearRect(0, 0, W, H);
    t++;
    particles.forEach(p => {
      p.update(t);
      p.draw(ctx);
    });
    animId = requestAnimationFrame(animate);
  }

  animId = requestAnimationFrame(animate);

  // Pause when hero is not visible
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animId = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(animId);
    }
  }, { threshold: 0.1 });

  const hero = document.getElementById('hero');
  if (hero) observer.observe(hero);
}

/* ══════════════════════════════════════════════════════════
   TAP TO OPEN
   ══════════════════════════════════════════════════════════ */
function initTapToOpen() {
  const btn = document.getElementById('tapToOpen');
  const mainContent = document.getElementById('mainContent');
  const scrollIndicator = document.getElementById('scrollIndicator');
  if (!btn || !mainContent) return;

  // Create transition overlay
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  document.body.appendChild(overlay);

  btn.addEventListener('click', openInvitation);
  btn.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitation();
    }
  });

  function openInvitation() {
    btn.disabled = true;

    // Phase 1: Flash overlay
    overlay.classList.add('active');

    setTimeout(() => {
      // Phase 2: Reveal main content
      mainContent.classList.add('open');

      // Phase 3: Fade overlay out
      setTimeout(() => {
        overlay.classList.remove('active');

        // Phase 4: Show scroll indicator
        if (scrollIndicator) {
          scrollIndicator.classList.add('visible');
        }

        // Phase 5: Smooth scroll to invitation
        const inviteSection = document.getElementById('invitation');
        if (inviteSection) {
          inviteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        // Trigger reveal animations
        triggerReveal();

      }, 300);
    }, 400);
  }
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL
   ══════════════════════════════════════════════════════════ */
function triggerReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach((el, i) => {
    // Stagger siblings
    const siblings = el.parentElement?.querySelectorAll('.reveal');
    if (siblings) {
      siblings.forEach((sib, j) => {
        sib.dataset.delay = j * 80;
      });
    }
    observer.observe(el);
  });
}

function initScrollReveal() {
  // Will be called after open, but keep a fallback
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  reveals.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════════════
   COUNTDOWN TIMER
   ══════════════════════════════════════════════════════════ */
function initCountdown(cfg) {
  const daysEl = document.getElementById('cdDays');
  const hoursEl = document.getElementById('cdHours');
  const minsEl = document.getElementById('cdMinutes');
  const secsEl = document.getElementById('cdSeconds');

  if (!daysEl) return;

  const targetDate = cfg?.wedding?.isoDateTime
    ? new Date(cfg.wedding.isoDateTime)
    : new Date('2026-07-05T11:00:00');

  function pad(n) {
    return String(Math.max(0, n)).padStart(2, '0');
  }

  function prevVal(el) {
    return el.textContent;
  }

  function animateNumber(el, newVal) {
    if (prevVal(el) === newVal) return;
    el.style.transform = 'translateY(-8px)';
    el.style.opacity = '0.3';
    el.style.transition = 'transform 0.2s ease, opacity 0.2s ease';

    setTimeout(() => {
      el.textContent = newVal;
      el.style.transform = 'translateY(4px)';
      setTimeout(() => {
        el.style.transform = 'translateY(0)';
        el.style.opacity = '1';
        el.style.transition = 'transform 0.15s ease, opacity 0.15s ease';
      }, 50);
    }, 200);
  }

  function tick() {
    const now = new Date().getTime();
    const diff = targetDate.getTime() - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minsEl.textContent = '00';
      secsEl.textContent = '00';

      const cdSection = document.querySelector('.countdown-header .section-subtitle');
      if (cdSection) cdSection.textContent = 'Today is the blessed day! Masha\'Allah!';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);

    animateNumber(daysEl, pad(days));
    animateNumber(hoursEl, pad(hours));
    animateNumber(minsEl, pad(mins));
    animateNumber(secsEl, pad(secs));
  }

  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════════════════════════
   SCRATCH CARD
   ══════════════════════════════════════════════════════════ */
function initScratchCard() {
  const canvas = document.getElementById('scratchCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const container = canvas.parentElement;
  const petalsContainer = document.getElementById('petalsContainer');

  let isScratching = false;
  let totalPixels = canvas.width * canvas.height;
  let revealTriggered = false;
  const REVEAL_THRESHOLD = 0.45; // 45% scratched reveals

  // Draw the scratch surface
  function drawScratchLayer() {
    // Dark golden gradient cover
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#2A2010');
    gradient.addColorStop(0.3, '#3A3020');
    gradient.addColorStop(0.6, '#2A2010');
    gradient.addColorStop(1, '#1A1008');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gold shimmer lines
    ctx.strokeStyle = 'rgba(212,175,55,0.12)';
    ctx.lineWidth = 1;
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }

    // Instruction text
    ctx.fillStyle = 'rgba(212,175,55,0.55)';
    ctx.font = '600 13px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✦  SCRATCH HERE  ✦', canvas.width / 2, canvas.height / 2 - 18);

    ctx.fillStyle = 'rgba(212,175,55,0.35)';
    ctx.font = '300 11px Poppins, sans-serif';
    ctx.fillText('To reveal a surprise', canvas.width / 2, canvas.height / 2 + 10);

    // Gold border
    ctx.strokeStyle = 'rgba(212,175,55,0.3)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

    // Corner ornaments
    const ornSize = 16;
    const corners = [[12, 12], [canvas.width - 12, 12], [12, canvas.height - 12], [canvas.width - 12, canvas.height - 12]];
    ctx.fillStyle = 'rgba(212,175,55,0.4)';
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  drawScratchLayer();

  // Set composite mode for erasing
  ctx.globalCompositeOperation = 'destination-out';

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  function scratch(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.fill();
    checkReveal();
  }

  function checkReveal() {
    if (revealTriggered) return;

    // Sample pixels to check transparency
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    const data = imageData.data;
    // Sample every 4th pixel for performance
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) transparent++;
    }
    const sampled = data.length / 16;
    const ratio = transparent / sampled;

    if (ratio > REVEAL_THRESHOLD) {
      revealTriggered = true;
      revealCard();
    }
  }

  function revealCard() {
    // Fade out the canvas
    canvas.style.transition = 'opacity 0.8s ease';
    canvas.style.opacity = '0';

    setTimeout(() => {
      canvas.style.display = 'none';
      // Announce for screen readers
      canvas.setAttribute('aria-label', 'Wedding date revealed: Sunday 05 July 2026 at 11:00 AM at PAS Mahal, Karaikal');
    }, 800);

    // Burst petals
    setTimeout(() => {
      burstPetals(petalsContainer);
    }, 400);
  }

  // Mouse events
  canvas.addEventListener('mousedown', e => { isScratching = true; const pos = getPos(e); scratch(pos.x, pos.y); });
  canvas.addEventListener('mousemove', e => { if (isScratching) { const pos = getPos(e); scratch(pos.x, pos.y); } });
  canvas.addEventListener('mouseup', () => { isScratching = false; });
  canvas.addEventListener('mouseleave', () => { isScratching = false; });

  // Touch events
  canvas.addEventListener('touchstart', e => { e.preventDefault(); isScratching = true; const pos = getPos(e); scratch(pos.x, pos.y); }, { passive: false });
  canvas.addEventListener('touchmove', e => { e.preventDefault(); if (isScratching) { const pos = getPos(e); scratch(pos.x, pos.y); } }, { passive: false });
  canvas.addEventListener('touchend', () => { isScratching = false; });

  // Keyboard support
  canvas.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!revealTriggered) {
        revealTriggered = true;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        revealCard();
      }
    }
  });
}

/* ══════════════════════════════════════════════════════════
   PETAL BURST
   ══════════════════════════════════════════════════════════ */
function burstPetals(container) {
  if (!container) return;

  const petalColors = [
    '#D4AF37', '#F0D060', '#FAEBD7', '#FFE4B5',
    '#F5E17A', '#FFF8DC', '#FFFFFF', '#F5DEB3',
    '#EEE8AA', '#DAA520'
  ];

  const TOTAL_PETALS = 60;

  for (let i = 0; i < TOTAL_PETALS; i++) {
    setTimeout(() => {
      const petal = document.createElement('div');
      petal.className = 'petal';

      const color = petalColors[Math.floor(Math.random() * petalColors.length)];
      const left = 20 + Math.random() * 60; // percent
      const size = 8 + Math.random() * 10;
      const duration = 1.8 + Math.random() * 1.5;
      const drift = (Math.random() - 0.5) * 200;
      const delay = Math.random() * 0.3;
      const rotate = Math.random() * 360;

      petal.style.cssText = `
        left: ${left}%;
        top: 40%;
        width: ${size}px;
        height: ${size * 0.7}px;
        background: ${color};
        border-radius: 50% 0 50% 0;
        opacity: 1;
        animation-duration: ${duration}s;
        animation-delay: ${delay}s;
        --drift: ${drift}px;
        transform: rotate(${rotate}deg);
        box-shadow: 0 1px 4px rgba(0,0,0,0.1);
      `;

      container.appendChild(petal);

      // Remove petal after animation
      setTimeout(() => {
        petal.remove();
      }, (duration + delay + 0.5) * 1000);
    }, i * 30);
  }
}

/* ══════════════════════════════════════════════════════════
   GALLERY
   ══════════════════════════════════════════════════════════ */
function initGallery(cfg) {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  const images = cfg?.gallery || [
    { src: 'assets/images/gallery-1.jpg', alt: 'Wedding decoration' },
    { src: 'assets/images/gallery-2.jpg', alt: 'Floral arrangement' },
    { src: 'assets/images/gallery-3.jpg', alt: 'Venue ambiance' },
    { src: 'assets/images/gallery-4.jpg', alt: 'Decorative detail' },
    { src: 'assets/images/gallery-5.jpg', alt: 'Elegant setup' },
    { src: 'assets/images/gallery-6.jpg', alt: 'Wedding details' }
  ];

  images.forEach((img, index) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.setAttribute('role', 'listitem');
    item.setAttribute('tabindex', '0');
    item.setAttribute('data-index', index);
    item.setAttribute('aria-label', `Open ${img.alt} in viewer`);

    // Try to load image; show placeholder if missing
    const image = document.createElement('img');
    image.alt = img.alt;
    image.loading = 'lazy';
    image.decoding = 'async';

    image.onerror = () => {
      item.innerHTML = `
        <div class="gallery-placeholder">
          ${galleryIconSVG()}
          <span>Add Photo</span>
        </div>`;
    };

    image.src = img.src;

    const overlay = document.createElement('div');
    overlay.className = 'gallery-item-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    item.appendChild(image);
    item.appendChild(overlay);
    grid.appendChild(item);

    // Click / keyboard to open lightbox
    item.addEventListener('click', () => openLightbox(index, images));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index, images);
      }
    });
  });
}

function galleryIconSVG() {
  return `<svg viewBox="0 0 40 40" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="8" width="32" height="24" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="14" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/>
    <path d="M4 26 L12 19 L19 25 L27 17 L36 26" fill="none" stroke="currentColor" stroke-width="1.5"/>
  </svg>`;
}

/* ══════════════════════════════════════════════════════════
   LIGHTBOX
   ══════════════════════════════════════════════════════════ */
let lightboxImages = [];
let lightboxIndex = 0;

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const img = document.getElementById('lightboxImg');

  if (!lightbox) return;

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', () => navLightbox(-1));
  nextBtn?.addEventListener('click', () => navLightbox(1));

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navLightbox(-1);
      if (e.key === 'ArrowRight') navLightbox(1);
    }
  });
}

function openLightbox(index, images) {
  lightboxImages = images;
  lightboxIndex = index;
  showLightboxImage();

  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightboxClose')?.focus();
  }
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
}

function navLightbox(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  showLightboxImage();
}

function showLightboxImage() {
  const img = document.getElementById('lightboxImg');
  const item = lightboxImages[lightboxIndex];
  if (img && item) {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.96)';
    img.style.transition = 'opacity 0.3s ease, transform 0.3s ease';

    setTimeout(() => {
      img.src = item.src;
      img.alt = item.alt;
      img.style.opacity = '1';
      img.style.transform = 'scale(1)';
    }, 150);
  }
}

/* ══════════════════════════════════════════════════════════
   SMOOTH PARALLAX
   ══════════════════════════════════════════════════════════ */
(function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        if (scrollY < heroHeight) {
          const parallaxFactor = scrollY * 0.3;
          const heroContent = hero.querySelector('.hero-content');
          if (heroContent) {
            heroContent.style.transform = `translateY(${parallaxFactor}px)`;
            heroContent.style.opacity = Math.max(0, 1 - scrollY / (heroHeight * 0.7));
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
})();

/* ══════════════════════════════════════════════════════════
   SERVICE WORKER REGISTRATION (offline support)
   ══════════════════════════════════════════════════════════ */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      // SW optional — silently fail
    });
  });
}

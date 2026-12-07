// Mobile navigation
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.site-nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuButton.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
    menuButton.textContent = '☰';
  }));
}

// WhatsApp invitation sharing
const shareButton = document.getElementById('share-button');
if (shareButton) {
  shareButton.addEventListener('click', () => {
    const url = window.location.href;
    const message = `Nitesh & Mrunal warmly invite you to their wedding on Monday, 4 January 2027. Muhurat: 11:35 AM. Venue: Le Vivanta Banquets, Jupiter Hall, 6th Floor, Moregaon, 100 Feet Road, Manvelpada Road, Virar East. Wedding ceremony followed by lunch and reception. Invitation: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}


// Wedding countdown: 4 January 2027, 11:35 AM India Standard Time.
(() => {
  const target = new Date('2027-01-04T11:35:00+05:30').getTime();
  const ids = {
    days: document.getElementById('count-days'),
    hours: document.getElementById('count-hours'),
    minutes: document.getElementById('count-minutes'),
    seconds: document.getElementById('count-seconds')
  };
  if (!ids.days || !ids.hours || !ids.minutes || !ids.seconds) return;
  const update = () => {
    let remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000);
    remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000);
    remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);
    ids.days.textContent = String(days);
    ids.hours.textContent = String(hours).padStart(2, '0');
    ids.minutes.textContent = String(minutes).padStart(2, '0');
    ids.seconds.textContent = String(seconds).padStart(2, '0');
  };
  update();
  window.setInterval(update, 1000);
})();


// Elegant entrance reveals as guests scroll through the invitation.
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const revealTargets = [
    '.invitation > .section-overline',
    '.invitation > h2',
    '.names-panel',
    '.invitation-portrait',
    '.wedding-details',
    '.venue-section > .section-overline',
    '.venue-section > h2',
    '.venue-card',
    '.map-wrap',
    '.countdown-section',
    '.closing'
  ];

  const elements = revealTargets.flatMap(selector => Array.from(document.querySelectorAll(selector)));
  elements.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    if (index % 4 === 1) element.classList.add('delay-1');
    if (index % 4 === 2) element.classList.add('delay-2');
    if (index % 4 === 3) element.classList.add('delay-3');
  });

  document.body.classList.add('motion-ready');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -35px 0px' });
    elements.forEach(element => observer.observe(element));
  } else {
    elements.forEach(element => element.classList.add('is-visible'));
  }
})();

// Small gold sparkle accents when guests tap the invitation's main action.
(() => {
  const trigger = document.querySelector('.scroll-link');
  if (!trigger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  trigger.addEventListener('click', () => {
    const frame = document.querySelector('.cover-frame');
    if (!frame) return;
    for (let i = 0; i < 9; i++) {
      const sparkle = document.createElement('span');
      sparkle.className = 'tap-sparkle';
      sparkle.setAttribute('aria-hidden', 'true');
      sparkle.style.setProperty('--sparkle-angle', `${i * 40}deg`);
      frame.appendChild(sparkle);
      window.setTimeout(() => sparkle.remove(), 900);
    }
  });
})();



// Ceremonial double-door reveal.
(() => {
  const screen = document.getElementById('opening-screen');
  const openButton = document.getElementById('open-invitation');
  if (!screen || !openButton) return;

  const openInvitation = () => {
    if (screen.classList.contains('is-opening') || screen.classList.contains('is-open')) return;
    screen.classList.add('is-opening');
    document.body.classList.remove('invitation-locked');
    window.setTimeout(() => {
      screen.classList.add('is-open');
      screen.setAttribute('aria-hidden', 'true');
    }, 1950);
  };

  openButton.addEventListener('click', openInvitation);
})();

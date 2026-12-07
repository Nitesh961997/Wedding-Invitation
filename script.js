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

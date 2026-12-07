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

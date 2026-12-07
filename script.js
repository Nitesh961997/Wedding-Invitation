// Wedding ceremony begins on 4 January 2027 at 11:35 AM (India local time).
// The browser interprets this as the visitor's local time. Most guests are expected in India.
const weddingDate = new Date(2027, 0, 4, 11, 35, 0);

function updateCountdown() {
  const now = new Date();
  const distance = weddingDate.getTime() - now.getTime();
  const note = document.getElementById("countdown-note");
  const ids = ["days", "hours", "minutes", "seconds"];

  if (distance <= 0) {
    ids.forEach(id => {
      const node = document.getElementById(id);
      if (node) node.textContent = "00";
    });
    if (note) note.textContent = "The wedding celebrations begin today. We look forward to welcoming you!";
    return;
  }

  const values = {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance % 86400000) / 3600000),
    minutes: Math.floor((distance % 3600000) / 60000),
    seconds: Math.floor((distance % 60000) / 1000)
  };
  Object.entries(values).forEach(([id, value]) => {
    const node = document.getElementById(id);
    if (node) node.textContent = id === "days" ? String(value) : String(value).padStart(2, "0");
  });
}
updateCountdown();
window.setInterval(updateCountdown, 1000);

// WhatsApp sharing: include date, ceremony time, venue and the current public page URL.
const shareButton = document.getElementById("share-button");
if (shareButton) {
  shareButton.addEventListener("click", () => {
    const pageUrl = window.location.href;
    const message = `With the blessings of our families, we invite you to Nitesh & Mrunal's wedding on Monday, 4 January 2027 at 11:35 AM. Venue: Jupyter Hall, Le Vivanta, Virar East. The ceremony will be followed by lunch and reception. View the invitation: ${pageUrl}`;
    const shareUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  });
}

// Accessible mobile navigation.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// Scroll reveals. If reduced motion is preferred or observer is unavailable, show content immediately.
const revealSections = document.querySelectorAll(".reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealSections.forEach(section => revealObserver.observe(section));
} else {
  revealSections.forEach(section => section.classList.add("is-visible"));
}

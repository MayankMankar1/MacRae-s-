// ---------- Scroll reveal ----------
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);
revealEls.forEach((el) => revealObserver.observe(el));

// ---------- Live demo ----------
const QUOTES = [
  { text: 'A dream doesn\u2019t need permission, only the will to keep rowing.', speaker: 'The Captain' },
  { text: 'A blade means nothing without a reason worth swinging it for.', speaker: 'The Swordsman' },
  { text: 'The sea doesn\u2019t owe you calm water. It only owes you a horizon.', speaker: 'The Navigator' },
  { text: 'People are forgotten twice: when they die, and when no one keeps their promise.', speaker: 'The Doctor' },
];

const demoStage = document.getElementById('demoStage');
const hatOverlay = document.getElementById('demoHat');
const quoteCard = document.getElementById('demoQuote');
const companion = document.getElementById('demoCompanion');

function playDemoHat() {
  hatOverlay.classList.remove('gl-in', 'gl-play');
  void hatOverlay.offsetWidth; // restart animation
  hatOverlay.classList.add('gl-in', 'gl-play');
  setTimeout(() => hatOverlay.classList.remove('gl-in', 'gl-play'), 1100);
}

function playDemoQuote() {
  const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  quoteCard.querySelector('.text').textContent = `\u201C${q.text}\u201D`;
  quoteCard.querySelector('.speaker').textContent = `\u2014 ${q.speaker}`;
  quoteCard.classList.remove('gl-in');
  void quoteCard.offsetWidth;
  quoteCard.classList.add('gl-in');
  clearTimeout(playDemoQuote._t);
  playDemoQuote._t = setTimeout(() => quoteCard.classList.remove('gl-in'), 4000);
}

function playDemoCompanion() {
  companion.classList.remove('gl-in');
  void companion.offsetWidth;
  companion.classList.add('gl-in');
  clearTimeout(playDemoCompanion._t);
  playDemoCompanion._t = setTimeout(() => companion.classList.remove('gl-in'), 3200);
}

document.getElementById('btnHat')?.addEventListener('click', playDemoHat);
document.getElementById('btnQuote')?.addEventListener('click', playDemoQuote);
document.getElementById('btnCompanion')?.addEventListener('click', playDemoCompanion);

// Auto-play a small intro sequence once the demo scrolls into view.
let autoPlayed = false;
const demoObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !autoPlayed) {
      autoPlayed = true;
      playDemoHat();
      setTimeout(playDemoQuote, 700);
      setTimeout(playDemoCompanion, 1400);
    }
  });
}, { threshold: 0.4 });
if (demoStage) demoObserver.observe(demoStage);

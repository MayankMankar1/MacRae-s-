const CREW = [
  { name: 'The Captain', mono: 'C', colors: ['#E4572E', '#B33A3A'], quote: 'A dream doesn\u2019t need permission, only the will to keep rowing.' },
  { name: 'The Swordsman', mono: 'S', colors: ['#2F6F4E', '#1F4B36'], quote: 'A blade means nothing without a reason worth swinging it for.' },
  { name: 'The Navigator', mono: 'N', colors: ['#2E7DAF', '#1D4E6E'], quote: 'The sea doesn\u2019t owe you calm water. It only owes you a horizon.' },
  { name: 'The Sniper', mono: 'Sn', colors: ['#C9A227', '#8A6A26'], quote: 'Courage isn\u2019t the absence of shaking hands, it\u2019s pulling the trigger anyway.' },
  { name: 'The Cook', mono: 'Ck', colors: ['#3C3C3C', '#1A1A1A'], quote: 'A meal made for someone you love is never just a meal.' },
  { name: 'The Doctor', mono: 'D', colors: ['#7C4FA0', '#4E2E6E'], quote: 'People are forgotten twice: when they die, and when no one keeps their promise.' },
  { name: 'The Archaeologist', mono: 'A', colors: ['#8B5E34', '#5A3A1E'], quote: 'History doesn\u2019t stay buried, it waits for someone willing to dig.' },
  { name: 'The Shipwright', mono: 'Sh', colors: ['#1E88A8', '#0B2545'], quote: 'A ship isn\u2019t wood and nails, it\u2019s every hand that\u2019s repaired it.' },
];

const grid = document.getElementById('charGrid');
if (grid) {
  grid.innerHTML = CREW.map(
    (c) => `
    <div class="char-card reveal">
      <div class="char-emblem" style="background: linear-gradient(135deg, ${c.colors[0]}, ${c.colors[1]})">${c.mono}</div>
      <div class="char-name">${c.name}</div>
      <div class="char-quote">&ldquo;${c.quote}&rdquo;</div>
    </div>`,
  ).join('');

  // Newly-injected cards need their own observer since the page-load one already ran.
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('is-visible')),
    { threshold: 0.15 },
  );
  grid.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ambient floating particles
(function particles(){
  const canvas = document.getElementById('particles');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let width, height, dpr;
  let particlesList = [];

  const COLORS = [
    { r: 212, g: 160, b: 23 },  // gold
    { r: 240, g: 193, b: 75 },  // gold light
    { r: 59, g: 155, b: 240 },  // blue
  ];

  function resize(){
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle(){
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    return {
      x: Math.random() * width,
      y: height + Math.random() * 100,
      r: 0.6 + Math.random() * 1.8,
      speed: 0.15 + Math.random() * 0.35,
      drift: (Math.random() - 0.5) * 0.3,
      alpha: 0.15 + Math.random() * 0.4,
      color,
      twinkle: Math.random() * Math.PI * 2,
    };
  }

  function init(){
    resize();
    const count = Math.min(48, Math.floor((width * height) / 24000));
    particlesList = Array.from({ length: count }, () => {
      const p = makeParticle();
      p.y = Math.random() * height;
      return p;
    });
  }

  function tick(){
    ctx.clearRect(0, 0, width, height);

    for (const p of particlesList){
      p.y -= p.speed;
      p.x += p.drift;
      p.twinkle += 0.02;

      if (p.y < -10){
        Object.assign(p, makeParticle());
        p.y = height + 10;
      }

      const twinkleAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.twinkle));
      const { r, g, b } = p.color;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${twinkleAlpha})`;
      ctx.shadowColor = `rgba(${r},${g},${b},${twinkleAlpha})`;
      ctx.shadowBlur = 6;
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  init();
  requestAnimationFrame(tick);
})();

// Cursor-following ambient glow
(function cursorGlow(){
  const el = document.getElementById('cursor-glow');
  if (!el || prefersReducedMotion || window.matchMedia('(pointer: coarse)').matches) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let curX = targetX;
  let curY = targetY;
  let active = false;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!active){
      active = true;
      el.classList.add('active');
    }
  });

  function animate(){
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;
    el.style.transform = `translate(${curX}px, ${curY}px)`;
    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();

// Waitlist form
const form = document.getElementById('waitlist-form');
const emailInput = document.getElementById('waitlist-email');
const note = document.getElementById('form-note');

function isValidEmail(value){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value.trim();

  if (!isValidEmail(email)){
    note.textContent = 'Please enter a valid email address.';
    note.className = 'form-note error';
    return;
  }

  // TODO: wire this up to your email provider (Mailchimp, ConvertKit, a
  // serverless function, etc). For now we just confirm locally.
  note.textContent = "You're on the list. We'll be in touch soon.";
  note.className = 'form-note success';
  form.reset();
});

// ============ PAGE ROUTING ============
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) { page.classList.add('active'); window.scrollTo(0, 0); }
  const nav = document.getElementById('nav-' + id);
  if (nav) nav.classList.add('active');
  document.getElementById('nav-links').classList.remove('open');
}

// ============ NAV TOGGLE ============
function toggleNav(btn) {
  const nl = document.getElementById('nav-links');
  const open = nl.classList.toggle('open');
  btn.setAttribute('aria-expanded', open);
}

// ============ PHOTO UPLOADS ============
function triggerUpload(id) {
  const el = document.getElementById(id + '-file');
  if (el) el.click();
}

function handleUpload(id, input, type) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    const wrap = document.getElementById(id + '-wrap');
    if (!wrap) return;

    // Remove existing img if any
    const old = wrap.querySelector('img');
    if (old) old.remove();

    // Hide initials
    const initials = wrap.querySelector('.member-initials, .support-initials');
    if (initials) initials.style.display = 'none';

    // Insert image
    const img = document.createElement('img');
    img.src = e.target.result;
    img.alt = 'Team member headshot';
    img.style.cssText = 'width:100%;height:100%;object-fit:cover;object-position:top center;position:absolute;inset:0;z-index:1;image-rendering:auto';
    const overlay = wrap.querySelector('.member-photo-overlay, .support-photo-overlay');
    wrap.insertBefore(img, overlay);

    // Update btn
    const btn = wrap.querySelector('.member-add-photo, .support-add');
    if (btn) btn.textContent = '✓ UPDATE';
  };
  reader.readAsDataURL(file);
}

// ============ FILTER ============
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const show = (id, vis) => {
    const el = document.getElementById(id);
    if (el) el.style.display = vis ? '' : 'none';
  };
  show('cat-game',    cat === 'all' || cat === 'game');
  show('cat-app',     cat === 'all' || cat === 'app');
  show('cat-service', cat === 'all' || cat === 'service');
}

// ============ FLOATING PIXEL SPRITES ============
(function spawnSprites() {
  const container = document.getElementById('sprites');
  if (!container) return;
  function spawn() {
    const colors = ['var(--green)','var(--cyan)','var(--coral)'];
    const s = document.createElement('div');
    s.className = 'pixel-sprite';
    s.setAttribute('aria-hidden', 'true');
    s.style.cssText = `
      left:${Math.random()*100}%;
      bottom:${Math.random()*30}%;
      width:${[4,6,8][Math.floor(Math.random()*3)]}px;
      height:${[4,6,8][Math.floor(Math.random()*3)]}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-delay:${Math.random()*5}s;
      animation-duration:${4+Math.random()*5}s;
      position:fixed;
      z-index:1;
      pointer-events:none;
    `;
    container.appendChild(s);
    setTimeout(() => s.remove(), 9000);
  }
  setInterval(spawn, 800);
})();

// ============ GAME CARD KEYBOARD ============
document.querySelectorAll('.game-card[tabindex]').forEach(card => {
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showPage('products'); }
  });
});

// Logo image fallback — if file can't load in browser context, hide it gracefully
document.getElementById('logo-img').addEventListener('error', function() {
  this.style.display = 'none';
  document.querySelector('.hero-pre').textContent = '▶ 2110 SANCTUARY STUDIOS';
});
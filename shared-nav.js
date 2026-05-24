// shared-nav.js – injects the navbar into every page

const NAV_HTML = `
<nav class="navbar navbar-expand-lg">
  <div class="container" style="max-width:1140px;display:flex;align-items:center;justify-content:space-between;width:100%;">
    <a class="navbar-brand" href="index.html">🍕 Foodie<span>Express</span></a>

    <button class="navbar-toggler" onclick="toggleNav()" aria-label="Toggle menu"
      style="background:transparent;border:2px solid rgba(255,255,255,.35);border-radius:8px;padding:.4rem .6rem;cursor:pointer;">
      <span style="display:block;width:20px;height:2px;background:#fff;margin:4px 0;"></span>
      <span style="display:block;width:20px;height:2px;background:#fff;margin:4px 0;"></span>
      <span style="display:block;width:20px;height:2px;background:#fff;margin:4px 0;"></span>
    </button>

    <div id="navLinks" style="display:flex;gap:.3rem;align-items:center;flex-wrap:wrap;" class="nav-collapse">
      <a class="nav-link" href="index.html">Home</a>
      <a class="nav-link" href="menu.html">Menu</a>
      <a class="nav-link" href="interactive-menu.html">Interactive Menu</a>
      <a class="nav-link" href="hoisting-demo.html">System Demo</a>
      <a class="nav-link nav-cta" href="login.html">Login</a>
    </div>
  </div>
</nav>

<style>
  @media(max-width:768px){
    .nav-collapse { display:none !important; flex-direction:column; width:100%; padding:.5rem 0; }
    .nav-collapse.open { display:flex !important; }
  }
</style>
`;

document.addEventListener('DOMContentLoaded', () => {
  const placeholder = document.getElementById('navbar-placeholder');
  if (placeholder) placeholder.outerHTML = NAV_HTML;

  // Highlight active link
  const links = document.querySelectorAll('.nav-link');
  links.forEach(l => {
    if (l.href === location.href || location.pathname.endsWith(l.getAttribute('href'))) {
      l.classList.add('active');
    }
  });
});

function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* Dynamic Navigation Controller
   Switches navbar context based on current page (B2B / B2C / Gateway). */
(function () {
  const PAGE = document.body.dataset.page || 'gateway';

  const NAV_CONFIG = {
    gateway: {
      brand: `<img class="nav__logo" src="assets/images/wm-logo-icon.png" alt="WarmManHeating logo"><span class="nav__brand-text"><strong>WarmManHeating</strong><span class="sep">|</span><span class="sub">霍曼人智能供暖 · 无锡霍曼智能环境科技有限公司</span></span>`,
      links: [
        { text: 'B2B 工业枢纽', href: 'b2b-tech.html' },
        { text: '柔性供暖方案', href: 'b2b-bedding.html' },
        { text: 'B2C 宠物科技', href: 'b2c-pet.html' },
        { text: '联系我们',     href: 'contact.html' },
      ]
    },
    b2b: {
      brand: `<img class="nav__logo" src="assets/images/wm-logo-icon.png" alt="WarmManHeating logo"><span class="nav__brand-text"><strong>WarmManHeating</strong><span class="sep">|</span><span class="sub">霍曼人智能供暖 · B2B 工业供应链中枢</span></span>`,
      links: [
        { text: '技术源头与交付',  href: 'b2b-tech.html',      key: 'tech' },
        { text: '柔性供暖方案',    href: 'b2b-bedding.html',   key: 'bedding' },
        { text: '申请技术体验盒',  href: 'contact.html#b2b',   key: 'partner' },
      ]
    },
    b2c: {
      brand: `<img class="nav__logo" src="assets/images/wm-logo-icon.png" alt="WarmManHeating logo"><span class="nav__brand-text"><strong>WarmManHeating</strong><span class="sep">|</span><span class="sub">霍曼人智能供暖 · 智能宠物温控生活馆</span></span>`,
      links: [
        { text: '智能宠物科技',    href: 'b2c-pet.html',       key: 'pet' },
        { text: '城市合伙人申请',  href: 'contact.html#b2c',   key: 'partner' },
      ]
    },
    contact: {
      brand: `<img class="nav__logo" src="assets/images/wm-logo-icon.png" alt="WarmManHeating logo"><span class="nav__brand-text"><strong>WarmManHeating</strong><span class="sep">|</span><span class="sub">霍曼人智能供暖 · 客户行动中心</span></span>`,
      links: [
        { text: '返回 B2B 枢纽',  href: 'b2b-tech.html' },
        { text: '返回 B2C 生活馆', href: 'b2c-pet.html' },
        { text: '主页',            href: 'index.html' },
      ]
    }
  };

  function renderNav() {
    const conf = NAV_CONFIG[PAGE] || NAV_CONFIG.gateway;
    const brand = document.querySelector('.nav__brand');
    const linksWrap = document.querySelector('.nav__links');
    if (brand) brand.innerHTML = conf.brand;
    if (linksWrap) {
      const activeKey = document.body.dataset.navKey;
      const linksHtml = conf.links.map(l => {
        const active = (l.key && l.key === activeKey) ? ' is-active' : '';
        return `<a class="nav__link${active}" href="${l.href}">${l.text}</a>`;
      }).join('');
      // keep lang switcher tail (rendered separately as sibling)
      linksWrap.innerHTML = linksHtml;
    }
  }

  /* Language toggle */
  function initLang() {
    document.querySelectorAll('.nav__lang button').forEach(b => {
      b.addEventListener('click', () => {
        if (window.setSiteLanguage) {
          window.setSiteLanguage(b.dataset.lang);
          return;
        }
        localStorage.setItem('wm_lang', b.dataset.lang);
        location.reload();
      });
    });
  }

  /* Toast helper (also used by forms) */
  window.showToast = function(title, msg) {
    let t = document.getElementById('global-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'global-toast'; t.className = 'toast';
      document.body.appendChild(t);
    }
    t.innerHTML = `<span class="ti">●</span><div><strong>${title}</strong><p>${msg}</p></div>`;
    requestAnimationFrame(() => t.classList.add('is-show'));
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('is-show'), 5000);
  };

  /* Fade-up observer */
  function initFade() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-in'); });
    }, { threshold: 0.18 });
    document.querySelectorAll('.fade-up').forEach(el => io.observe(el));
  }

  /* Counter animation */
  function initCounters() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting || e.target.dataset.done) return;
        e.target.dataset.done = '1';
        const target = parseFloat(e.target.dataset.target);
        const suffix = e.target.dataset.suffix || '';
        const decimals = parseInt(e.target.dataset.decimals || '0');
        let start = 0;
        const dur = 1600;
        const t0 = performance.now();
        function tick(now) {
          const p = Math.min(1, (now - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          const v = (start + (target - start) * eased);
          e.target.firstChild.nodeValue = v.toFixed(decimals);
          if (p < 1) requestAnimationFrame(tick);
        }
        // ensure first child text node exists
        if (e.target.firstChild?.nodeType !== 3) {
          e.target.prepend(document.createTextNode('0'));
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    document.querySelectorAll('[data-counter]').forEach(el => io.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    initLang();
    initFade();
    initCounters();
  });
})();

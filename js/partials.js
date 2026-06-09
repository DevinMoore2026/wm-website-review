/* Inject sticky nav + footer into every page. */
(function () {
  const navHTML = `
    <header class="nav">
      <div class="nav__brand"></div>
      <nav class="nav__links" aria-label="主导航"></nav>
      <div class="nav__lang" aria-label="语言切换">
        <button data-lang="zh" class="is-on">ZH</button>
        <span class="slash">/</span>
        <button data-lang="en">EN</button>
      </div>
    </header>`;

  const footerHTML = `
    <footer class="footer">
      <div class="footer__inner">
        <div class="footer__top">
          <div class="footer__brand-block">
            <img class="footer__logo" src="assets/images/wm-logo-full.png" alt="WarmManHeating 霍曼人智能供暖">
            <p class="footer__claim">VineHeat PTC-Circ™ 大中华区商务与技术中心</p>
            <p>无锡霍曼智能环境科技有限公司 · 霍曼人智能供暖 · WarmManHeating</p>
          </div>
          <div class="footer__cta">
            <a class="footer__cta-card" href="contact.html#b2b">
              <span>B2B 企业通道</span>
              <strong>申请 PTC-Circ™ 技术体验盒</strong>
              <em>1m 线材样品 · 测试报告 · 联名吊牌样本</em>
            </a>
            <a class="footer__cta-card footer__cta-card--accent" href="contact.html#b2c">
              <span>B2B2C 渠道通道</span>
              <strong>申请城市合伙人资格</strong>
              <em>区域保护 · 控价体系 · 40%+ 毛利保障</em>
            </a>
          </div>
        </div>

        <div class="footer__grid">
          <div class="footer__col">
            <h6>核心页面</h6>
            <a href="index.html">全球双轨入口</a>
            <a href="b2b-tech.html">B2B 工业供应链中枢</a>
            <a href="b2b-bedding.html">柔性供暖整体方案</a>
            <a href="b2c-pet.html">VineHeat 宠物温控生活馆</a>
            <a href="contact.html">客户行动中心</a>
          </div>

          <div class="footer__col">
            <h6>交付与信任</h6>
            <p><strong>定位：</strong>加热线材与原材料供应商</p>
            <p><strong>承诺：</strong>不生产消费端电热毯成品</p>
            <p><strong>履约：</strong>本地法人 · 本地税票 · 本地物流</p>
            <p><strong>SLA：</strong>48H 样品发货 / 1 工作日渠道回访</p>
          </div>

          <div class="footer__contact">
            <div>
              <h6>官方联系方式</h6>
              <p>江苏省无锡市新吴区菱湖大道 XXX 号</p>
              <p class="footer__phone">400-XXX-XXXX</p>
              <p><a href="mailto:contact@wm-vineheat.cn">contact@wm-vineheat.cn</a></p>
              <p class="footer__icp"><a href="#">苏 ICP 备 2026XXXXXX 号-1</a><br>苏公网安备 32021102XXXXXX 号</p>
            </div>
            <div class="qr" title="企业微信快速对接">
              <svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
                <rect width="72" height="72" fill="#fff"/>
                <g fill="#000">
                  <rect x="4" y="4" width="18" height="18"/><rect x="7" y="7" width="12" height="12" fill="#fff"/><rect x="10" y="10" width="6" height="6"/>
                  <rect x="50" y="4" width="18" height="18"/><rect x="53" y="7" width="12" height="12" fill="#fff"/><rect x="56" y="10" width="6" height="6"/>
                  <rect x="4" y="50" width="18" height="18"/><rect x="7" y="53" width="12" height="12" fill="#fff"/><rect x="10" y="56" width="6" height="6"/>
                  <rect x="26" y="4" width="3" height="3"/><rect x="32" y="4" width="3" height="3"/><rect x="38" y="4" width="3" height="3"/><rect x="44" y="4" width="3" height="3"/>
                  <rect x="26" y="10" width="3" height="3"/><rect x="38" y="10" width="3" height="3"/>
                  <rect x="4" y="26" width="3" height="3"/><rect x="10" y="26" width="3" height="3"/><rect x="26" y="26" width="3" height="3"/><rect x="38" y="26" width="3" height="3"/>
                  <rect x="44" y="26" width="3" height="3"/><rect x="56" y="26" width="3" height="3"/><rect x="65" y="26" width="3" height="3"/>
                  <rect x="4" y="32" width="3" height="3"/><rect x="16" y="32" width="3" height="3"/><rect x="32" y="32" width="3" height="3"/><rect x="44" y="32" width="3" height="3"/>
                  <rect x="56" y="32" width="3" height="3"/><rect x="65" y="32" width="3" height="3"/>
                  <rect x="10" y="38" width="3" height="3"/><rect x="22" y="38" width="3" height="3"/><rect x="32" y="38" width="3" height="3"/><rect x="38" y="38" width="3" height="3"/>
                  <rect x="50" y="38" width="3" height="3"/><rect x="62" y="38" width="3" height="3"/>
                  <rect x="4" y="44" width="3" height="3"/><rect x="16" y="44" width="3" height="3"/><rect x="26" y="44" width="3" height="3"/><rect x="38" y="44" width="3" height="3"/>
                  <rect x="50" y="44" width="3" height="3"/><rect x="65" y="44" width="3" height="3"/>
                  <rect x="26" y="56" width="3" height="3"/><rect x="32" y="56" width="3" height="3"/><rect x="44" y="56" width="3" height="3"/><rect x="50" y="56" width="3" height="3"/>
                  <rect x="62" y="56" width="3" height="3"/><rect x="26" y="62" width="3" height="3"/><rect x="44" y="62" width="3" height="3"/>
                  <rect x="56" y="62" width="3" height="3"/>
                </g>
              </svg>
              <span>企业微信快速对接</span>
            </div>
          </div>
        </div>

        <div class="footer__legal">
          <span>© 2026 无锡霍曼智能环境科技有限公司</span>
          <span class="ac">与 USA TC Company Global Portal 法律、税务与运营独立</span>
          <span>独立法人 / 本地税务 / 本地履约 · v 2026.3</span>
        </div>
      </div>
    </footer>`;

  function inject() {
    const navMount    = document.getElementById('site-nav');
    const footerMount = document.getElementById('site-footer');
    if (navMount)    navMount.outerHTML = navHTML;
    if (footerMount) footerMount.outerHTML = footerHTML;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

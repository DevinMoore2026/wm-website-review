/* Form Submission + Corporate Email Validation
   B2B: blocks public email domains; captures "application" field (not volume).
   B2C: captures name, store, scale, first_order, phone.
   Both submit to RESTful Table API → table "leads". */
(function () {
  const PUBLIC_DOMAINS = [
    'qq.com','163.com','126.com','sina.com','sina.cn','gmail.com','googlemail.com',
    'hotmail.com','outlook.com','live.com','msn.com','yahoo.com','yahoo.cn',
    'foxmail.com','aliyun.com','sohu.com','139.com','139.cn','189.com','189.cn'
  ];

  function getDomain(email) {
    const m = (email || '').toLowerCase().match(/@([^@\s]+)$/);
    return m ? m[1] : '';
  }
  function isCorporateEmail(email) {
    if (!email) return false;
    const d = getDomain(email);
    if (!d) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return false;
    return !PUBLIC_DOMAINS.includes(d);
  }

  function isEnglish() {
    return localStorage.getItem('wm_lang') === 'en';
  }

  /* ── Shared field validation helper ── */
  function syncSelectState(select) {
    select.classList.toggle('is-empty', !select.value);
  }

  document.querySelectorAll('.field select').forEach(select => {
    syncSelectState(select);
    select.addEventListener('change', () => syncSelectState(select));
  });

  function validateField(el) {
    const val = el.value.trim();
    const wrap = el.closest('.field');
    if (!val) { wrap.classList.add('is-error'); return false; }
    wrap.classList.remove('is-error');
    return true;
  }

  /* ══════════════════════════════
     B2B FORM
     ══════════════════════════════ */
  const b2b = document.getElementById('form-b2b');
  if (b2b) {
    const emailField = b2b.querySelector('[name="email"]');
    const emailWrap  = emailField?.closest('.field');

    function validateEmail() {
      const v = emailField.value.trim();
      if (!v) { emailWrap.classList.remove('is-error'); return false; }
      const ok = isCorporateEmail(v);
      emailWrap.classList.toggle('is-error', !ok);
      return ok;
    }
    emailField?.addEventListener('blur', validateEmail);
    emailField?.addEventListener('input', () => emailWrap.classList.remove('is-error'));

    // clear error on change
    b2b.querySelectorAll('input, select').forEach(el => {
      el.addEventListener('input', () => el.closest('.field')?.classList.remove('is-error'));
      el.addEventListener('change', () => el.closest('.field')?.classList.remove('is-error'));
    });

    b2b.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Validate required fields (application replaces volume)
      const required = ['name', 'email', 'company', 'title', 'application'];
      let firstMissing = null;
      required.forEach(k => {
        const el = b2b.querySelector(`[name="${k}"]`);
        if (!el) return;
        const ok = (k === 'email') ? validateEmail() : validateField(el);
        if (!ok && !firstMissing) firstMissing = el;
      });
      if (firstMissing) { firstMissing.focus(); return; }

      const fd   = new FormData(b2b);
      const data = Object.fromEntries(fd.entries());
      const btn  = b2b.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = isEnglish() ? 'Submitting...' : '提交中...';

      try {
        await fetch('/tables/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            track: 'b2b',
            name: data.name,
            email: data.email,
            company: data.company,
            title: data.title,
            application: data.application,   // new field
            submitted_at: new Date().toISOString(),
            status: 'new'
          })
        });
      } catch (err) {
        console.warn('B2B submit warning:', err);
      } finally {
        showToast(
          isEnglish() ? 'Discovery Kit request submitted' : 'Discovery Kit 申请已提交',
          isEnglish()
            ? 'The WarmManHeating enterprise team has received your request. The kit will be dispatched from the Wuxi warehouse within 48 hours.'
            : '无锡霍曼智能环境科技有限公司大客户商务总监已收到您的申请。套件将在 48 小时内由无锡仓库通过顺丰工业件发出。'
        );
        b2b.reset();
        b2b.querySelectorAll('select').forEach(syncSelectState);
        btn.disabled = false;
        btn.innerHTML = isEnglish()
          ? 'Submit Request &amp; Get Free Tech Kit <span class="arr">→</span>'
          : '提交申请并获取免费技术套件 <span class="arr">→</span>';
      }
    });
  }

  /* ══════════════════════════════
     B2C FORM
     ══════════════════════════════ */
  const b2c = document.getElementById('form-b2c');
  if (b2c) {
    b2c.querySelectorAll('input, select').forEach(el => {
      el.addEventListener('input', () => el.closest('.field')?.classList.remove('is-error'));
      el.addEventListener('change', () => el.closest('.field')?.classList.remove('is-error'));
    });

    b2c.addEventListener('submit', async (e) => {
      e.preventDefault();

      const required = ['name', 'store', 'scale', 'first_order', 'phone'];
      let firstMissing = null;
      required.forEach(k => {
        const el = b2c.querySelector(`[name="${k}"]`);
        if (!el) return;
        if (!validateField(el) && !firstMissing) firstMissing = el;
      });
      if (firstMissing) { firstMissing.focus(); return; }

      const data = Object.fromEntries(new FormData(b2c).entries());
      const btn  = b2c.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = isEnglish() ? 'Submitting...' : '提交中...';

      try {
        await fetch('/tables/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            track: 'b2c',
            name: data.name,
            store: data.store,
            scale: data.scale,
            first_order: data.first_order,
            phone: data.phone,
            submitted_at: new Date().toISOString(),
            status: 'new'
          })
        });
      } catch (err) {
        console.warn('B2C submit warning:', err);
      } finally {
        showToast(
          isEnglish() ? 'City partner application submitted' : '城市合伙人申请已提交',
          isEnglish()
            ? 'A VineHeat channel director will contact you within one business day to arrange the regional authorization consultation.'
            : 'VineHeat 渠道销售总监将在 1 个工作日内联系您，安排区域独家授权入驻咨询。'
        );
        b2c.reset();
        b2c.querySelectorAll('select').forEach(syncSelectState);
        btn.disabled = false;
        btn.innerHTML = isEnglish()
          ? 'Submit Application &amp; Lock Regional Protection <span class="arr">→</span>'
          : '提交申请并锁定区域保护 <span class="arr">→</span>';
      }
    });
  }
})();

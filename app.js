'use strict';
(() => {
  const EMAIL = 'arunpgeorgekutty@gmail.com';
  const GH = 'https://github.com/arun3162005';
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- safe DOM helpers ---------- */
  const createEl = (tag, o = {}, kids = []) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(o)) {
      if (k === 'text') e.textContent = v;
      else if (k === 'class') e.className = v;
      else e.setAttribute(k, v);
    }
    for (const c of [].concat(kids)) if (c != null) e.append(c);
    return e;
  };
  const safeUrl = (u, ok = ['https:']) => {
    try { const x = new URL(u); return ok.includes(x.protocol) ? x.href : null; } catch { return null; }
  };
  const extLink = (url, label, cls = '') => {
    const href = safeUrl(url);
    if (!href) return createEl('span', { text: label });
    return createEl('a', { href, target: '_blank', rel: 'noopener noreferrer', class: cls, text: label });
  };

  /* ---------- theme ---------- */
  root.classList.add('js');
  let theme = null;
  try { theme = localStorage.getItem('theme'); } catch { /* storage unavailable */ }
  if (theme !== 'light' && theme !== 'dark') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const themeBtn = $('#theme');
  const applyTheme = (t) => {
    theme = t;
    root.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
    try { localStorage.setItem('theme', t); } catch { /* ignore */ }
  };
  applyTheme(theme);
  themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  /* ---------- toast + copy ---------- */
  const toast = (m) => {
    const t = createEl('div', { class: 'toast', role: 'status', text: m });
    $('#toasts').append(t);
    setTimeout(() => t.remove(), 2200);
  };
  const copy = async (txt, btn) => {
    try {
      await navigator.clipboard.writeText(txt);
      const o = btn.dataset.l || btn.textContent;
      btn.dataset.l = o;
      btn.textContent = 'Copied';
      btn.classList.add('ok');
      toast('Copied to clipboard');
      setTimeout(() => { btn.textContent = o; btn.classList.remove('ok'); }, 1600);
    } catch { toast('Copy blocked. Select the text manually.'); }
  };

  /* ---------- magnetic buttons ---------- */
  const magnet = (el) => {
    if (reduce) return;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      el.style.setProperty('--mx', (Math.max(-1, Math.min(1, x)) * 6).toFixed(1) + 'px');
      el.style.setProperty('--my', (Math.max(-1, Math.min(1, y)) * 6).toFixed(1) + 'px');
    });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
  };
  document.querySelectorAll('.mag').forEach(magnet);

  /* ---------- project data ---------- */
  const FS = 'Full-Stack Systems', AI = 'AI / ML', AD = 'Academic & DevOps';
  const P = [
    { n: '01', c: FS, t: 'The Roast & Crumb', s: 'Cafe Operations Platform', u: 'https://local-businesswebsite.onrender.com',
      o: 'Mobile-first cafe storefront and staff dashboard for browsing menus, capturing reservations, and managing customer inquiries.',
      p: 'Replaces scattered WhatsApp messages, manual reservation logs, and developer-edited menus with one customer-facing booking channel and an internal operations dashboard.',
      f: ['Categorized menu with live availability, INR pricing, and WhatsApp (wa.me) takeaway ordering.', 'Table reservation, catering, and private event forms with instant unique reference codes.', 'Staff dashboard for inquiry statuses, replies, menu/hours/Google Maps configuration, and CSV export.'],
      k: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'SQLite', 'Tailwind CSS', 'jose', 'Node crypto'],
      h: 'Dual-mode staff authentication using hashed PIN/password credentials, JWT sessions in HTTP-only cookies, and 5-attempt lockouts with 15-minute cooldowns. Validated inquiry pipeline with future-date checks, capped inputs, collision-retried reference codes, and searchable KPIs.',
      d: { note: 'Public storefront needs no login. Open /admin in non-production demo mode with either login below.', rows: [['PIN', '1234'], ['Email', 'admin@roastandcrumb.in'], ['Password', 'admin123']] } },
    { n: '02', c: FS, t: 'ATELIER // STUDIO', s: 'Indian E-Commerce Storefront', u: 'https://e-commerce-website-pay-integrate.onrender.com',
      o: 'Curated full-stack shopping experience for design-focused electronics, workspace tools, apparel, and lifestyle products in India.',
      p: 'Delivers a complete catalog-to-checkout flow supporting INR pricing, state-aware GST rules, delivery validation, authentication, and UPI payments in one cohesive platform.',
      f: ['16-product catalog with search, category filters, sorting, quick view, variants, specs, and ratings.', 'Persistent stock-aware shopping bag with promo codes (WELCOME20, ATELIER10), GST, and shipping thresholds.', 'User auth, order history, printable GST invoices, and UPI QR checkout with Razorpay-ready integration and sandbox fallback.'],
      k: ['FastAPI', 'Python', 'Pydantic', 'SQLAlchemy', 'SQLite / MySQL', 'Vanilla JS', 'Tailwind CSS', 'JWT', 'bcrypt', 'Razorpay API', 'Docker'],
      h: 'Server-side checkout recalculates prices, promo discounts, shipping thresholds, state-based CGST/SGST vs. IGST splits, variants, and stock before creating an order. Payment flow supports UPI QR, Razorpay signature verification, sandbox fallback, and atomic stock deduction.',
      d: { note: 'Click "Continue as Aarav Sharma (demo)" on sign-in. No password is needed. Test checkout with a promo code, then confirm in the UPI sandbox flow.', rows: [['Promo', 'WELCOME20'], ['Promo', 'ATELIER10']] } },
    { n: '03', c: FS, t: 'VECTRA LEDGER', s: 'Inventory & Expense Management', u: 'https://crud-api-integrate.onrender.com',
      o: 'Operations web app for small teams to track stock levels, manage GST expense vouchers, and review spending in one place.',
      p: 'Eliminates disconnected stock spreadsheets and manual expense approvals by unifying inventory valuations, voucher workflows, and role-based access with INR reporting.',
      f: ['Real-time inventory tracking, stock adjustments, reorder thresholds, and item valuations.', 'Expense voucher logging with GST details and admin approval/rejection workflows.', 'Multi-criteria search/filter/sort, CSV inventory export, PDF expense reports, and KPI charts.'],
      k: ['FastAPI', 'Python', 'Pydantic', 'SQLAlchemy', 'MySQL / SQLite', 'Vanilla JS', 'Tailwind CSS', 'Chart.js', 'jsPDF', 'JWT', 'Argon2id'],
      h: 'Backend-enforced RBAC via JWT claims: Staff view records and adjust stock; Admins manage inventory and approve or reject vouchers. Decimal-precision arithmetic rounded to 2 places for GST and voucher totals. Daily observed valuation snapshots preserve accurate historical analytics.',
      d: { note: 'Seed data loads on startup. Admin has full management and exports; Staff has restricted permissions.', rows: [['Admin user', 'admin'], ['Admin pass', 'Vectra@2026'], ['Staff user', 'staff'], ['Staff pass', 'Staff@2026']] } },
<<<<<<< HEAD
    { n: '04', c: AI, t: 'DrivePulse', s: 'Vehicle Leasing & Fleet Optimization (in-progress capstone)', u: GH,
=======
    { n: '04', c: AI, t: 'GoSphere', s: 'Vehicle Leasing & Fleet Optimization (in-progress capstone)', u: GH,
>>>>>>> e699b6a (seccond)
      o: 'Full-stack mobility and fleet optimization platform tailored for India with ML-driven vehicle recommendations and demand forecasting.',
      p: 'Bridges consumer vehicle leasing and operator fleet utilization with Indian compliance workflows, transparent damage rules, and predictive demand modeling.',
      f: ['Chauffeur and self-drive booking modes, Standard and Luxury tiers, hub pickup or doorstep delivery.', 'Weekly holiday leasing slabs, pre-lease KYC and terms verification.', '360-degree interior/exterior vehicle viewer and a tourist bus operator marketplace.'],
      k: ['Python', 'FastAPI', 'MySQL', 'scikit-learn', 'pandas', 'HTML5 / CSS3', 'JavaScript'],
      h: 'Cosine Similarity recommendation engine based on user preferences and passenger capacity; Random Forest occupancy and off-peak demand forecasting; insurance deductible vs. commercial coverage threshold logic.' },
    { n: '05', c: AI, t: 'Local LLM, RAG & PEFT Infrastructure', s: 'Private generative AI pipeline', u: GH,
      o: 'Resource-efficient local generative AI pipeline combining Ollama inference, Retrieval-Augmented Generation, and Parameter-Efficient Fine-Tuning.',
      p: 'Enables private, domain-grounded LLM querying and task adaptation on consumer or constrained hardware without external API dependency.',
      f: ['Local open-source LLM deployment via Ollama.', 'Document chunking and semantic retrieval pipeline (RAG) for grounded answers.', 'PEFT adapter fine-tuning for low-VRAM environments.'],
      k: ['Python', 'Ollama', 'RAG', 'PEFT', 'GenAI'],
      h: 'Reduced memory footprint during model adaptation using parameter-efficient tuning while maintaining factual grounding via local vector retrieval.' },
    { n: '06', c: FS, t: 'Web-Based Food Ordering & Loyalty System', s: 'Restaurant ordering with rewards', u: GH,
      o: 'Full-stack restaurant ordering application with customer loyalty rewards and administrative order management.',
      p: 'Digitizes menu ordering and customer retention for small eateries using automated repeat-order incentives.',
      f: ['Customer registration and login with a session-backed shopping cart.', 'Dedicated admin login for menu and order management.', 'Automated point-based discounts unlocked on every 3 consecutive orders.'],
      k: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      h: 'Relational schema tracking consecutive order streaks per customer account to trigger automated loyalty discounts at checkout.' },
    { n: '07', c: AD, t: 'Crave Food Ordering', s: 'Containerization & Kubernetes lab', u: 'https://crave-food-ordering.onrender.com',
      o: 'Static food-ordering frontend built specifically to practice container packaging and local Kubernetes orchestration workflows.',
      p: 'Created as a hands-on DevOps learning sandbox to package a web application into Docker images, deploy pods and services locally on Minikube, and validate Kubernetes manifest configurations before cloud deployment.',
      k: ['HTML5', 'CSS3', 'JavaScript', 'Docker', 'Kubernetes', 'Minikube', 'Render'] },
    { n: '08', c: AD, t: 'MCA Department Portal', s: 'Amal Jyothi College of Engineering', u: 'https://mca-website-ajce.onrender.com',
      o: 'Responsive academic department website built during Semester 4 (S4) as a structured web engineering assignment.',
      p: 'Developed for the MCA department at Amal Jyothi College of Engineering to organize academic programs, faculty profiles, student resources, and institutional announcements using clean semantic markup and responsive layout principles.',
      k: ['HTML5', 'CSS3', 'JavaScript', 'Render'] }
  ];

  /* ---------- drawer (focus-trapped) ---------- */
  const drawer = $('#drawer'), scrim = $('#scrim'), main = $('#main'), shell = document.querySelector('.rail');
  let lastFocus = null;
  drawer.inert = true;
  const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([tabindex="-1"]),textarea:not([disabled])';
  const openDrawer = (title, body) => {
    lastFocus = document.activeElement;
    $('#dt').textContent = title;
    $('#db').replaceChildren(body);
    drawer.inert = false; main.inert = true; shell.inert = true;
    drawer.classList.add('open'); scrim.classList.add('open');
    drawer.scrollTop = 0;
    $('#dx').focus();
  };
  const closeDrawer = () => {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open'); scrim.classList.remove('open');
    drawer.inert = true; main.inert = false; shell.inert = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  $('#dx').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    const f = [...drawer.querySelectorAll(FOCUSABLE)];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  const section = (label, node) => [createEl('h3', { text: label }), node];
  const projectBody = (p) => {
    const body = createEl('div');
    body.append(createEl('p', { text: p.o }));
    body.append(...section('Problem and rationale', createEl('p', { text: p.p })));
    if (p.f) body.append(...section('Key capabilities', createEl('ul', {}, p.f.map((x) => createEl('li', { text: x })))));
    if (p.h) body.append(...section('Technical highlights', createEl('p', { text: p.h })));
    body.append(...section('Stack', createEl('div', { class: 'tags' }, p.k.map((x) => createEl('span', { class: 'pill', text: x })))));
    if (p.d) {
      const box = createEl('div', { class: 'cred' }, [createEl('p', { class: 'n', text: p.d.note })]);
      p.d.rows.forEach(([l, v]) => {
        const b = createEl('button', { class: 'btn', type: 'button', 'aria-label': 'Copy ' + l + ' ' + v, text: 'Copy' });
        b.addEventListener('click', () => copy(v, b));
        box.append(createEl('div', { class: 'r' }, [createEl('span', { class: 'mono', text: l }), createEl('code', { text: v }), b]));
      });
      body.append(...section('Demo credentials', box));
    }
    const render = p.u.includes('onrender.com');
    const link = extLink(p.u, render ? 'Open live demo' : 'View on GitHub', 'btn p mag');
    magnet(link);
    body.append(createEl('div', { class: 'cta' }, [link]));
    if (render) body.append(createEl('p', { class: 'cold' }, [createEl('i'), 'Render Free Tier: allow ~30s cold start']));
    return body;
  };

  /* ---------- project list + filters ---------- */
  const rowsEl = $('#rows'), filtersEl = $('#filters');
  const items = P.map((p, i) => {
    const b = createEl('button', { class: 'row', type: 'button', 'aria-haspopup': 'dialog' }, [
      createEl('span', { class: 'idx' }, [createEl('span', { text: p.n }), createEl('span', { class: 'arr', 'aria-hidden': 'true', text: '→' })]),
      createEl('span', { class: 'nm' }, [createEl('strong', { text: p.t }), createEl('em', { text: p.s })]),
      createEl('span', { class: 'ct', text: p.c })
    ]);
    b.addEventListener('click', () => openDrawer(p.n + '  ' + p.t, projectBody(p)));
    const li = createEl('li', { class: 'rv' }, [b]);
    li.style.setProperty('--dl', (i * 60) + 'ms');
    rowsEl.append(li);
    return { li, c: p.c };
  });
  const cats = ['All', FS, AI, AD];
  const fbtns = cats.map((c) => {
    const n = c === 'All' ? P.length : P.filter((p) => p.c === c).length;
    const b = createEl('button', { type: 'button', 'aria-pressed': c === 'All' ? 'true' : 'false', text: c + ' [' + String(n).padStart(2, '0') + ']' });
    b.addEventListener('click', () => {
      fbtns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      let k = 0;
      items.forEach((it) => {
        const show = c === 'All' || it.c === c;
        it.li.hidden = !show;
        if (show) {
          it.li.classList.remove('in');
          it.li.style.setProperty('--dl', (k++ * 60) + 'ms');
          requestAnimationFrame(() => requestAnimationFrame(() => it.li.classList.add('in')));
        }
      });
    });
    filtersEl.append(b);
    return b;
  });

  /* ---------- contact ---------- */
  const strip = (s, multi) => s.replace(multi ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F<>]/g : /[\u0000-\u001F\u007F<>]/g, '').trim();
  const ALLOW = /^[\p{L}\p{N}\p{M}\s.,;:'’"“”!?()@#&%+\-_\/=\[\]]+$/u;
  const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[A-Za-z]{2,}$/;
  let until = 0, timer = 0;
  const contactBody = () => {
    const err = createEl('p', { class: 'err', role: 'alert' });
    const mk = (id, label, tag, max, extra = {}) => {
      const inp = createEl(tag, Object.assign({ id, name: id, maxlength: String(max), required: 'required' }, extra));
      return { inp, wrap: createEl('label', { for: id }, [label, inp]) };
    };
    const nm = mk('f-name', 'Name', 'input', 60, { type: 'text', autocomplete: 'name' });
    const em = mk('f-email', 'Your email', 'input', 80, { type: 'email', autocomplete: 'email' });
    const ms = mk('f-msg', 'Message', 'textarea', 1000);
    const hp = createEl('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off' });
    const send = createEl('button', { class: 'btn p', type: 'submit', text: 'Open email draft' });
    const cp = createEl('button', { class: 'btn', type: 'button', text: 'Copy my email address' });
    cp.addEventListener('click', () => copy(EMAIL, cp));
    const form = createEl('form', { novalidate: 'novalidate' }, [nm.wrap, em.wrap, ms.wrap, createEl('div', { class: 'hp', 'aria-hidden': 'true' }, [hp]), err, createEl('div', { class: 'fbtns' }, [send, cp])]);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      err.textContent = '';
      if (hp.value) { toast('Draft opened'); return; }
      if (Date.now() < until) { err.textContent = 'Please wait for the cooldown to finish.'; return; }
      const name = strip(nm.inp.value), mail = strip(em.inp.value), msg = strip(ms.inp.value, true);
      if (name.length < 2 || !ALLOW.test(name)) { err.textContent = 'Enter a name using letters, numbers, and basic punctuation.'; return; }
      if (!EMAIL_RE.test(mail)) { err.textContent = 'Enter a valid email address.'; return; }
      if (msg.length < 10 || !ALLOW.test(msg)) { err.textContent = 'Write at least 10 characters. Angle brackets and control characters are removed.'; return; }
      const url = safeUrl('mailto:' + EMAIL + '?subject=' + encodeURIComponent('Portfolio enquiry from ' + name) + '&body=' + encodeURIComponent(msg + '\n\n' + name + ' <' + mail + '>'), ['mailto:']);
      if (!url) { err.textContent = 'Could not build the email draft. Copy the address instead.'; return; }
      createEl('a', { href: url }).click();
      toast('Email draft opened');
      until = Date.now() + 15000;
      let left = 15;
      send.disabled = true; send.textContent = 'Wait ' + left + 's';
      clearInterval(timer);
      timer = setInterval(() => {
        left -= 1;
        if (left <= 0) { clearInterval(timer); send.disabled = false; send.textContent = 'Open email draft'; }
        else send.textContent = 'Wait ' + left + 's';
      }, 1000);
    });
    return createEl('div', {}, [createEl('p', { text: 'This opens a draft in your mail app. Nothing is stored or sent from this page.' }), form]);
  };
  const openContact = () => openDrawer('Write a message', contactBody());
  $('#open-contact').addEventListener('click', openContact);
  $('#open-contact2').addEventListener('click', openContact);

  /* contact links */
  const links = $('#links');
  const mailBtn = createEl('button', { class: 'btn', type: 'button', text: 'Copy' });
  mailBtn.addEventListener('click', () => copy(EMAIL, mailBtn));
  links.append(createEl('li', {}, [createEl('span', { class: 'mono', text: 'Email' }), createEl('a', { href: safeUrl('mailto:' + EMAIL, ['mailto:']) || '#', text: EMAIL }), mailBtn]));
  [['GitHub', GH], ['LinkedIn', 'https://www.linkedin.com/in/arun-p-georgekutty-18b014345'], ['Credly', 'https://www.credly.com/users/arun-p-georgekutty']].forEach(([l, u]) =>
    links.append(createEl('li', {}, [createEl('span', { class: 'mono', text: l }), extLink(u, u.replace('https://', ''))])));

  /* ---------- scroll progress + spy + reveal ---------- */
  const bar = $('#bar');
  let ticking = false;
  const update = () => {
    ticking = false;
    const h = root.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0).toFixed(4) + ')';
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', update);
  update();

  const navLinks = [...document.querySelectorAll('.rail nav a')];
  const spy = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((a) => a.setAttribute('aria-current', a.dataset.s === en.target.id ? 'true' : 'false'));
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach((s) => spy.observe(s));

  const rv = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); }
  }), { threshold: 0.1 });
  items.forEach((it) => rv.observe(it.li));
<<<<<<< HEAD
=======
  /* safety net: never leave visible rows hidden if the observer is slow */
  setTimeout(() => items.forEach((it) => { if (it.li.getBoundingClientRect().top < innerHeight) it.li.classList.add('in'); }), 1500);
>>>>>>> e699b6a (seccond)

  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('ready')));
  root.classList.add('ready');
})();

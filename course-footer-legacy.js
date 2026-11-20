(() => {
  'use strict';

  const archiveUrl = 'https://archive.org/details/@aouss_gabash';
  const startYear = 2026;
  const currentYear = new Date().getFullYear();
  const yearText = currentYear > startYear ? `${startYear}–${currentYear}` : `${startYear}`;
  const page = location.pathname.split('/').pop() || 'index.html';
  const match = page.match(/^(lecture|lab)(\d{2})\.html$/i);
  const isHomePage = page === '' || page.toLowerCase() === 'index.html';

  const exactFormulaMap = new Map([
    ['MDP = (S, A, P, R, γ)', String.raw`\mathrm{MDP}=(\mathcal{S},\mathcal{A},P,R,\gamma)`],
    ['P(sₜ₊₁ | s₀,a₀,...,sₜ,aₜ) = P(sₜ₊₁ | sₜ,aₜ)', String.raw`P(s_{t+1}\mid s_0,a_0,\ldots,s_t,a_t)=P(s_{t+1}\mid s_t,a_t)`],
    ['Gₜ = rₜ₊₁ + γrₜ₊₂ + γ²rₜ₊₃ + ...', String.raw`G_t=r_{t+1}+\gamma r_{t+2}+\gamma^2 r_{t+3}+\cdots`],
    ['Gₜ = Σₖ₌₀∞ γᵏ rₜ₊ₖ₊₁', String.raw`G_t=\sum_{k=0}^{\infty}\gamma^k r_{t+k+1}`],
    ['Vπ(s) = Eπ[Gₜ | sₜ=s]', String.raw`V^{\pi}(s)=\mathbb{E}_{\pi}\!\left[G_t\mid s_t=s\right]`],
    ['Qπ(s,a) = Eπ[Gₜ | sₜ=s, aₜ=a]', String.raw`Q^{\pi}(s,a)=\mathbb{E}_{\pi}\!\left[G_t\mid s_t=s,\ a_t=a\right]`],
    ['Q*(s,a) = E[r + γ maxₐ′ Q*(s′,a′)]', String.raw`Q^{*}(s,a)=\mathbb{E}\!\left[r+\gamma\max_{a'}Q^{*}(s',a')\right]`],
    ['Q(sₜ,aₜ) ← Q(sₜ,aₜ) + α[rₜ₊₁ + γ maxₐQ(sₜ₊₁,a) − Q(sₜ,aₜ)]', String.raw`Q(s_t,a_t)\leftarrow Q(s_t,a_t)+\alpha\!\left[r_{t+1}+\gamma\max_a Q(s_{t+1},a)-Q(s_t,a_t)\right]`],
    ['δₜ = rₜ₊₁ + γ maxₐQ(sₜ₊₁,a) − Q(sₜ,aₜ)', String.raw`\delta_t=r_{t+1}+\gamma\max_a Q(s_{t+1},a)-Q(s_t,a_t)`],
    ['With probability ε: choose a random action; otherwise: choose arg max Q(s,a)', String.raw`\begin{cases}\text{choose a random action},&\text{with probability }\varepsilon,\\[2pt]\displaystyle\arg\max_a Q(s,a),&\text{otherwise.}\end{cases}`],
    ['L(θ) = E[(r + γ maxₐ′Q(s′,a′;θ⁻) − Q(s,a;θ))²]', String.raw`L(\theta)=\mathbb{E}\!\left[\left(r+\gamma\max_{a'}Q(s',a';\theta^{-})-Q(s,a;\theta)\right)^2\right]`],
    ['∇θJ(θ) = E[∇θ log πθ(a|s) · A(s,a)]', String.raw`\nabla_{\theta}J(\theta)=\mathbb{E}\!\left[\nabla_{\theta}\log\pi_{\theta}(a\mid s)\cdot A(s,a)\right]`],
    ['SOCₜ₊₁ = SOCₜ + ηc Pc,t Δt/Emax − Pd,t Δt/(ηd Emax)', String.raw`\mathrm{SOC}_{t+1}=\mathrm{SOC}_t+\frac{\eta_c P_{c,t}\,\Delta t}{E_{\max}}-\frac{P_{d,t}\,\Delta t}{\eta_d E_{\max}}`],
    ['SOCmin ≤ SOCₜ ≤ SOCmax', String.raw`\mathrm{SOC}_{\min}\le \mathrm{SOC}_t\le \mathrm{SOC}_{\max}`],
    ['rₜ = −cₜPgrid,tΔt − λdeg|Pb,t| − λviol·Violationₜ', String.raw`r_t=-c_tP_{\mathrm{grid},t}\Delta t-\lambda_{\mathrm{deg}}\lvert P_{b,t}\rvert-\lambda_{\mathrm{viol}}\,\mathrm{Violation}_t`],
    ['x̂ₜ = Twin(zₜ, uₜ, topologyₜ, model parameters)', String.raw`\hat{x}_t=\operatorname{Twin}\!\left(z_t,u_t,\mathrm{topology}_t,\mathrm{model\ parameters}\right)`],
    ['z = h(x) + e', String.raw`z=h(x)+e`],
    ['u* = arg min_u J(x,u) subject to g(x,u)≤0 and h(x,u)=0', String.raw`u^{*}=\operatorname*{arg\,min}_{u}\ J(x,u)\quad\text{subject to}\quad g(x,u)\le 0,\ h(x,u)=0`],
    ['u_RL = πθ(s)', String.raw`u_{\mathrm{RL}}=\pi_{\theta}(s)`],
    ['u_safe = arg min_u ||u-u_AI||² subject to operational constraints', String.raw`u_{\mathrm{safe}}=\operatorname*{arg\,min}_{u}\ \lVert u-u_{\mathrm{AI}}\rVert^2\quad\text{subject to operational constraints}`],
    ['x_i(k+1)=Σ_j w_ij x_j(k)', String.raw`x_i(k+1)=\sum_j w_{ij}x_j(k)`],
    ['w_global = Σ_k (n_k/N) w_k', String.raw`w_{\mathrm{global}}=\sum_k\frac{n_k}{N}w_k`],
    ['J_total = J_data + λ_pf J_power-flow + λ_dyn J_dynamics + λ_limits J_limits', String.raw`J_{\mathrm{total}}=J_{\mathrm{data}}+\lambda_{\mathrm{pf}}J_{\mathrm{power\text{-}flow}}+\lambda_{\mathrm{dyn}}J_{\mathrm{dynamics}}+\lambda_{\mathrm{limits}}J_{\mathrm{limits}}`],
    ['Risk = E[Cost] + β·CVaR_α(Cost)', String.raw`\mathrm{Risk}=\mathbb{E}[\mathrm{Cost}]+\beta\,\mathrm{CVaR}_{\alpha}(\mathrm{Cost})`]
  ]);

  const subscriptChars = {
    '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9',
    '₊':'+','₋':'-','₌':'=','₍':'(','₎':')','ₐ':'a','ₑ':'e','ₕ':'h','ᵢ':'i','ⱼ':'j',
    'ₖ':'k','ₗ':'l','ₘ':'m','ₙ':'n','ₒ':'o','ₚ':'p','ᵣ':'r','ₛ':'s','ₜ':'t','ᵤ':'u','ᵥ':'v','ₓ':'x'
  };

  const superscriptChars = {
    '⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9',
    '⁺':'+','⁻':'-','⁼':'=','⁽':'(','⁾':')','ᵃ':'a','ᵇ':'b','ᶜ':'c','ᵈ':'d','ᵉ':'e',
    'ᶠ':'f','ᵍ':'g','ʰ':'h','ⁱ':'i','ʲ':'j','ᵏ':'k','ˡ':'l','ᵐ':'m','ⁿ':'n','ᵒ':'o',
    'ᵖ':'p','ʳ':'r','ˢ':'s','ᵗ':'t','ᵘ':'u','ᵛ':'v','ʷ':'w','ˣ':'x','ʸ':'y','ᶻ':'z'
  };

  const mapUnicodeScripts = (value, map, marker) => {
    const chars = Object.keys(map).join('');
    const regex = new RegExp(`[${chars}]+`, 'g');
    return value.replace(regex, run => `${marker}{${[...run].map(char => map[char]).join('')}}`);
  };

  const formulaToTex = raw => {
    const exact = exactFormulaMap.get(raw.trim());
    if (exact) return exact;

    if (raw.includes('→') && /[A-Za-z]{4,}/.test(raw)) {
      return raw.split(/\s*→\s*/)
        .map(part => String.raw`\text{${part.trim().replace(/([{}])/g, '\\$1')}}`)
        .join(String.raw`\;\longrightarrow\;`);
    }

    let value = raw.normalize('NFC')
      .replace(/x̂/g, String.raw`\hat{x}`)
      .replace(/ŷ/g, String.raw`\hat{y}`)
      .replace(/θ̂/g, String.raw`\hat{\theta}`);

    value = mapUnicodeScripts(value, subscriptChars, '_');
    value = mapUnicodeScripts(value, superscriptChars, '^');

    return value
      .replace(/\.\.\./g, String.raw`\ldots`)
      .replace(/[Σ∑]/g, String.raw`\sum`)
      .replace(/∞/g, String.raw`\infty`)
      .replace(/∇/g, String.raw`\nabla `)
      .replace(/Δ/g, String.raw`\Delta `)
      .replace(/δ/g, String.raw`\delta `)
      .replace(/α/g, String.raw`\alpha `)
      .replace(/β/g, String.raw`\beta `)
      .replace(/γ/g, String.raw`\gamma `)
      .replace(/θ/g, String.raw`\theta `)
      .replace(/λ/g, String.raw`\lambda `)
      .replace(/η/g, String.raw`\eta `)
      .replace(/ε/g, String.raw`\varepsilon `)
      .replace(/π/g, String.raw`\pi `)
      .replace(/ρ/g, String.raw`\rho `)
      .replace(/σ/g, String.raw`\sigma `)
      .replace(/μ/g, String.raw`\mu `)
      .replace(/ω/g, String.raw`\omega `)
      .replace(/≤/g, String.raw`\le `)
      .replace(/≥/g, String.raw`\ge `)
      .replace(/≠/g, String.raw`\ne `)
      .replace(/≈/g, String.raw`\approx `)
      .replace(/←/g, String.raw`\leftarrow `)
      .replace(/→/g, String.raw`\rightarrow `)
      .replace(/[·⋅]/g, String.raw`\cdot `)
      .replace(/×/g, String.raw`\times `)
      .replace(/−/g, '-')
      .replace(/±/g, String.raw`\pm `)
      .replace(/√/g, String.raw`\sqrt `)
      .replace(/\|\|([^|]+)\|\|/g, String.raw`\lVert $1\rVert`)
      .replace(/\barg\s+min\b/gi, String.raw`\operatorname*{arg\,min}`)
      .replace(/\barg\s+max\b/gi, String.raw`\operatorname*{arg\,max}`)
      .replace(/\bmax\b/g, String.raw`\max`)
      .replace(/\bmin\b/g, String.raw`\min`)
      .replace(/\blog\b/g, String.raw`\log`)
      .replace(/\bexp\b/g, String.raw`\exp`)
      .replace(/\bsubject to\b/gi, String.raw`\quad\text{subject to}\quad`)
      .replace(/\band\b/gi, String.raw`\quad\text{and}\quad`)
      .replace(/\s+/g, ' ')
      .trim();
  };

  const initMathRendering = () => {
    const formulas = [...document.querySelectorAll('.formula, .equation')]
      .filter(element => !element.dataset.mathProcessed && element.textContent.trim() &&
        !/[\u0600-\u06ff]/u.test(element.textContent));
    if (!formulas.length) return;

    formulas.forEach(element => {
      const original = element.textContent.trim();
      if (!original) return;
      element.dataset.mathOriginal = original;
      element.dataset.mathProcessed = 'pending';
      element.setAttribute('dir', 'ltr');
      element.setAttribute('role', 'math');
      element.setAttribute('aria-label', original);
    });

    window.MathJax = {
      tex: {
        inlineMath: [['\\(', '\\)']],
        displayMath: [['\\[', '\\]']],
        processEscapes: true
      },
      chtml: { scale: 1.02 },
      options: { skipHtmlTags: ['script','noscript','style','textarea','pre','code'] },
      startup: { typeset: false }
    };

    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mathjax@4/tex-chtml.js';
    script.defer = true;
    script.addEventListener('load', () => {
      const ready = window.MathJax?.startup?.promise || Promise.resolve();
      ready.then(async () => {
        for (const element of formulas) {
          try {
            const tex = formulaToTex(element.dataset.mathOriginal);
            const result = await window.MathJax.tex2chtmlPromise(tex, { display: true });
            if (result.querySelector('[data-mml-node="merror"], mjx-merror')) {
              element.dataset.mathProcessed = 'failed';
              continue;
            }
            element.replaceChildren(result);
            element.dataset.mathProcessed = 'true';
            element.classList.add('math-rendered');
          } catch {
            element.dataset.mathProcessed = 'failed';
          }
        }
      }).catch(() => {
        formulas.forEach(element => { element.dataset.mathProcessed = 'failed'; });
      });
    });
    script.addEventListener('error', () => {
      formulas.forEach(element => {
        element.textContent = element.dataset.mathOriginal || element.textContent;
        element.dataset.mathProcessed = 'failed';
      });
    });
    document.head.appendChild(script);
  };

  const addArchiveProfileCard = () => {
    const authorBox = document.querySelector('#author .author-box');
    const profileLinks = authorBox?.querySelector('.academic-profile-links');
    if (!authorBox || !profileLinks) return;

    if (!profileLinks.querySelector('[data-archive-profile]')) {
      const archiveLink = document.createElement('a');
      archiveLink.className = 'academic-profile-link archive';
      archiveLink.href = archiveUrl;
      archiveLink.target = '_blank';
      archiveLink.rel = 'noopener noreferrer';
      archiveLink.dataset.archiveProfile = 'true';
      archiveLink.setAttribute('aria-label', 'Open Internet Archive profile');
      archiveLink.innerHTML = `
        <span class="profile-mark" aria-hidden="true">🏛</span>
        <span><strong>Archive</strong><small>Digital Library</small></span>`;
      profileLinks.appendChild(archiveLink);
    }

    authorBox.appendChild(profileLinks);

    if (!document.getElementById('academic-profile-layout')) {
      const style = document.createElement('style');
      style.id = 'academic-profile-layout';
      style.textContent = `
        #author .author-box > .academic-profile-links{
          grid-column:1/-1;
          display:grid;
          grid-template-columns:repeat(3,minmax(0,230px));
          gap:11px;
          margin-top:0;
          align-items:stretch;
        }
        #author .author-box > .academic-profile-links .academic-profile-link{
          width:100%;min-width:0;min-height:64px;
        }
        .academic-profile-link.archive .profile-mark{
          background:#f59e0b;color:#fff;font-size:1rem;
        }
        @media(max-width:820px){
          #author .author-box > .academic-profile-links{
            grid-template-columns:repeat(2,minmax(0,230px));
          }
        }
        @media(max-width:560px){
          #author .author-box > .academic-profile-links{grid-template-columns:1fr;}
        }`;
      document.head.appendChild(style);
    }
  };

  const initMobileNavigation = () => {
    const nav = document.querySelector('header nav');
    const links = nav?.querySelector('.navlinks');
    if (!nav || !links || nav.querySelector('.mobile-menu-toggle')) return;

    if (!links.id) links.id = 'main-navigation';

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mobile-menu-toggle';
    button.setAttribute('aria-controls', links.id);
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation menu');
    button.innerHTML = '<span aria-hidden="true">☰</span>';
    nav.insertBefore(button, links);

    const closeMenu = () => {
      links.classList.remove('is-open');
      button.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', 'Open navigation menu');
      button.innerHTML = '<span aria-hidden="true">☰</span>';
    };

    const openMenu = () => {
      links.classList.add('is-open');
      button.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', 'Close navigation menu');
      button.innerHTML = '<span aria-hidden="true">✕</span>';
    };

    button.addEventListener('click', event => {
      event.stopPropagation();
      links.classList.contains('is-open') ? closeMenu() : openMenu();
    });

    links.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('click', event => {
      if (!nav.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        closeMenu();
        button.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMenu();
    }, { passive: true });

    const style = document.createElement('style');
    style.id = 'mobile-navigation-style';
    style.textContent = `
      .mobile-menu-toggle{
        display:none;
        align-items:center;
        justify-content:center;
        width:44px;
        height:44px;
        border:1px solid rgba(255,255,255,.16);
        border-radius:10px;
        background:#0b2135;
        color:#fff;
        font-size:1.55rem;
        line-height:1;
        cursor:pointer;
      }
      .mobile-menu-toggle:hover,
      .mobile-menu-toggle:focus-visible{
        border-color:#38bdf8;
        outline:2px solid rgba(56,189,248,.28);
        outline-offset:2px;
      }
      @media(max-width:900px){
        header nav{position:relative;}
        .mobile-menu-toggle{display:inline-flex;flex:0 0 auto;}
        header .navlinks{
          display:none!important;
          position:absolute;
          top:calc(100% + 1px);
          left:0;
          right:0;
          z-index:100;
          flex-direction:column;
          gap:4px;
          padding:10px;
          border:1px solid rgba(255,255,255,.12);
          border-top:0;
          border-radius:0 0 14px 14px;
          background:rgba(7,17,31,.98);
          box-shadow:0 18px 36px rgba(0,0,0,.35);
          backdrop-filter:blur(14px);
        }
        header .navlinks.is-open{display:flex!important;}
        header .navlinks a{
          display:block;
          width:100%;
          padding:11px 13px;
          border-radius:9px;
          color:#dceaf5;
          text-align:left;
        }
        header .navlinks a:hover,
        header .navlinks a:focus-visible{
          color:#fff;
          background:rgba(56,189,248,.12);
          outline:none;
        }
      }
    `;
    document.head.appendChild(style);
  };

  let pageInfo = 'Version 1.0';
  if (match) {
    const type = match[1].toLowerCase();
    const number = match[2];
    pageInfo = type === 'lab'
      ? `MATLAB Lab ${number} • Lecture ${number} • Version 1.0`
      : `Lecture ${number} • MATLAB Lab ${number} • Version 1.0`;
  }

  if (isHomePage) {
    document.getElementById('digital-library')?.remove();
    document.querySelectorAll('[data-archive-link],[data-archive-button]')
      .forEach(element => element.remove());
    addArchiveProfileCard();
    initMobileNavigation();
  }

  const footer = document.createElement('footer');
  footer.className = 'site-footer course-footer';
  footer.innerHTML = `
    <div class="site-footer-inner">
      <div class="footer-title">AI Applications in Electrical Power Systems</div>
      <div class="footer-subtitle" lang="ar" dir="rtl">تطبيقات الذكاء الاصطناعي في أنظمة الطاقة الكهربائية</div>
      <div class="footer-info">${pageInfo}</div>
      <div class="footer-copy">© ${yearText} Aouss Gabash. All Rights Reserved.</div>
    </div>`;

  const existingFooter = document.querySelector('footer');
  if (existingFooter) existingFooter.replaceWith(footer);
  else document.body.appendChild(footer);

  initMathRendering();
})();

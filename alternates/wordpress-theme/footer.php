<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <img src="<?php echo esc_url( get_template_directory_uri() . '/assets/logo.png' ); ?>" alt="Facilite Contábil" class="footer-logo">
        <p class="footer-tagline"><?php echo esc_html( facilite_get( 'footer_tagline', 'Contabilidade para empresas que precisam de decisão, não só de guia paga.' ) ); ?></p>
      </div>
      <div class="footer-col">
        <h4>Contatos</h4>
        <ul>
          <li><a href="<?php echo esc_url( facilite_wa_link( 'Olá, quero falar com um especialista para avaliar a estrutura da minha empresa.' ) ); ?>" target="_blank"><?php echo esc_html( facilite_get( 'telefone_display', '(11) 9 9733-2100' ) ); ?></a></li>
          <li><a href="mailto:<?php echo esc_attr( facilite_get( 'email_contato', 'contato@facilitecontabil.com.br' ) ); ?>"><?php echo esc_html( facilite_get( 'email_contato', 'contato@facilitecontabil.com.br' ) ); ?></a></li>
        </ul>
        <h4 class="h4-second">Horário de Atendimento</h4>
        <ul>
          <li><?php echo esc_html( facilite_get( 'horario_1', 'Segunda à quinta, 08h às 18h' ) ); ?></li>
          <li><?php echo esc_html( facilite_get( 'horario_2', 'Sexta, 08h às 17h' ) ); ?></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Onde Estamos?</h4>
        <ul>
          <li><?php echo wp_kses_post( facilite_get( 'endereco', 'Rua Vigário João José Rodrigues, 694<br>Centro, Jundiaí/SP.' ) ); ?></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p><?php echo esc_html( facilite_get( 'copyright', '© 2026 Facilite Contábil. Todos os direitos reservados.' ) ); ?></p>
      <a href="<?php echo esc_url( get_privacy_policy_url() ? get_privacy_policy_url() : '#' ); ?>">Política de Privacidade</a>
    </div>
  </div>
</footer>

<!-- ══════════ FLOATING WA ══════════ -->
<div class="wa-float">
  <a href="https://wa.me/5511997332100?text=Olá,%20quero%20falar%20com%20um%20especialista%20para%20avaliar%20a%20estrutura%20da%20minha%20empresa." target="_blank" rel="noopener" class="wa-float-btn">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
    <span>Fale com nosso especialista</span>
  </a>
</div>

<script>
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  function toggleFaq(el) {
    const item = el.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.07 });
  document.querySelectorAll('.fade-up').forEach(el => io.observe(el));

  /* ── Reviews auto carousel (center focus, infinite loop) ── */
  (function() {
    const track = document.getElementById('reviews-track');
    if (!track) return;
    const originals = [...track.children];
    const n = originals.length;
    if (n < 2) return;

    // clones for a seamless center loop: [cloneLast] [originals...] [cloneFirst] [cloneSecond]
    const cloneLast = originals[n - 1].cloneNode(true);
    track.insertBefore(cloneLast, originals[0]);
    track.appendChild(originals[0].cloneNode(true));
    track.appendChild(originals[1].cloneNode(true));
    const cards = [...track.children];

    let pos = 1;        // first real card
    let timer = null;

    function layout(animate) {
      const card = cards[pos];
      if (!card) return;
      track.style.transition = animate ? '' : 'none';
      const carouselW = track.parentElement.offsetWidth;
      const offset = carouselW / 2 - card.offsetLeft - card.offsetWidth / 2;
      track.style.transform = 'translateX(' + offset + 'px)';
      cards.forEach((c, i) => c.classList.toggle('is-active', i === pos));
      const real = ((pos - 1) % n + n) % n;
      dots.forEach((d, i) => d.classList.toggle('active', i === real));
    }

    // dots
    const dotsWrap = document.getElementById('reviews-dots');
    const dots = [];
    if (dotsWrap) {
      for (let i = 0; i < n; i++) {
        const b = document.createElement('button');
        b.setAttribute('aria-label', 'Avaliação ' + (i + 1));
        b.addEventListener('click', () => { pos = i + 1; layout(true); restart(); });
        dotsWrap.appendChild(b);
        dots.push(b);
      }
    }

    function next() {
      pos++;
      layout(true);
      if (pos >= n + 1) {                         // advanced onto leading clone → snap back
        setTimeout(() => { pos = 1; layout(false); }, 700);
      }
    }
    function start() { clearInterval(timer); timer = setInterval(next, 3000); }
    function restart() { start(); }

    // settle layout then animate
    requestAnimationFrame(() => { layout(false); requestAnimationFrame(() => layout(false)); });
    window.addEventListener('resize', () => layout(false));
    start();
  })();

  /* ── Services sequence animation ── */
  const svcSection = document.querySelector('.services');
  if (svcSection) {
    const bar   = svcSection.querySelector('.eyebrow-line');
    const label = svcSection.querySelector('.eyebrow span');
    const title = svcSection.querySelector('.display-title');
    const cards = svcSection.querySelectorAll('.service-card');

    const svcObs = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      bar.classList.add('s-draw');
      setTimeout(() => label.classList.add('s-show'), 680);
      setTimeout(() => title.classList.add('s-show'), 980);
      cards.forEach((c, i) => setTimeout(() => c.classList.add('s-enter'), 1200 + i * 90));
      svcObs.unobserve(svcSection);
    }, { threshold: 0.08 });
    svcObs.observe(svcSection);
  }

  /* ── Hero chips removed ── */

  /* ── Universal eyebrow line draw (all sections except services) ── */
  document.querySelectorAll('.eyebrow-line').forEach(bar => {
    if (bar.closest('.services')) return;
    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      bar.classList.add('drawn');
      obs.unobserve(bar);
    }, { threshold: 0.5 });
    obs.observe(bar);
  });

  function makeAnim(selector, readyFn, threshold) {
    const sec = document.querySelector(selector);
    if (!sec) return;
    sec.classList.add('anim-r');
    const obs = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      readyFn(sec);
      obs.unobserve(sec);
    }, { threshold: threshold || 0.05 });
    obs.observe(sec);
  }

  /* ── Entrega: bounce stagger ── */
  makeAnim('.entrega', sec => {
    sec.querySelectorAll('.entrega-card').forEach((c, i) =>
      setTimeout(() => c.classList.add('b-in'), i * 115));
  }, 0.01);

  /* ── Operations: spreadsheet cell flash ── */
  makeAnim('.operations', sec => {
    sec.querySelectorAll('.op-card').forEach((c, i) =>
      setTimeout(() => c.classList.add('c-in'), i * 72));
  }, 0.03);

  /* ── Vision quote: wipe reveal ── */
  makeAnim('.vision', sec => {
    const q = sec.querySelector('.vision-quote');
    if (q) q.classList.add('w-in');
  }, 0.1);

  /* ── FAQ: stagger slide-in ── */
  makeAnim('.faq', sec => {
    sec.querySelectorAll('.faq-item').forEach((el, i) =>
      setTimeout(() => el.classList.add('fi-in'), i * 75));
  }, 0.03);

  /* ── CTA band: split slide ── */
  makeAnim('.cta-band', sec => {
    sec.querySelector('h2').classList.add('show');
    sec.querySelector('.btn-wa').classList.add('show');
  }, 0.15);

  /* ── Cases: scale pop ── */
  makeAnim('.cases', sec => {
    const t = sec.querySelector('.display-title');
    const l = sec.querySelector('.section-lead');
    if (t) t.classList.add('sc-in');
    if (l) l.classList.add('sl-in');
  }, 0.1);

  /* ── CTA Final: cascade ── */
  makeAnim('.cta-final', sec => {
    sec.querySelector('h2').classList.add('show');
    sec.querySelector('.lead').classList.add('show');
    sec.querySelector('.btn-final').classList.add('show');
  }, 0.1);

  /* ── Cred strip counter animation ── */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function runCounter(el, from, to, suffix, duration) {
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(from + (to - from) * easeOutCubic(t)) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function runTypewriter(el, text) {
    el.textContent = '';
    [...text].forEach((ch, i) => setTimeout(() => { el.textContent += ch; }, i * 130));
  }

  const credObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const strip = entry.target;
      strip.classList.add('animated');
      strip.querySelectorAll('.cred-num').forEach((el, i) => {
        const delay = i * 160;
        if (el.dataset.type === 'text') {
          el.textContent = '';
          setTimeout(() => runTypewriter(el, el.dataset.text), delay + 280);
        } else {
          const to  = parseInt(el.dataset.count, 10);
          const from = el.dataset.from ? parseInt(el.dataset.from, 10) : 0;
          const suffix = el.dataset.suffix || '';
          el.textContent = from + suffix;
          const dur = to === 0 ? 900 : 1500;
          setTimeout(() => runCounter(el, from, to, suffix, dur), delay + 200);
        }
      });
      credObserver.unobserve(strip);
    });
  }, { threshold: 0.5 });

  const credStrip = document.querySelector('.cred-strip');
  if (credStrip) credObserver.observe(credStrip);

  // ── Tech mockup animation ──
  const techMockup = document.getElementById('tech-mockup');
  if (techMockup) {
    const bars = techMockup.querySelectorAll('.tech-chart-bar');
    let techDone = false;
    function triggerTechAnim() {
      if (techDone) return;
      const r = techMockup.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.88 && r.bottom > 0) {
        techDone = true;
        techMockup.classList.add('tech-animated');
        setTimeout(() => {
          bars.forEach((bar, i) => {
            setTimeout(() => { bar.style.height = bar.dataset.h; }, i * 130);
          });
        }, 1300);
        window.removeEventListener('scroll', triggerTechAnim, { passive: true });
      }
    }
    window.addEventListener('scroll', triggerTechAnim, { passive: true });
    triggerTechAnim(); // dispara imediatamente se já visível
  }

  document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-submit');
    const original = btn.textContent;
    btn.textContent = '✓ Enviado com sucesso!';
    btn.style.background = '#2AFFB0';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.disabled = false;
      this.reset();
    }, 3500);
  });
</script>

<?php wp_footer(); ?>
</body>
</html>

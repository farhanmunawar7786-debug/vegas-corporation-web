/* ==========================================================================
   VEGAS CORPORATION — Interactive Scripts
   ========================================================================== */
(function () {
  const WA_NUMBER = '918884215999';

  // Sticky header shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Mobile drawer
  const drawer = document.getElementById('mobileDrawer');
  const openBtn = document.getElementById('mobileOpenBtn');
  const closeBtn = document.getElementById('mobileCloseBtn');
  const backdrop = document.getElementById('mobileBackdrop');
  const toggleDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (openBtn) openBtn.addEventListener('click', () => toggleDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleDrawer(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleDrawer(false));

  // Services dropdown click support for touch/keyboard
  const dropdown = document.querySelector('.nav-item-dropdown');
  const dropTrigger = document.querySelector('.nav-dropdown-trigger');
  if (dropdown && dropTrigger) {
    dropTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      dropdown.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) dropdown.classList.remove('open');
    });
  }

  // Scroll Reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Category filter buttons (Services & Projects pages)
  document.querySelectorAll('[data-filter-group]').forEach((group) => {
    const targetId = group.getAttribute('data-filter-group');
    const container = document.getElementById(targetId);
    if (!container) return;
    const buttons = group.querySelectorAll('.filter-btn');
    const cards = container.querySelectorAll('[data-category]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        cards.forEach((card) => {
          const cats = (card.getAttribute('data-category') || '').split(' ');
          const show = filter === 'all' || cats.includes(filter);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  });

  // FAQ accordion
  document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Toast helper
  const showToast = (msg) => {
    let t = document.getElementById('vcToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'vcToast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 3600);
  };

  // Interactive Indicative Cost Estimator
  const estForm = document.getElementById('estimatorForm');
  if (estForm) {
    const rateMap = {
      'Structural Steel Fabrication': [115, 165, 'per sq.ft (indicative)'],
      'PEB & Industrial Sheds': [180, 260, 'per sq.ft (turnkey range)'],
      'MS & SS Gates': [1600, 3200, 'per sq.ft / custom'],
      'Rolling Shutters': [220, 460, 'per sq.ft'],
      'MS & SS Railings': [850, 1850, 'per rft'],
      'Mezzanine Floors': [190, 290, 'per sq.ft'],
      'Facade Cladding & Glazing': [340, 620, 'per sq.ft'],
      'Architectural Canopies': [450, 880, 'per sq.ft'],
      'Stainless Steel Fabrication': [420, 950, 'per kg / custom'],
      'CNC Laser Cutting': [95, 240, 'per sq.ft'],
      'Scaffolding & MEP Supports': [110, 180, 'per kg / custom'],
      'Fire Escape Staircases': [135, 210, 'per kg / fabricated'],
    };

    const fmtINR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

    const updateEstimate = () => {
      const service = document.getElementById('estService').value;
      const area = Math.max(50, parseFloat(document.getElementById('estArea').value) || 500);
      const tierMult = parseFloat(document.getElementById('estFinish').value) || 1;
      const [lo, hi, unit] = rateMap[service] || [140, 240, 'per sq.ft'];
      const min = lo * area * tierMult;
      const max = hi * area * tierMult;
      const out = document.getElementById('estRange');
      const unitOut = document.getElementById('estUnit');
      if (out) out.textContent = `${fmtINR(min)} – ${fmtINR(max)}`;
      if (unitOut) unitOut.textContent = `Indicative ${service} budget (${area.toLocaleString('en-IN')} units, ${unit}). Final quote after free site inspection.`;
    };

    ['estService', 'estArea', 'estFinish'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', updateEstimate);
        el.addEventListener('change', updateEstimate);
      }
    });
    updateEstimate();

    estForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('estService').value;
      const area = document.getElementById('estArea').value || '500';
      const finishSel = document.getElementById('estFinish');
      const finishLabel = finishSel.options[finishSel.selectedIndex].text;
      const name = document.getElementById('estName').value.trim() || 'Website Visitor';
      const phone = document.getElementById('estPhone').value.trim();
      const location = document.getElementById('estLocation').value.trim() || 'Bengaluru';
      const range = document.getElementById('estRange').textContent;

      const text = `Hi Vegas Corporation, I would like a formal quotation.\n\nName: ${name}${phone ? '\nPhone: ' + phone : ''}\nLocation: ${location}\nService: ${service}\nApprox. Quantity/Area: ${area}\nFinish Grade: ${finishLabel}\nWebsite Estimate Shown: ${range}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast('Opening WhatsApp with your project estimate!');
    });
  }

  // Contact page form → WhatsApp / Mailto
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('cfName').value || '').trim();
      const phone = (document.getElementById('cfPhone').value || '').trim();
      const email = (document.getElementById('cfEmail').value || '').trim();
      const service = (document.getElementById('cfService').value || 'General Fabrication').trim();
      const msg = (document.getElementById('cfMsg').value || '').trim();
      const text = `Hi Vegas Corporation,\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nProject Details:\n${msg}`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      showToast('Enquiry ready in WhatsApp — our team responds promptly!');
      contactForm.reset();
    });
  }
})();

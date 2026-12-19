/* AutomateFlows — Lightweight Interactive Controls */
(function () {
  // 1. Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
    try {
      localStorage.setItem('af-theme-v2', theme);
    } catch (e) {}
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      themeBtn.textContent = theme === 'dark' ? '☀' : '☾';
    }
  };

  const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  applyTheme(currentTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // 2. Mobile Navigation Toggle
  const burger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const open = navLinks.classList.toggle('mobile-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Hero Video (stays muted in background)

  // 4. Interactive Scope Builder
  const scopeButtons = document.querySelectorAll('.scope-option');
  const scopeTitle = document.getElementById('scopeTitle');
  const scopeDesc = document.getElementById('scopeDesc');
  const scopeList = document.getElementById('scopeDeliverables');
  const scopeTimeline = document.getElementById('scopeTimeline');
  const scopeHiddenInput = document.getElementById('selectedServicesInput');

  const catalog = {
    development: {
      label: 'Digital Development',
      deliverables: [
        'Web Development & E-commerce Development',
        'Application & Custom Software Development',
        'Performance, SEO & SSL deployment',
      ],
      weeks: [2, 4],
    },
    creative: {
      label: 'Creative Studio',
      deliverables: [
        'Graphic & Brand Design',
        'Video Editing & Motion Graphics',
        '3D Animation & VFX',
      ],
      weeks: [1, 3],
    },
    automation: {
      label: 'Business Automation',
      deliverables: [
        'CRM Development & Integration',
        'WhatsApp Chatbot & Automated Follow-Ups',
        'Workflow & Business Process Automation',
      ],
      weeks: [1, 2],
    },
  };

  const updateScope = () => {
    if (!scopeButtons.length || !scopeTitle || !scopeDesc || !scopeList || !scopeTimeline) {
      return;
    }
    const active = Array.from(scopeButtons)
      .filter((btn) => btn.getAttribute('aria-pressed') === 'true')
      .map((btn) => btn.dataset.service);

    if (active.length === 0) {
      scopeTitle.textContent = 'Select at least one pillar';
      scopeDesc.textContent = 'Pick any combination of our three core services to see your tailored build plan.';
      scopeList.innerHTML = '<li>Choose Digital Development, Creative Studio, or Automation & CRM</li>';
      scopeTimeline.textContent = 'Timeline: Custom';
      if (scopeHiddenInput) scopeHiddenInput.value = '';
      return;
    }

    const names = active.map((k) => catalog[k].label);
    const minW = active.reduce((sum, k) => sum + catalog[k].weeks[0], 0);
    const maxW = active.reduce((sum, k) => sum + catalog[k].weeks[1], 0);

    scopeTitle.textContent =
      active.length === 3
        ? 'Full-Stack Studio Package'
        : active.length === 2
        ? 'Dual-Pillar Growth Build'
        : catalog[active[0]].label;

    scopeDesc.textContent = `${active.length} of 3 core pillars selected, built as one connected system.`;
    scopeList.innerHTML = active
      .flatMap((k) => catalog[k].deliverables.slice(0, active.length === 1 ? 3 : 2))
      .map((item) => `<li>${item}</li>`)
      .join('');
    scopeTimeline.textContent = `Estimated delivery: ${minW}–${maxW} weeks`;
    if (scopeHiddenInput) scopeHiddenInput.value = names.join(' + ');
  };

  scopeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      btn.setAttribute('aria-pressed', String(!pressed));
      updateScope();
    });
  });

  updateScope();

  // Optional Contact Page Service Pills
  const contactServicePills = document.querySelectorAll('.contact-service-pill');
  if (contactServicePills.length && scopeHiddenInput) {
    const syncContactServices = () => {
      const selected = Array.from(contactServicePills)
        .filter((btn) => btn.getAttribute('aria-pressed') === 'true')
        .map((btn) => btn.dataset.serviceLabel);
      scopeHiddenInput.value = selected.join(' + ');
    };
    contactServicePills.forEach((btn) => {
      btn.addEventListener('click', () => {
        const pressed = btn.getAttribute('aria-pressed') === 'true';
        btn.setAttribute('aria-pressed', String(!pressed));
        syncContactServices();
      });
    });
    syncContactServices();
  }

  // 5. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      const icon = trigger.querySelector('.faq-icon');
      if (icon) icon.textContent = isOpen ? '−' : '+';
    });
  });

  // 6. Booking Form Submission with Required Fields & Real Domain Verification
  const bookForm = document.getElementById('bookForm');
  const formStatus = document.getElementById('formStatus');
  const submitBtn = document.getElementById('bookSubmitBtn');

  const disposableDomains = new Set([
    'mailinator.com',
    'tempmail.com',
    'guerrillamail.com',
    '10minutemail.com',
    'yopmail.com',
    'trashmail.com',
    'sharklasers.com',
    'example.com',
    'test.com',
  ]);

  const setStatus = (msg, isError = false) => {
    if (!formStatus) return;
    formStatus.classList.toggle('is-error', isError);
    formStatus.innerHTML = msg;
  };

  const verifyDomainExists = async (domain) => {
    try {
      const mxRes = await fetch(
        `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=MX`
      );
      if (mxRes.ok) {
        const mxData = await mxRes.json();
        if (mxData.Status === 0 && Array.isArray(mxData.Answer) && mxData.Answer.length > 0) {
          return true;
        }
        if (mxData.Status === 3) {
          // NXDOMAIN: domain does not exist
          return false;
        }
      }
      const aRes = await fetch(
        `https://dns.google/resolve?name=${encodeURIComponent(domain)}&type=A`
      );
      if (aRes.ok) {
        const aData = await aRes.json();
        return aData.Status === 0 && Array.isArray(aData.Answer) && aData.Answer.length > 0;
      }
      return true;
    } catch (err) {
      // If offline or DNS endpoint blocked, allow non-blocked well-formed domains
      return true;
    }
  };

  if (bookForm && formStatus) {
    bookForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('clientName')?.value || '').trim();
      const email = (document.getElementById('clientEmail')?.value || '').trim();
      const brief = (document.getElementById('clientBrief')?.value || '').trim();
      const services = (scopeHiddenInput?.value || 'General Enquiry').trim();

      if (!name || !email || !brief) {
        setStatus('Please complete Name, Email Address, and Project Description.', true);
        return;
      }

      const emailMatch = email.match(/^[^\s@]+@([a-zA-Z0-9.-]+\.[a-zA-Z]{2,})$/);
      if (!emailMatch) {
        setStatus('Please enter a valid email address.', true);
        return;
      }

      const domain = emailMatch[1].toLowerCase();
      if (disposableDomains.has(domain)) {
        setStatus(
          `Disposable or placeholder domains (@${domain}) are not accepted. Please enter a real email.`,
          true
        );
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verifying email...';
      }
      setStatus('Checking email domain...', false);

      const isRealDomain = await verifyDomainExists(domain);

      if (!isRealDomain) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Request Strategy Call';
        }
        setStatus(
          `The domain "@${domain}" does not appear to be a real email domain. Please enter a valid email.`,
          true
        );
        return;
      }

      if (submitBtn) {
        submitBtn.textContent = 'Sending message...';
      }
      setStatus('Sending your message...', false);

      try {
        const res = await fetch('https://formsubmit.co/ajax/automateflows.in@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            services,
            message: brief,
            _subject: `AutomateFlows Strategy Call - ${name}`,
            _replyto: email,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === false || data.success === 'false') {
          throw new Error(data.message || 'Unable to send message right now.');
        }

        setStatus('Your message has been sent.', false);
        bookForm.reset();
        updateScope();
      } catch (err) {
        setStatus(
          'Could not send right now. Please try again or email automateflows.in@gmail.com directly.',
          true
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Request Strategy Call';
        }
      }
    });
  }

  // 7. Sticky Scroll-to-Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    const toggleScrollBtn = () => {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 360);
    };
    window.addEventListener('scroll', toggleScrollBtn, { passive: true });
    toggleScrollBtn();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 8. Blog Category Filter
  const blogFilterBtns = document.querySelectorAll('.blog-filter-btn');
  const blogCards = document.querySelectorAll('.blog-card[data-category]');
  if (blogFilterBtns.length && blogCards.length) {
    blogFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        blogFilterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        blogCards.forEach((card) => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }
})();

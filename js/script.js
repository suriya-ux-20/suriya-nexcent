/* ==========================================================================
   Nexcent — Membership Management Platform
   Author: Suriya Kumar
   Version: 2.0.0
   Tech: Pure Vanilla JavaScript (ES6+)
   Copyright (c) 2026 Suriya Kumar. All rights reserved.
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     Structured Data (Testimonials & Insight Articles)
     ------------------------------------------------------------------------ */
  const TESTIMONIALS = [
    {
      quote:
        'Nexcent has completely transformed how we manage our organization. The automated workflows and seamless member onboarding have saved our team hundreds of administrative hours this year alone. It’s an indispensable tool for any growing community.',
      author: 'Sarah Jenkins',
      role: 'Operations Director, Global Community Network',
      image: 'assets/images/avatar-sarah.jpg',
      alt: 'Sarah Jenkins, Operations Director',
    },
    {
      quote:
        'We used to struggle with scattered data and inefficient communication. Nexcent brought everything under one roof. The intuitive dashboard and powerful analytics have given us unprecedented insights into our membership growth.',
      author: 'David Chen',
      role: 'Co-Founder, Elevate Tech Hub',
      image: 'assets/images/avatar-david.jpg',
      alt: 'David Chen, Co-Founder of Elevate Tech Hub',
    },
    {
      quote:
        'The reliability and speed of Nexcent’s platform are unmatched. Our community members constantly praise the smooth experience. It’s refreshing to use software that actually delivers on its promises.',
      author: 'Maria Rodriguez',
      role: 'CEO, Connective Solutions',
      image: 'assets/images/avatar-maria.jpg',
      alt: 'Maria Rodriguez, CEO of Connective Solutions',
    },
    {
      quote:
        'After evaluating over a dozen membership platforms, Nexcent was the clear winner. Their commitment to security, combined with remarkably responsive support, makes them a partner we can truly rely on.',
      author: 'James Wilson',
      role: 'Executive Director, Apex Associations',
      image: 'assets/images/avatar-james.jpg',
      alt: 'James Wilson, Executive Director of Apex Associations',
    },
  ];

  const ARTICLES = {
    trust: {
      tag: 'Security',
      title: 'The Architecture of Trust: Elevating Your Safeguarding Standards',
      meta: '5 min read · Published by Suriya Kumar',
      image: 'assets/images/insight-security.jpg',
      alt: 'Modern architecture with a glowing digital security shield',
      paragraphs: [
        'Trust is the foundation of every lasting membership organization. When members share contact records, payment histories, and event participation data, they expect clear governance and dependable safeguards at every step.',
        'Start by adopting least-privilege access controls across chapters and volunteers. Event organizers should see the rosters they need without exposing billing records or sensitive administrative settings.',
        'Pair role-based access with transparent communication. Publishing clear privacy notices, audit summaries, and straightforward renewal receipts helps turn security practices into a visible competitive advantage that strengthens long-term retention.',
      ],
    },
    growth: {
      tag: 'Analytics',
      title: 'Mastering Membership Growth with Data-Driven Precision',
      meta: '6 min read · Published by Suriya Kumar',
      image: 'assets/images/insight-analytics.jpg',
      alt: 'Glassmorphism analytics dashboard displaying growth trends',
      paragraphs: [
        'Growth rarely happens by accident. Organizations that sustain double-digit annual expansion track three core signals consistently: onboarding completion rate, 90-day engagement depth, and renewal cohort health.',
        'Instead of drowning teams in raw spreadsheets, consolidate weekly metrics into a concise snapshot that highlights members who have not opened an announcement or RSVP’d to an event in the last quarter.',
        'Early outreach to quiet members consistently delivers a higher return than last-minute renewal discounts—keeping communities vibrant while reducing avoidable churn.',
      ],
    },
    blueprint: {
      tag: 'Strategy',
      title: 'Building a Premium Community Experience: A Blueprint for Excellence',
      meta: '4 min read · Published by Suriya Kumar',
      image: 'assets/images/insight-strategy.jpg',
      alt: 'Leadership team discussing community growth strategy in a boardroom',
      paragraphs: [
        'A premium member experience is defined less by flashy features and more by removing everyday friction. Fast mobile pages, clear typography, predictable navigation, and accessible contrast tell members their time is respected.',
        'Design your onboarding sequence like a thoughtful host: greet new members with one clear first action, introduce them to relevant local chapters, and celebrate their first milestone automatically.',
        'When technology handles repetitive coordination quietly in the background, community leaders can focus on mentorship, partnerships, and meaningful events.',
      ],
    },
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  function setFieldError(inputEl, hasError) {
    const group = inputEl?.closest('.form-group');
    if (!group) return;
    group.classList.toggle('has-error', hasError);
  }

  /* ------------------------------------------------------------------------
     1. Theme Switcher (Light / Dark)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    const saved = localStorage.getItem('nexcent-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');

    document.documentElement.setAttribute('data-theme', initial);

    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('nexcent-theme', next);
      showToast(`Switched to ${next} mode`);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Back-to-Top Button
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const header = document.getElementById('site-header');
    const backToTop = document.getElementById('back-to-top');

    const update = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 420);
    };

    window.addEventListener('scroll', update, { passive: true });
    update();

    if (backToTop) {
      backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Accessible Dropdown Menus
     ------------------------------------------------------------------------ */
  function initDropdowns() {
    const dropdowns = document.querySelectorAll('[data-dropdown]');
    if (!dropdowns.length) return;

    const closeAll = (except = null) => {
      dropdowns.forEach((dd) => {
        if (dd !== except) {
          dd.classList.remove('is-open');
          const btn = dd.querySelector('.nav-dropdown-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });
    };

    dropdowns.forEach((dd) => {
      const trigger = dd.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = dd.classList.contains('is-open');
        closeAll(dd);
        dd.classList.toggle('is-open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });

      dd.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => closeAll());
      });
    });

    document.addEventListener('click', () => closeAll());
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeAll();
    });
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-nav');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    };

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) setOpen(false);
    });

    drawer.querySelectorAll('a, button[data-open-auth]').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     5. Hero Carousel (3 Slides)
     ------------------------------------------------------------------------ */
  function initHeroCarousel() {
    const slider = document.getElementById('hero-slider');
    const slides = document.querySelectorAll('[data-hero-slide]');
    const dots = document.querySelectorAll('[data-hero-dot]');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');

    if (!slider || slides.length < 2) return;

    let current = 0;
    let timer = null;

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
      dots.forEach((dot, i) => {
        const active = i === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    };

    const startAuto = () => {
      stopAuto();
      timer = setInterval(() => showSlide(current + 1), 6500);
    };

    const stopAuto = () => {
      if (timer) clearInterval(timer);
    };

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showSlide(current + 1);
        startAuto();
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.heroDot);
        showSlide(idx);
        startAuto();
      });
    });

    slider.addEventListener('mouseenter', stopAuto);
    slider.addEventListener('mouseleave', startAuto);

    startAuto();
  }

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. Animated Metric Counters
     ------------------------------------------------------------------------ */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count-target]');
    if (!counters.length) return;

    const formatter = new Intl.NumberFormat('en-US');

    const animate = (el) => {
      const target = Number(el.dataset.countTarget) || 0;
      const duration = 1500;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatter.format(Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      };

      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        el.textContent = formatter.format(Number(el.dataset.countTarget) || 0);
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     8. Testimonial Carousel with Progress Bar
     ------------------------------------------------------------------------ */
  function initTestimonials() {
    const card = document.getElementById('testimonial-card');
    const avatar = document.getElementById('testimonial-avatar');
    const quote = document.getElementById('testimonial-quote');
    const author = document.getElementById('testimonial-author');
    const role = document.getElementById('testimonial-role');
    const dotsWrap = document.getElementById('testimonial-dots');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    const progress = document.getElementById('testimonial-progress');

    if (!card || !avatar || !quote || !author || !role || !dotsWrap) return;

    let current = 0;
    let timer = null;
    const INTERVAL = 8000;

    dotsWrap.innerHTML = '';
    TESTIMONIALS.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `slider-dot${idx === 0 ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.setAttribute('aria-label', `Read testimonial from ${item.author}`);
      btn.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(btn);
    });

    const dots = dotsWrap.querySelectorAll('.slider-dot');

    const restartProgress = () => {
      if (!progress) return;
      progress.classList.remove('is-running');
      void progress.offsetWidth;
      progress.classList.add('is-running');
    };

    const goTo = (index) => {
      const nextIndex = (index + TESTIMONIALS.length) % TESTIMONIALS.length;
      if (nextIndex === current) return;
      current = nextIndex;
      const item = TESTIMONIALS[current];

      card.classList.add('is-transitioning');
      setTimeout(() => {
        avatar.src = item.image;
        avatar.alt = item.alt;
        quote.textContent = `“${item.quote}”`;
        author.textContent = item.author;
        role.textContent = item.role;
        dots.forEach((d, i) => {
          const active = i === current;
          d.classList.toggle('is-active', active);
          d.setAttribute('aria-selected', String(active));
        });
        card.classList.remove('is-transitioning');
      }, 260);

      startAuto();
    };

    const startAuto = () => {
      stopAuto();
      restartProgress();
      timer = setInterval(() => goTo(current + 1), INTERVAL);
    };

    const stopAuto = () => {
      if (timer) clearInterval(timer);
      if (progress) progress.classList.remove('is-running');
    };

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    card.addEventListener('mouseenter', stopAuto);
    card.addEventListener('mouseleave', startAuto);

    startAuto();
  }

  /* ------------------------------------------------------------------------
     9. FAQ Accordion
     ------------------------------------------------------------------------ */
  function initFaq() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      if (!btn || !answer) return;

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        items.forEach((other) => {
          other.classList.remove('is-open');
          const ob = other.querySelector('.faq-question');
          const oa = other.querySelector('.faq-answer');
          if (ob) ob.setAttribute('aria-expanded', 'false');
          if (oa) oa.style.maxHeight = '0px';
        });

        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = `${answer.scrollHeight}px`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Modals (Auth & Article Reader)
     ------------------------------------------------------------------------ */
  function initModals() {
    const closeModal = (modal) => {
      if (!modal) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    const openModal = (modal) => {
      if (!modal) return;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeModal(backdrop);
      });
      backdrop.querySelectorAll('[data-close-modal]').forEach((btn) => {
        btn.addEventListener('click', () => closeModal(backdrop));
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.is-open').forEach(closeModal);
      }
    });

    // Auth Modal
    const authModal = document.getElementById('auth-modal');
    const authForm = document.getElementById('auth-form');
    const authTabs = document.querySelectorAll('[data-auth-tab]');
    const nameGroup = document.getElementById('auth-name-group');
    const nameInput = document.getElementById('auth-name');
    const emailInput = document.getElementById('auth-email');
    const passwordInput = document.getElementById('auth-password');
    const submitBtn = document.getElementById('auth-submit-btn');

    let authMode = 'login';

    const setAuthMode = (mode) => {
      authMode = mode;
      authTabs.forEach((tab) => {
        const active = tab.dataset.authTab === mode;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      });
      if (nameGroup) nameGroup.style.display = mode === 'signup' ? 'flex' : 'none';
      if (submitBtn) submitBtn.textContent = mode === 'signup' ? 'Create Demo Account' : 'Login to Demo';
      [nameInput, emailInput, passwordInput].forEach((input) => setFieldError(input, false));
    };

    authTabs.forEach((tab) => {
      tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab));
    });

    document.querySelectorAll('[data-open-auth]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        setAuthMode(trigger.dataset.openAuth || 'login');
        openModal(authModal);
      });
    });

    if (authForm) {
      authForm.addEventListener('submit', (event) => {
        event.preventDefault();
        let valid = true;

        if (authMode === 'signup') {
          const badName = !nameInput.value.trim() || nameInput.value.trim().length < 2;
          setFieldError(nameInput, badName);
          if (badName) valid = false;
        }

        const badEmail = !EMAIL_REGEX.test(emailInput.value.trim());
        setFieldError(emailInput, badEmail);
        if (badEmail) valid = false;

        const badPass = passwordInput.value.length < 6;
        setFieldError(passwordInput, badPass);
        if (badPass) valid = false;

        if (!valid) return;

        const message =
          authMode === 'signup'
            ? `Demo account created for ${nameInput.value.trim()} (client-side preview).`
            : `Signed in as ${emailInput.value.trim()} (client-side preview).`;

        authForm.reset();
        closeModal(authModal);
        showToast(message);
      });
    }

    // Article Reader Modal
    const articleModal = document.getElementById('article-modal');
    const articleImg = document.getElementById('article-modal-image');
    const articleTag = document.getElementById('article-modal-tag');
    const articleTitle = document.getElementById('article-modal-title');
    const articleMeta = document.getElementById('article-modal-meta');
    const articleBody = document.getElementById('article-modal-body');
    const copyBtn = document.getElementById('copy-article-btn');

    let activeArticleTitle = '';

    document.querySelectorAll('[data-open-article]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.openArticle;
        const data = ARTICLES[key];
        if (!data || !articleModal) return;

        activeArticleTitle = data.title;
        articleImg.src = data.image;
        articleImg.alt = data.alt;
        articleTag.textContent = data.tag;
        articleTitle.textContent = data.title;
        articleMeta.textContent = data.meta;
        articleBody.innerHTML = data.paragraphs.map((p) => `<p>${p}</p>`).join('');

        openModal(articleModal);
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const shareText = `${activeArticleTitle} — ${window.location.href}`;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareText);
            showToast('Article link copied to clipboard!');
          } else {
            showToast('Copy ready from your browser address bar.');
          }
        } catch {
          showToast('Copy ready from your browser address bar.');
        }
      });
    }
  }

  const OWNER_EMAIL = 'kumarsuriya2006@gmail.com';
  const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${OWNER_EMAIL}`;

  /* ------------------------------------------------------------------------
     11. Newsletter Subscription Forms (All Pages -> FormSubmit Email)
     ------------------------------------------------------------------------ */
  function initNewsletterForms() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      const input = form.querySelector('input[type="email"]');
      const status = form.querySelector('.newsletter-status');
      const submitBtn = form.querySelector('button[type="submit"]');
      if (!input || !status) return;

      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        const email = input.value.trim();

        if (!EMAIL_REGEX.test(email)) {
          status.textContent = 'Please enter a valid email address.';
          status.className = 'newsletter-status is-error';
          input.focus();
          return;
        }

        status.textContent = 'Subscribing...';
        status.className = 'newsletter-status';
        if (submitBtn) submitBtn.disabled = true;

        const stored = JSON.parse(localStorage.getItem('nexcent-newsletter') || '[]');
        if (!stored.includes(email)) {
          stored.push(email);
          localStorage.setItem('nexcent-newsletter', JSON.stringify(stored));
        }

        try {
          const response = await fetch(FORMSUBMIT_ENDPOINT, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: 'New Newsletter Subscriber — Nexcent',
              _template: 'table',
              _captcha: 'false',
              subscriber_email: email,
              source_page: window.location.pathname || 'index.html',
            }),
          });

          const data = await response.json().catch(() => ({}));
          if (!response.ok || data.success === 'false') {
            throw new Error(data.message || 'Could not send email right now.');
          }

          status.textContent = `Thanks! ${email} has been sent to Suriya Kumar.`;
          status.className = 'newsletter-status is-success';
          input.value = '';
          showToast('Subscribed to Nexcent updates!');
        } catch (err) {
          status.textContent = `Saved locally (${email}). Note: check ${OWNER_EMAIL} to activate FormSubmit or email directly.`;
          status.className = 'newsletter-status is-error';
          showToast('Could not reach email service — saved locally.');
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Contact Page Form Validation & Live Email Delivery (FormSubmit)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const successCard = document.getElementById('contact-success');
    const successHeading = successCard?.querySelector('h3');
    const successText = document.getElementById('contact-success-text');
    const mailtoFallback = document.getElementById('contact-mailto-fallback');
    const resetBtn = document.getElementById('contact-reset-btn');
    const submitBtn = document.getElementById('contact-submit-btn');
    const formAlert = document.getElementById('contact-form-alert');
    const counter = document.getElementById('message-counter');

    if (!form || !successCard) return;

    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const orgEl = document.getElementById('contact-org');
    const topicEl = document.getElementById('contact-topic');
    const messageEl = document.getElementById('contact-message');
    const consentEl = document.getElementById('contact-consent');
    const honeyEl = form.querySelector('input[name="_honey"]');

    // Pre-select topic from URL query parameter (e.g. ?topic=membership)
    const params = new URLSearchParams(window.location.search);
    const topicParam = params.get('topic');
    if (topicParam && topicEl) {
      const optionExists = Array.from(topicEl.options).some((opt) => opt.value === topicParam);
      if (optionExists) topicEl.value = topicParam;
    }

    // Live character counter
    if (messageEl && counter) {
      const updateCounter = () => {
        counter.textContent = `${messageEl.value.length} / ${messageEl.maxLength || 800}`;
      };
      messageEl.addEventListener('input', updateCounter);
      updateCounter();
    }

    // Clear field errors on input
    [nameEl, emailEl, topicEl, messageEl, consentEl].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => setFieldError(el, false));
      el.addEventListener('change', () => setFieldError(el, false));
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (honeyEl && honeyEl.value) return; // Ignore bots

      let valid = true;

      const badName = nameEl.value.trim().length < 2;
      setFieldError(nameEl, badName);
      if (badName) valid = false;

      const badEmail = !EMAIL_REGEX.test(emailEl.value.trim());
      setFieldError(emailEl, badEmail);
      if (badEmail) valid = false;

      const badTopic = !topicEl.value;
      setFieldError(topicEl, badTopic);
      if (badTopic) valid = false;

      const badMsg = messageEl.value.trim().length < 15;
      setFieldError(messageEl, badMsg);
      if (badMsg) valid = false;

      const badConsent = !consentEl.checked;
      setFieldError(consentEl, badConsent);
      if (badConsent) valid = false;

      if (!valid) {
        showToast('Please check the highlighted fields.');
        return;
      }

      const refId = `NX-${Math.floor(100000 + Math.random() * 900000)}`;
      const entry = {
        refId,
        name: nameEl.value.trim(),
        email: emailEl.value.trim(),
        organization: orgEl ? orgEl.value.trim() : '',
        topic: topicEl.options[topicEl.selectedIndex]?.text || topicEl.value,
        message: messageEl.value.trim(),
        submittedAt: new Date().toISOString(),
      };

      const inquiries = JSON.parse(localStorage.getItem('nexcent-inquiries') || '[]');
      inquiries.push(entry);
      localStorage.setItem('nexcent-inquiries', JSON.stringify(inquiries));

      const mailtoSubject = encodeURIComponent(`[Nexcent ${refId}] ${entry.topic} — ${entry.name}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${entry.name}\nEmail: ${entry.email}\nOrganization: ${entry.organization || 'N/A'}\nTopic: ${entry.topic}\nReference: ${refId}\n\nMessage:\n${entry.message}`
      );
      const mailtoHref = `mailto:${OWNER_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

      const originalBtnLabel = submitBtn ? submitBtn.textContent : 'Send Message';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending message...';
      }
      if (formAlert) {
        formAlert.textContent = '';
        formAlert.className = 'newsletter-status';
      }

      try {
        const response = await fetch(FORMSUBMIT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `New Nexcent Inquiry (${refId}): ${entry.topic}`,
            _template: 'table',
            _captcha: 'false',
            _replyto: entry.email,
            reference_id: refId,
            name: entry.name,
            email: entry.email,
            organization: entry.organization || 'N/A',
            topic: entry.topic,
            message: entry.message,
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === 'false') {
          throw new Error(data.message || 'Email delivery needs one-time activation.');
        }

        if (successHeading) successHeading.textContent = 'Message sent!';
        if (mailtoFallback) mailtoFallback.style.display = 'none';
        form.style.display = 'none';
        successText.textContent = `Thank you, ${entry.name}! Your message (${refId}) has been delivered to ${OWNER_EMAIL}.`;
        successCard.classList.add('is-visible');
        showToast(`Message sent (${refId})!`);
      } catch (err) {
        if (successHeading) successHeading.textContent = 'Almost sent — open email app to confirm';
        if (mailtoFallback) {
          mailtoFallback.href = mailtoHref;
          mailtoFallback.style.display = 'inline-flex';
        }
        form.style.display = 'none';
        successText.textContent = `We saved your message (${refId}), but the online email relay could not confirm delivery yet (if this is the first submission, activate FormSubmit from ${OWNER_EMAIL}). You can also click below to send it directly through your email app.`;
        successCard.classList.add('is-visible');
        showToast('Saved! Click "Open in Email App" as backup.');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnLabel;
        }
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        if (counter) counter.textContent = `0 / ${messageEl?.maxLength || 800}`;
        if (mailtoFallback) mailtoFallback.style.display = 'none';
        successCard.classList.remove('is-visible');
        form.style.display = 'block';
      });
    }
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollChrome();
    initDropdowns();
    initMobileNav();
    initHeroCarousel();
    initScrollReveal();
    initCounters();
    initTestimonials();
    initFaq();
    initModals();
    initNewsletterForms();
    initContactForm();
  });
})();

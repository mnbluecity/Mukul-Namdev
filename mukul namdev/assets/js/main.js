/**
 * Mukul Namdev — Futuristic Prompt Engineer & AI Architect Portfolio
 * Dynamic Data Hydration + GSAP Animations + Micro-Interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Hydrate content from DataStore
  hydratePortfolioFromStore();

  // 2. Initialize UI subsystems
  initPreloader();
  initCustomCursor();
  initStickyHeader();
  initMobileMenu();
  initSmoothScroll();
  initMagneticButtons();
  initCardTilt();
  initGsapAnimations(prefersReducedMotion);
  initSkillsFilter();
  initModals();
  initContactForm();
  initCustomerReviewsForm();
});

/* ==========================================================================
   0. DYNAMIC DATA HYDRATION FROM DATASTORE
   ========================================================================== */
function hydratePortfolioFromStore() {
  if (typeof DataStore === 'undefined') return;

  const data = DataStore.get();
  if (!data || !data.profile) return;

  // Hydrate Profile & Hero
  const navBrandName = document.getElementById('navBrandName');
  const navBrandRole = document.getElementById('navBrandRole');
  const heroBadge = document.getElementById('heroBadge');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroIntro = document.getElementById('heroIntro');
  const chipName = document.getElementById('chipName');
  const profileImg = document.getElementById('profileImg');
  const aboutPortraitImg = document.getElementById('aboutPortraitImg');
  const headerDownloadCv = document.getElementById('headerDownloadCv');
  const mobileDownloadCv = document.getElementById('mobileDownloadCv');

  const heroWhatsapp = document.getElementById('heroWhatsapp');
  const heroInstagram = document.getElementById('heroInstagram');
  const heroGithub = document.getElementById('heroGithub');
  const heroLinkedin = document.getElementById('heroLinkedin');
  const heroYoutube = document.getElementById('heroYoutube');
  const heroTwitter = document.getElementById('heroTwitter');

  const mobileWhatsapp = document.getElementById('mobileWhatsapp');
  const mobileInstagram = document.getElementById('mobileInstagram');

  if (navBrandName) navBrandName.textContent = data.profile.name;
  if (navBrandRole) navBrandRole.textContent = data.profile.headline || data.profile.role;
  if (chipName) chipName.textContent = data.profile.name;

  if (profileImg && data.profile.heroPhotoUrl) {
    profileImg.src = data.profile.heroPhotoUrl;
  }
  if (aboutPortraitImg) {
    aboutPortraitImg.src = data.profile.aboutPhotoUrl || data.profile.heroPhotoUrl || 'assets/images/mukul-namdev.jpg';
  }

  // Hydrate Download CV buttons
  if (data.profile.cvUrl) {
    if (headerDownloadCv) {
      headerDownloadCv.href = data.profile.cvUrl;
      if (data.profile.cvFilename) headerDownloadCv.setAttribute('download', data.profile.cvFilename);
    }
    if (mobileDownloadCv) {
      mobileDownloadCv.href = data.profile.cvUrl;
      if (data.profile.cvFilename) mobileDownloadCv.setAttribute('download', data.profile.cvFilename);
    }
  }

  if (heroBadge) {
    heroBadge.innerHTML = `<span class="badge-pulse"></span> ${data.profile.badge}`;
  }
  if (heroSubtitle) heroSubtitle.textContent = data.profile.subtitle;
  if (heroIntro) heroIntro.textContent = data.profile.intro;

  // Hydrate Socials in Hero & Mobile Menu
  if (data.profile.social) {
    if (heroWhatsapp && data.profile.social.whatsapp) heroWhatsapp.href = data.profile.social.whatsapp;
    if (heroInstagram && data.profile.social.instagram) heroInstagram.href = data.profile.social.instagram;
    if (heroGithub) heroGithub.href = data.profile.social.github || '#';
    if (heroLinkedin) heroLinkedin.href = data.profile.social.linkedin || '#';
    if (heroYoutube) heroYoutube.href = data.profile.social.youtube || '#';
    if (heroTwitter) heroTwitter.href = data.profile.social.twitter || '#';

    if (mobileWhatsapp && data.profile.social.whatsapp) mobileWhatsapp.href = data.profile.social.whatsapp;
    if (mobileInstagram && data.profile.social.instagram) mobileInstagram.href = data.profile.social.instagram;
  }

  // Hydrate About Section
  const aboutLead = document.getElementById('aboutLead');
  const aboutStoryP1 = document.getElementById('aboutStoryP1');
  const aboutStoryP2 = document.getElementById('aboutStoryP2');
  const aboutQuote = document.getElementById('aboutQuote');

  if (data.profile.about) {
    if (aboutLead) aboutLead.innerHTML = data.profile.about.lead.replace('Mukul Namdev', `<strong>${data.profile.name}</strong>`);
    if (aboutStoryP1) aboutStoryP1.textContent = data.profile.about.storyP1;
    if (aboutStoryP2) aboutStoryP2.textContent = data.profile.about.storyP2;
    if (aboutQuote) aboutQuote.textContent = `"${data.profile.about.quote}"`;
  }

  // Hydrate Contact Information
  const contactEmailVal = document.getElementById('contactEmailVal');
  const contactWhatsappVal = document.getElementById('contactWhatsappVal');
  const contactLocationVal = document.getElementById('contactLocationVal');
  const contactAvailabilityVal = document.getElementById('contactAvailabilityVal');
  const contactWhatsappSocial = document.getElementById('contactWhatsappSocial');
  const contactInstagramSocial = document.getElementById('contactInstagramSocial');
  const contactGithubSocial = document.getElementById('contactGithubSocial');
  const contactLinkedinSocial = document.getElementById('contactLinkedinSocial');
  const contactYoutubeSocial = document.getElementById('contactYoutubeSocial');
  const contactTwitterSocial = document.getElementById('contactTwitterSocial');

  if (contactEmailVal && data.profile.email) {
    contactEmailVal.textContent = data.profile.email;
    contactEmailVal.href = `mailto:${data.profile.email}`;
  }
  if (contactWhatsappVal && data.profile.phone) {
    contactWhatsappVal.textContent = data.profile.phone;
    if (data.profile.social?.whatsapp) {
      contactWhatsappVal.href = data.profile.social.whatsapp;
    }
  }
  if (contactLocationVal && data.profile.location) contactLocationVal.textContent = data.profile.location;
  if (contactAvailabilityVal && data.profile.availability) {
    contactAvailabilityVal.textContent = `${data.profile.availability} • ${data.profile.responseTime || 'Replies within 24 Hours'}`;
  }

  if (data.profile.social) {
    if (contactWhatsappSocial && data.profile.social.whatsapp) contactWhatsappSocial.href = data.profile.social.whatsapp;
    if (contactInstagramSocial && data.profile.social.instagram) contactInstagramSocial.href = data.profile.social.instagram;
    if (contactGithubSocial) contactGithubSocial.href = data.profile.social.github || '#';
    if (contactLinkedinSocial) contactLinkedinSocial.href = data.profile.social.linkedin || '#';
    if (contactYoutubeSocial) contactYoutubeSocial.href = data.profile.social.youtube || '#';
    if (contactTwitterSocial) contactTwitterSocial.href = data.profile.social.twitter || '#';
  }

  // Hydrate Expertise Cards
  if (data.expertise && data.expertise.length > 0) {
    const expertiseGrid = document.getElementById('expertiseCardsGrid');
    if (expertiseGrid) {
      expertiseGrid.innerHTML = data.expertise.map((exp, idx) => `
        <div class="card expertise-card tilt-card" data-animate="fade-up" data-delay="${0.1 * (idx + 1)}">
          <div class="expertise-number">${exp.number || ('0' + (idx + 1))}</div>
          <div class="expertise-icon-wrap">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
          </div>
          <h3 class="card-title">${exp.title}</h3>
          <p class="card-subtitle-lead">${exp.lead}</p>
          <p class="card-body-text">${exp.body}</p>
          <div class="card-tags">
            ${(exp.tags || []).map(t => `<span class="pill-tag">${t}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  // Hydrate Stats Strip (Image 3 Style)
  if (data.statsBar && data.statsBar.length > 0) {
    const statsContainer = document.getElementById('statsStripContainer');
    if (statsContainer) {
      statsContainer.innerHTML = data.statsBar.map((item, idx) => {
        let iconMarkup = (item.icon || '</>').trim();
        if (iconMarkup === '</>' || iconMarkup === '< / >') {
          iconMarkup = '&lt;/&gt;';
        } else if (!iconMarkup.startsWith('<svg') && !iconMarkup.startsWith('&')) {
          iconMarkup = iconMarkup.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        }
        return `
          <div class="stats-strip-item">
            <span class="stats-strip-icon">${iconMarkup}</span>
            <div class="stats-strip-meta">
              <span class="stats-strip-val">${item.value}</span>
              <span class="stats-strip-lbl">${item.label}</span>
            </div>
          </div>
          ${idx < data.statsBar.length - 1 ? '<div class="stats-strip-divider"></div>' : ''}
        `;
      }).join('');
    }
  }

  // Hydrate Projects Grid (Image 1 Style - Direct Links, No Modals, No Descriptions)
  if (data.projects && data.projects.length > 0) {
    const projectsGrid = document.getElementById('projectsGrid');
    if (projectsGrid) {
      projectsGrid.innerHTML = data.projects.map((proj) => {
        const thumbHtml = proj.thumbnailUrl
          ? `<img src="${proj.thumbnailUrl}" alt="${proj.title}" class="work-thumb-img" onerror="this.onerror=null; this.parentElement.innerHTML='<div class=\\'work-thumb-placeholder\\'>${proj.title}</div>';">`
          : `<div class="work-thumb-placeholder">${proj.title}</div>`;

        return `
          <a href="${proj.link || '#'}" target="_blank" rel="noopener noreferrer" class="work-project-card" aria-label="Open ${proj.title}">
            <div class="work-thumb-wrap">
              ${thumbHtml}
              <div class="work-link-circle" title="Open live project">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </div>
            </div>
            <div class="work-meta-row">
              <h4 class="work-title">${proj.title}</h4>
              <span class="work-tech">${proj.tech || proj.category || 'Web Application'}</span>
            </div>
          </a>
        `;
      }).join('');
    }
  }

  // Hydrate Customer Reviews
  renderCustomerReviews();

  // Hydrate Skills Grid
  if (data.skills && data.skills.length > 0) {
    const skillsGrid = document.getElementById('skillsCardsGrid');
    if (skillsGrid) {
      skillsGrid.innerHTML = data.skills.map((skill, idx) => `
        <div class="skill-card tilt-card" data-category="${skill.category || 'core'}" data-animate="fade-up">
          <div class="skill-card-top">
            <div class="skill-icon-circle">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
              </svg>
            </div>
            <span class="skill-level-badge">${skill.level || 'Expert'}</span>
          </div>
          <h4 class="skill-name">${skill.name}</h4>
          <p class="skill-summary">${skill.summary}</p>
          <div class="skill-meta-tags">
            ${(skill.tags || []).map(t => `<span>${t}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }
  }

  // Hydrate Blog Articles Grid
  if (data.blogs && data.blogs.length > 0) {
    const blogGrid = document.getElementById('blogCardsGrid');
    if (blogGrid) {
      blogGrid.innerHTML = data.blogs.map((b, idx) => `
        <article class="blog-card tilt-card" data-animate="fade-up" data-delay="${0.1 * (idx + 1)}">
          <div class="blog-card-meta">
            <span class="blog-badge">${b.badge || 'AI Insight'}</span>
            <span class="blog-date">${b.date || '2026'}</span>
          </div>
          <h3 class="blog-title">
            <a href="#blog" class="open-blog-btn" data-article="${b.id}">${b.title}</a>
          </h3>
          <p class="blog-excerpt">${b.excerpt}</p>
          <div class="blog-footer">
            <button class="btn-text open-blog-btn" data-article="${b.id}">
              <span>Read Article</span> &rarr;
            </button>
          </div>
        </article>
      `).join('');
    }
  }
}

/* ==========================================================================
   1. BRANDED PRELOADER ANIMATION
   ========================================================================== */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloaderBar');
  const counter = document.getElementById('preloaderCounter');

  if (!preloader || !bar || !counter) return;

  let progress = { value: 0 };

  if (typeof gsap !== 'undefined') {
    gsap.to(progress, {
      value: 100,
      duration: 1.1,
      ease: 'power2.inOut',
      onUpdate: () => {
        const val = Math.round(progress.value);
        bar.style.width = `${val}%`;
        counter.textContent = `${val}%`;
      },
      onComplete: () => {
        gsap.to(preloader, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          onComplete: () => {
            preloader.style.visibility = 'hidden';
            preloader.style.pointerEvents = 'none';
            runHeroEntranceAnimation();
          }
        });
      }
    });
  } else {
    bar.style.width = '100%';
    counter.textContent = '100%';
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 400);
  }
}

/* ==========================================================================
   2. CUSTOM ANIMATED CURSOR
   ========================================================================== */
function initCustomCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let isVisible = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!isVisible) {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      isVisible = true;
    }

    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function renderRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  // Attach hover delegation
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a, button, input, textarea, .card, .project-card, .tilt-card, .skill-tab-btn')) {
      document.body.classList.add('cursor-hover');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a, button, input, textarea, .card, .project-card, .tilt-card, .skill-tab-btn')) {
      document.body.classList.remove('cursor-hover');
    }
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
    isVisible = false;
  });
}

/* ==========================================================================
   3. STICKY HEADER & NAV INDICATOR
   ========================================================================== */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const navIndicator = document.getElementById('navIndicator');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }, { passive: true });

  function updateIndicator(targetEl) {
    if (!targetEl || !navIndicator) return;
    const parentRect = targetEl.parentElement.parentElement.getBoundingClientRect();
    const linkRect = targetEl.getBoundingClientRect();

    navIndicator.style.left = `${linkRect.left - parentRect.left}px`;
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.opacity = '1';
  }

  const activeLink = document.querySelector('.desktop-nav .nav-link.active');
  if (activeLink) {
    setTimeout(() => updateIndicator(activeLink), 200);
  }

  navLinks.forEach((link) => {
    link.addEventListener('mouseenter', (e) => updateIndicator(e.target));
  });

  const desktopNav = document.querySelector('.desktop-nav');
  if (desktopNav) {
    desktopNav.addEventListener('mouseleave', () => {
      const currentActive = document.querySelector('.desktop-nav .nav-link.active');
      if (currentActive) updateIndicator(currentActive);
    });
  }

  const sections = document.querySelectorAll('section[id]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          if (link.getAttribute('data-nav') === id) {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            updateIndicator(link);
          }
        });
      }
    });
  }, { threshold: 0.25 });

  sections.forEach(sec => sectionObserver.observe(sec));
}

/* ==========================================================================
   4. MOBILE HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('[data-mobile-nav]');

  if (!toggleBtn || !drawer) return;

  function openMenu() {
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('is-open');
    if (isOpen) closeMenu();
    else openMenu();
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* ==========================================================================
   5. SMOOTH SCROLLING
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = document.getElementById('siteHeader')?.offsetHeight || 70;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 10;
        window.scrollTo({
          top: targetPos,
          behavior: 'smooth'
        });
      }
    });
  });

  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   6. MAGNETIC BUTTONS MICRO-INTERACTION
   ========================================================================== */
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.addEventListener('mousemove', (e) => {
    const btn = e.target.closest('.magnetic-btn');
    if (btn) {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    }
  });

  document.addEventListener('mouseout', (e) => {
    const btn = e.target.closest('.magnetic-btn');
    if (btn) {
      btn.style.transform = `translate(0px, 0px)`;
      btn.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    }
  });
}

/* ==========================================================================
   7. 3D CARD TILT MICRO-INTERACTION
   ========================================================================== */
function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.addEventListener('mousemove', (e) => {
    const card = e.target.closest('.tilt-card');
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
    }
  });

  document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.tilt-card');
    if (card) {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
      card.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
    }
  });
}

/* ==========================================================================
   8. GSAP ADVANCED ANIMATIONS & SCROLLTRIGGERS
   ========================================================================== */
function initGsapAnimations(reducedMotion) {
  if (typeof gsap === 'undefined' || reducedMotion) {
    document.querySelectorAll('[data-counter]').forEach(el => {
      el.textContent = el.getAttribute('data-counter') + (el.getAttribute('data-suffix') || '');
    });
    return;
  }

  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Mouse parallax for floating badges
  const floatingBadges = document.querySelectorAll('.floating-badge');
  if (floatingBadges.length > 0 && !window.matchMedia('(pointer: coarse)').matches) {
    window.addEventListener('mousemove', (e) => {
      const mouseX = (e.clientX / window.innerWidth) - 0.5;
      const mouseY = (e.clientY / window.innerHeight) - 0.5;

      floatingBadges.forEach((badge) => {
        const depth = parseFloat(badge.getAttribute('data-depth')) || 0.2;
        const moveX = mouseX * 45 * depth;
        const moveY = mouseY * 45 * depth;

        gsap.to(badge, {
          x: moveX,
          y: moveY,
          duration: 0.8,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      });
    });
  }

  // ScrollTrigger reveal
  const revealElements = document.querySelectorAll('[data-animate]');
  revealElements.forEach((el) => {
    const animType = el.getAttribute('data-animate');
    const delay = parseFloat(el.getAttribute('data-delay')) || 0;

    let fromVars = { opacity: 0, duration: 0.8, delay: delay, ease: 'power2.out' };
    if (animType === 'fade-up') fromVars.y = 35;
    else if (animType === 'fade-right') fromVars.x = -40;
    else if (animType === 'fade-left') fromVars.x = 40;

    if (typeof ScrollTrigger !== 'undefined') {
      gsap.from(el, {
        ...fromVars,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          toggleActions: 'play none none none'
        }
      });
    }
  });

  // Animated counters
  const counters = document.querySelectorAll('[data-counter]');
  counters.forEach((counter) => {
    const targetVal = parseFloat(counter.getAttribute('data-counter')) || 0;
    const suffix = counter.getAttribute('data-suffix') || '';
    const isFloat = targetVal % 1 !== 0;
    let counterObj = { val: 0 };

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.create({
        trigger: counter,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(counterObj, {
            val: targetVal,
            duration: 1.8,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = isFloat ? (counterObj.val.toFixed(1) + suffix) : (Math.round(counterObj.val) + suffix);
            }
          });
        }
      });
    } else {
      counter.textContent = targetVal + suffix;
    }
  });
}

function runHeroEntranceAnimation() {
  if (typeof gsap === 'undefined') return;

  const tl = gsap.timeline();

  tl.fromTo('.hero-badge-wrap', 
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
  )
  .fromTo('.hero-title-role',
    { opacity: 0, y: 30, filter: 'blur(10px)' },
    { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, ease: 'power3.out' },
    '-=0.3'
  )
  .fromTo('.hero-subtitle',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
    '-=0.4'
  )
  .fromTo('.hero-intro',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
    '-=0.4'
  )
  .fromTo('.hero-actions .btn',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out' },
    '-=0.3'
  )
  .fromTo('.hero-socials, .hero-metrics',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
    '-=0.3'
  );

  const profileContainer = document.getElementById('profileImageWrap');
  if (profileContainer) {
    tl.fromTo(profileContainer,
      { opacity: 0, scale: 0.92, clipPath: 'inset(10% 10% 10% 10% round 32px)' },
      { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0% round 32px)', duration: 1.1, ease: 'power3.out' },
      '-=1.2'
    );
  }

  tl.fromTo('.floating-badge',
    { opacity: 0, scale: 0.8, y: 20 },
    { opacity: 1, scale: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.6)' },
    '-=0.8'
  );
}

/* ==========================================================================
   9. SKILLS FILTER TABS
   ========================================================================== */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.skill-tab-btn');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      const skillCards = document.querySelectorAll('.skill-card');

      skillCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(card, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
          }
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   10. MODALS (PROJECT DETAILS & BLOG ARTICLES)
   ========================================================================== */
function initModals() {
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectBtn = document.getElementById('closeProjectModal');

  const blogModal = document.getElementById('blogModal');
  const blogModalBody = document.getElementById('blogModalBody');
  const closeBlogBtn = document.getElementById('closeBlogModal');

  // Open Project Modal
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-modal-btn');
    if (!btn) return;

    e.preventDefault();
    const projId = btn.getAttribute('data-project');
    const data = typeof DataStore !== 'undefined' ? DataStore.get() : null;
    const project = data?.projects?.find(p => p.id === projId);

    if (!project) return;

    projectModalBody.innerHTML = `
      <span class="modal-tag">${project.modalTag || project.category}</span>
      <h3 class="modal-header-title">${project.modalTitle || project.title}</h3>
      <div class="modal-prose">
        ${project.modalBody || `<p>${project.desc}</p>`}
      </div>
    `;

    projectModal.classList.add('is-active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  // Open Blog Modal
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-blog-btn');
    if (!btn) return;

    e.preventDefault();
    const articleId = btn.getAttribute('data-article');
    const data = typeof DataStore !== 'undefined' ? DataStore.get() : null;
    const article = data?.blogs?.find(b => b.id === articleId);

    if (!article) return;

    blogModalBody.innerHTML = `
      <span class="modal-tag">${article.badge || 'Article'}</span>
      <h3 class="modal-header-title">${article.title}</h3>
      <div class="modal-prose">
        ${article.body || `<p>${article.excerpt}</p>`}
      </div>
    `;

    blogModal.classList.add('is-active');
    blogModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });

  if (closeProjectBtn) closeProjectBtn.addEventListener('click', () => closeAllModals());
  if (closeBlogBtn) closeBlogBtn.addEventListener('click', () => closeAllModals());

  [projectModal, blogModal].forEach((modal) => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeAllModals();
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  function closeAllModals() {
    [projectModal, blogModal].forEach((m) => {
      if (m) {
        m.classList.remove('is-active');
        m.setAttribute('aria-hidden', 'true');
      }
    });
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   11. CONTACT FORM WITH REAL DATASTORE SAVING
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const toast = document.getElementById('formToast');

  if (!form || !submitBtn || !toast) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    const nameInput = document.getElementById('contactName');
    const emailInput = document.getElementById('contactEmail');
    const subjectInput = document.getElementById('contactSubject');
    const messageInput = document.getElementById('contactMessage');

    document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('has-error'));
    toast.className = 'form-toast';
    toast.style.display = 'none';

    if (!nameInput.value.trim()) {
      nameInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      emailInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    if (!subjectInput.value.trim()) {
      subjectInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    if (!messageInput.value.trim() || messageInput.value.trim().length < 5) {
      messageInput.closest('.form-group').classList.add('has-error');
      isValid = false;
    }

    if (!isValid) return;

    // Save message directly to DataStore so Mukul can read it in Admin Panel!
    if (typeof DataStore !== 'undefined') {
      DataStore.addMessage({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim()
      });
    }

    const originalBtnText = submitBtn.querySelector('.btn-text-content').textContent;
    submitBtn.querySelector('.btn-text-content').textContent = 'Transmitting Message...';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';

    setTimeout(() => {
      submitBtn.querySelector('.btn-text-content').textContent = 'Transmission Confirmed!';
      submitBtn.style.background = 'linear-gradient(135deg, #16a34a, #22c55e)';

      toast.className = 'form-toast success';
      toast.innerHTML = `
        <strong>Message Transmitted Successfully!</strong> Thank you, ${nameInput.value.trim()}. Mukul will respond directly to <em>${emailInput.value.trim()}</em> within 24 hours. (Saved to Admin Inbox)
      `;
      toast.style.display = 'block';

      form.reset();

      setTimeout(() => {
        submitBtn.querySelector('.btn-text-content').textContent = originalBtnText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        submitBtn.style.opacity = '';
      }, 4000);
    }, 800);
  });
}

/* ==========================================================================
   CUSTOMER REVIEWS (LIVE CLIENT TESTIMONIALS)
   ========================================================================== */
function renderCustomerReviews() {
  const reviewsGrid = document.getElementById('reviewsGrid');
  if (!reviewsGrid || typeof DataStore === 'undefined') return;

  const reviews = DataStore.getReviews();
  if (!reviews || reviews.length === 0) {
    reviewsGrid.innerHTML = `
      <div class="review-empty-state" style="grid-column: 1 / -1;">
        <div class="review-empty-state-icon">⭐</div>
        <h4 class="review-empty-title">No Reviews Yet</h4>
        <p>Have we worked together? Be the first collaborator or client to share your feedback using the form below!</p>
      </div>
    `;
    return;
  }

  reviewsGrid.innerHTML = reviews.map((r) => {
    const starCount = Math.max(1, Math.min(5, parseInt(r.rating, 10) || 5));
    const stars = '⭐'.repeat(starCount);
    const initials = (r.name || 'Client')
      .split(' ')
      .map(part => part[0])
      .filter(Boolean)
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'MN';

    return `
      <article class="review-card" data-animate="fade-up">
        <div class="review-card-header">
          <div class="review-stars" aria-label="${starCount} out of 5 stars">${stars}</div>
          <span class="review-date">${r.date || 'Recent'}</span>
        </div>
        <p class="review-body-text">"${r.message}"</p>
        <div class="review-author-meta">
          <div class="review-avatar-circle">${initials}</div>
          <div>
            <h4 class="review-author-name">${r.name}</h4>
            <span class="review-author-role">${r.role || 'Verified Client'}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function initCustomerReviewsForm() {
  const form = document.getElementById('publicReviewForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('reviewName');
    const roleInput = document.getElementById('reviewRole');
    const ratingInput = document.getElementById('reviewRating');
    const messageInput = document.getElementById('reviewMessage');
    const toast = document.getElementById('reviewToast');

    const name = nameInput?.value?.trim();
    const role = roleInput?.value?.trim() || 'Verified Client';
    const rating = parseInt(ratingInput?.value, 10) || 5;
    const message = messageInput?.value?.trim();

    let valid = true;
    if (!name) {
      document.getElementById('reviewNameError')?.classList.add('visible');
      valid = false;
    } else {
      document.getElementById('reviewNameError')?.classList.remove('visible');
    }

    if (!message) {
      document.getElementById('reviewMessageError')?.classList.add('visible');
      valid = false;
    } else {
      document.getElementById('reviewMessageError')?.classList.remove('visible');
    }

    if (!valid) return;

    if (typeof DataStore !== 'undefined') {
      DataStore.addReview({ name, role, rating, message });
      renderCustomerReviews();

      if (toast) {
        toast.className = 'form-toast toast-success';
        toast.innerHTML = '<strong>Review Published Live!</strong> Thank you for your feedback.';
        toast.style.display = 'block';
        setTimeout(() => { toast.style.display = 'none'; }, 4000);
      }

      form.reset();
      if (ratingInput) ratingInput.value = '5';
    }
  });
}

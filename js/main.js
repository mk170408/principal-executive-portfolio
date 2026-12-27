/**
 * Principal Portfolio — Interactive Behaviors
 * Clean vanilla JS for navigation, timeline filters, academic tabs, lightbox, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTop');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
  const desktopNavLinks = document.querySelectorAll('.primary-nav .nav-link');

  // ------------------------------------------------------------------------
  // 1. Header Scroll State & Back-to-Top Visibility
  // ------------------------------------------------------------------------
  const handleScroll = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // ------------------------------------------------------------------------
  const openDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !navToggle) return;
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.add('visible');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    if (!mobileDrawer || !drawerBackdrop || !navToggle) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.remove('visible');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (navToggle) navToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  // ------------------------------------------------------------------------
  // 3. Active Section Highlighting in Fixed Navbar
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('id');
          desktopNavLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal Animations
  // ------------------------------------------------------------------------
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealItems.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // ------------------------------------------------------------------------
  // 5. Professional Journey Timeline Filter
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.timeline-filters .filter-btn');
  const timelineItems = document.querySelectorAll('.timeline-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      timelineItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !matches);
      });
    });
  });

  // ------------------------------------------------------------------------
  // 6. Academic Contributions Tabs
  // ------------------------------------------------------------------------
  const tabButtons = document.querySelectorAll('.tab-buttons .tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      tabButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      tabPanels.forEach((panel) => {
        const isTarget = panel.id === `tab-${targetTab}`;
        panel.classList.toggle('active', isTarget);
        panel.hidden = !isTarget;
      });
    });
  });

  // ------------------------------------------------------------------------
  // 7. Gallery Lightbox Modal
  // ------------------------------------------------------------------------
  const galleryTriggers = document.querySelectorAll('.gallery-trigger');
  const lightbox = document.getElementById('galleryLightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');

  const galleryData = Array.from(galleryTriggers).map((trigger) => {
    const img = trigger.querySelector('img');
    const captionEl = trigger.querySelector('.gallery-caption');
    return {
      src: img ? img.getAttribute('src') : '',
      alt: img ? img.getAttribute('alt') : '',
      caption: captionEl ? captionEl.textContent.trim() : '',
    };
  });

  let currentGalleryIndex = 0;

  const updateLightbox = (index) => {
    if (!galleryData.length || !lightboxImage || !lightboxCaption) return;
    currentGalleryIndex = (index + galleryData.length) % galleryData.length;
    const item = galleryData[currentGalleryIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxCaption.textContent = item.caption;
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    updateLightbox(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  galleryTriggers.forEach((trigger, index) => {
    trigger.addEventListener('click', () => openLightbox(index));
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => updateLightbox(currentGalleryIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => updateLightbox(currentGalleryIndex + 1));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (mobileDrawer && mobileDrawer.classList.contains('open')) {
        closeDrawer();
      }
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      }
    }

    if (lightbox && !lightbox.hidden) {
      if (event.key === 'ArrowLeft') updateLightbox(currentGalleryIndex - 1);
      if (event.key === 'ArrowRight') updateLightbox(currentGalleryIndex + 1);
    }
  });

  // ------------------------------------------------------------------------
  // 8. Contact Inquiry Form (Client-Side Validation & Feedback)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formStatus.textContent = 'Please complete your name, email address, and message before submitting.';
        formStatus.className = 'form-status error';
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = 'Please enter a valid email address.';
        formStatus.className = 'form-status error';
        return;
      }

      formStatus.textContent =
        'Thank you. Your demonstration inquiry has been recorded for the Principal’s Office.';
      formStatus.className = 'form-status success';
      contactForm.reset();
    });
  }
});

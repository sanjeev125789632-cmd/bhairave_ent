/**
 * Bhairava Tech Solutions — Industrial Engineering Web Application Logic
 * Bengaluru, Karnataka, India
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Scroll Effect
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  }, { passive: true });

  // 2. Mobile Menu Drawer Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking any nav link
    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu on click outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 3. Technical Quote Modal Handlers
  const modalOverlay = document.getElementById('quoteModal');
  const modalOpenBtns = document.querySelectorAll('[data-open-modal="quoteModal"]');
  const modalCloseBtns = document.querySelectorAll('[data-close-modal="quoteModal"]');

  function openQuoteModal(serviceName = '') {
    if (!modalOverlay) return;
    if (serviceName) {
      const categorySelect = document.getElementById('modalServiceCategory');
      if (categorySelect) categorySelect.value = serviceName;
    }
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeQuoteModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalOpenBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const service = btn.getAttribute('data-service') || '';
      openQuoteModal(service);
    });
  });

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeQuoteModal();
    });
  });

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeQuoteModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeQuoteModal();
      closeLightbox();
    }
  });

  // 4. WhatsApp Technical RFQ Generator (Modal Form)
  const modalForm = document.getElementById('modalQuoteForm');
  const modalWhatsappBtn = document.getElementById('modalWhatsappSubmit');

  if (modalWhatsappBtn && modalForm) {
    modalWhatsappBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName')?.value.trim() || 'Not specified';
      const company = document.getElementById('modalCompany')?.value.trim() || 'Not specified';
      const phone = document.getElementById('modalPhone')?.value.trim() || 'Not specified';
      const category = document.getElementById('modalServiceCategory')?.value || 'General Industrial Requirement';
      const specs = document.getElementById('modalSpecs')?.value.trim() || 'Standard engineering inquiry';

      const waText = `*Bhairava Tech Solutions Technical RFQ*\n` +
        `• *Client Name:* ${name}\n` +
        `• *Company:* ${company}\n` +
        `• *Phone/WhatsApp:* ${phone}\n` +
        `• *Service Category:* ${category}\n` +
        `• *Technical Specifications / Scope:* ${specs}\n` +
        `_Generated via Bhairava Tech Solutions Online Desk (Bengaluru)_`;

      const encodedText = encodeURIComponent(waText);
      const waUrl = `https://wa.me/918746993767?text=${encodedText}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Transmitting Specification...</span>`;
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.innerHTML = `<span>RFQ Received — Desk Responding</span>`;
          submitBtn.style.background = '#10B981';
          setTimeout(() => {
            modalForm.reset();
            closeQuoteModal();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            alert('Thank you. Bhairava Tech Solutions Technical Desk has received your RFQ and will review your specifications shortly.');
          }, 1500);
        }, 800);
      }
    });
  }

  // 5. In-Page Quote Specifier (Main Page Section)
  const mainRfqForm = document.getElementById('mainRfqForm');
  const mainWhatsappBtn = document.getElementById('mainWhatsappRfqBtn');

  if (mainWhatsappBtn && mainRfqForm) {
    mainWhatsappBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const name = document.getElementById('rfqName')?.value.trim() || 'Industrial Client';
      const company = document.getElementById('rfqCompany')?.value.trim() || 'Not specified';
      const phone = document.getElementById('rfqPhone')?.value.trim() || 'Not specified';
      const email = document.getElementById('rfqEmail')?.value.trim() || 'Not specified';
      const category = document.getElementById('rfqCategory')?.value || 'Industrial Hydraulics & Automation';
      const pressure = document.getElementById('rfqPressure')?.value || 'Not specified';
      const specs = document.getElementById('rfqNotes')?.value.trim() || 'Standard scope quote requested';

      const waText = `*Bhairava Tech Solutions Direct Engineering RFQ*\n` +
        `• *Client:* ${name}\n` +
        `• *Company:* ${company}\n` +
        `• *Phone:* ${phone}\n` +
        `• *Email:* ${email}\n` +
        `• *Category:* ${category}\n` +
        `• *Working Pressure:* ${pressure}\n` +
        `• *Scope Notes:* ${specs}\n` +
        `_Location: Byraveshwara Industrial Estate, Bengaluru_`;

      const encodedText = encodeURIComponent(waText);
      const waUrl = `https://wa.me/918746993767?text=${encodedText}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  if (mainRfqForm) {
    mainRfqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = mainRfqForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Transmitting Specification...</span>`;
        submitBtn.disabled = true;
        setTimeout(() => {
          submitBtn.innerHTML = `<span>Quote Spec Received!</span>`;
          submitBtn.style.background = '#10B981';
          setTimeout(() => {
            mainRfqForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
            alert('Your engineering inquiry has been registered. An application engineer from our Byraveshwara Industrial Estate unit will reach out to verify specs.');
          }, 1800);
        }, 800);
      }
    });
  }

  // 6. Interactive Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter') || 'all';

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category') || '';
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          item.style.animation = 'fadeIn 0.3s ease forwards';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 7. Lightbox Modal
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, title, category) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title;
    if (lightboxTitle) lightboxTitle.textContent = title;
    if (lightboxCategory) lightboxCategory.textContent = category;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-img');
      const title = item.querySelector('.gallery-item-title')?.textContent || 'Bhairava Engineering System';
      const category = item.querySelector('.gallery-category-tag')?.textContent || 'Industrial Project';
      if (img) openLightbox(img.src, title, category);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 8. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        // Collapse all others
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question-btn');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });
        // Toggle current
        if (isActive) {
          item.classList.remove('active');
          btn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // 9. Active Nav link observer on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

  if (sections.length > 0 && navLinks.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { rootMargin: '-30% 0px -70% 0px' });

    sections.forEach(sec => observer.observe(sec));
  }
});


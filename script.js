/**
 * Karkuzhali Portfolio — Configuration & Interactivity
 * ---------------------------------------------------------------------------
 * Update PORTFOLIO_CONFIG below whenever you want to:
 *   1. Change your resume PDF file path (after placing it in assets/resume/)
 *   2. Add specific GitHub repository URLs for each project
 *   3. Add your real certificate images (after placing them in assets/certificates/)
 */

const PORTFOLIO_CONFIG = {
  email: 'kuzhalikuzhali223@gmail.com',
  githubProfile: 'https://github.com/Karkuzhali-2005',

  // Profile photo path (replace assets/images/profile.jpg or update this path):
  profileImage: 'assets/images/profile.jpg',

  // Resume PDF file path (place PDF in assets/resume/ or update this path):
  resumeUrl: 'assets/resume/Karkuzhali_Resume.pdf',

  // Paste your real Formspree form endpoint here (e.g., 'https://formspree.io/f/your_form_id')
  // Leave empty until configured — do not expose secret keys in frontend code.
  formspreeEndpoint: '',

  // Add each project's repository URL here when ready (leave empty string to fall back to your GitHub profile):
  projectRepos: {
    'hospital-patient-analysis': '',
    'smart-helmet-compliance': '',
    'solar-parabolic-dish': '',
    'ecommerce-website': ''
  },

  // Add your verified certificates here after placing image files in assets/certificates/
  // Example:
  // {
  //   title: 'Python Full Stack Certificate',
  //   issuer: 'Organization Name',
  //   image: './assets/certificates/python-certificate.jpg'
  // }
  certificates: []
};

(function initPortfolio() {
  'use strict';

  // ---------- Helpers ----------
  function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = String(value);
    return div.innerHTML;
  }

  let toastTimer = null;
  const toastEl = document.getElementById('toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 4200);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(helper);
    return copied;
  }

  // ---------- Footer Year ----------
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------- Mobile Navigation Drawer ----------
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function setMenuOpen(isOpen) {
    if (!menuToggle || !primaryNav) return;
    primaryNav.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', () => {
      const currentlyOpen = primaryNav.classList.contains('open');
      setMenuOpen(!currentlyOpen);
    });

    primaryNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        primaryNav.classList.contains('open') &&
        !primaryNav.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // ---------- Scroll Effects: Navbar, Back-to-Top & Active Nav ----------
  const backToTopBtn = document.getElementById('back-to-top');

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 420);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Active Section Highlighting
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${id}`;
            link.classList.toggle('active', matches);
          });
        });
      },
      { rootMargin: '-40% 0px -52% 0px' }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // ---------- Scroll Reveal Animations ----------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // ---------- Profile Image Sync & Safe Fallback ----------
  document.querySelectorAll('.js-profile-img').forEach((img) => {
    if (PORTFOLIO_CONFIG.profileImage) {
      img.setAttribute('src', PORTFOLIO_CONFIG.profileImage);
    }
    img.addEventListener(
      'error',
      () => {
        img.src = './assets/images/profile-placeholder.svg';
      },
      { once: true }
    );
  });

  // ---------- Project GitHub Links ----------
  const projectButtons = Array.from(document.querySelectorAll('.js-project-github'));
  projectButtons.forEach((btn) => {
    const projectId = btn.dataset.projectId;
    const projectTitle = btn.dataset.projectTitle || 'Project';
    const configuredUrl = (PORTFOLIO_CONFIG.projectRepos[projectId] || '').trim();

    if (configuredUrl) {
      btn.setAttribute('href', configuredUrl);
    } else {
      btn.setAttribute('href', PORTFOLIO_CONFIG.githubProfile);
      btn.addEventListener('click', () => {
        showToast(
          `Opening GitHub profile — add the exact "${projectTitle}" repo URL in script.js when ready.`
        );
      });
    }
  });

  // ---------- Resume Download Handling ----------
  const resumeLinks = Array.from(document.querySelectorAll('.js-resume-download'));
  const resumePathLabel = document.getElementById('resume-path-label');
  const resumeStatus = document.getElementById('resume-status');

  if (resumePathLabel) {
    resumePathLabel.textContent = PORTFOLIO_CONFIG.resumeUrl;
  }

  resumeLinks.forEach((link) => {
    link.setAttribute('href', PORTFOLIO_CONFIG.resumeUrl);

    link.addEventListener('click', async (event) => {
      // On http/https (GitHub Pages or local web server), verify the PDF exists before navigating
      if (window.location.protocol.startsWith('http')) {
        event.preventDefault();
        try {
          const response = await fetch(PORTFOLIO_CONFIG.resumeUrl, { method: 'HEAD' });
          if (response.ok) {
            const tempLink = document.createElement('a');
            tempLink.href = PORTFOLIO_CONFIG.resumeUrl;
            tempLink.download = 'Karkuzhali_Resume.pdf';
            document.body.appendChild(tempLink);
            tempLink.click();
            document.body.removeChild(tempLink);

            if (resumeStatus) {
              resumeStatus.className = 'resume-status is-info';
              resumeStatus.textContent = 'Downloading resume PDF...';
            }
            showToast('Downloading resume PDF.');
          } else {
            if (resumeStatus) {
              resumeStatus.className = 'resume-status is-warning';
              resumeStatus.textContent =
                `Resume PDF not uploaded yet. Add your file at "${PORTFOLIO_CONFIG.resumeUrl}" or update PORTFOLIO_CONFIG.resumeUrl in script.js.`;
            }
            showToast('Resume PDF not uploaded yet — upload it to assets/resume/ when ready.');
          }
        } catch (_err) {
          if (resumeStatus) {
            resumeStatus.className = 'resume-status is-warning';
            resumeStatus.textContent =
              `Could not verify "${PORTFOLIO_CONFIG.resumeUrl}". Ensure your PDF is placed in assets/resume/.`;
          }
          showToast('Unable to locate resume PDF yet.');
        }
      }
    });
  });

  // ---------- Certificate Gallery & Lightbox ----------
  const certsGrid = document.getElementById('certificates-grid');
  const certLocalInput = document.getElementById('certificate-local-input');
  const certModal = document.getElementById('cert-modal');
  const certModalImg = document.getElementById('cert-modal-img');
  const certModalTitle = document.getElementById('cert-modal-title');
  const certModalCaption = document.getElementById('cert-modal-caption');
  const certModalClose = document.getElementById('cert-modal-close');
  let activeObjectUrl = null;

  function openCertificateModal(src, title, caption) {
    if (!certModal || !certModalImg) return;
    certModalImg.src = src;
    certModalImg.alt = title || 'Certificate Preview';
    if (certModalTitle) certModalTitle.textContent = title || 'Certificate Preview';
    if (certModalCaption) certModalCaption.textContent = caption || '';
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCertificateModal() {
    if (!certModal) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (activeObjectUrl) {
      URL.revokeObjectURL(activeObjectUrl);
      activeObjectUrl = null;
    }
  }

  if (certModalClose) {
    certModalClose.addEventListener('click', closeCertificateModal);
  }
  if (certModal) {
    certModal.addEventListener('click', (event) => {
      if (event.target === certModal) {
        closeCertificateModal();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !certModal.hidden) {
        closeCertificateModal();
      }
    });
  }

  function renderCertificates() {
    if (!certsGrid) return;
    const certs = Array.isArray(PORTFOLIO_CONFIG.certificates)
      ? PORTFOLIO_CONFIG.certificates
      : [];

    if (certs.length === 0) {
      const slotTitles = [
        'Certificate Slot 01',
        'Certificate Slot 02',
        'Certificate Slot 03'
      ];
      certsGrid.innerHTML = slotTitles
        .map(
          (slotTitle) => `
          <article class="glass-card cert-slot-card">
            <div class="cert-slot-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="8" r="6"></circle>
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path>
              </svg>
            </div>
            <h3>${escapeHtml(slotTitle)}</h3>
            <p>Ready for your verified certificate image in <code>assets/certificates/</code>.</p>
          </article>`
        )
        .join('');
      return;
    }

    certsGrid.innerHTML = certs
      .map(
        (cert, index) => `
        <article class="glass-card cert-card">
          <img
            src="${escapeHtml(cert.image)}"
            alt="${escapeHtml(cert.title)}"
            class="cert-thumb"
            data-cert-index="${index}"
            loading="lazy"
          />
          <div class="cert-card-body">
            <div>
              <h3>${escapeHtml(cert.title)}</h3>
              ${cert.issuer ? `<p class="muted">${escapeHtml(cert.issuer)}</p>` : ''}
            </div>
            <button type="button" class="btn btn-glass btn-sm js-cert-view" data-cert-index="${index}">
              View
            </button>
          </div>
        </article>`
      )
      .join('');

    certsGrid.querySelectorAll('[data-cert-index]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-cert-index'));
        const item = certs[idx];
        if (item) {
          openCertificateModal(item.image, item.title, item.issuer || '');
        }
      });
    });
  }

  renderCertificates();

  if (certLocalInput) {
    certLocalInput.addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) {
        showToast('Please select a valid image file (PNG, JPG, or WEBP).');
        return;
      }
      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
      }
      activeObjectUrl = URL.createObjectURL(file);
      openCertificateModal(
        activeObjectUrl,
        file.name,
        'Local browser preview only — copy this image into assets/certificates/ and add it in script.js to publish it permanently.'
      );
      certLocalInput.value = '';
    });
  }

  // ---------- Contact Actions & Formspree Email Delivery ----------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await copyToClipboard(PORTFOLIO_CONFIG.email);
        showToast(`Copied ${PORTFOLIO_CONFIG.email} to clipboard.`);
      } catch (_err) {
        showToast(`Email: ${PORTFOLIO_CONFIG.email}`);
      }
    });
  }

  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');
  let isSubmittingForm = false;

  function setFieldInvalid(field, isInvalid) {
    if (!field) return;
    if (isInvalid) {
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.removeAttribute('aria-invalid');
    }
  }

  function validateContactForm() {
    if (!contactForm) return { error: 'Contact form not found.' };

    const nameField = contactForm.elements.name;
    const emailField = contactForm.elements.email;
    const subjectField = contactForm.elements.subject;
    const messageField = contactForm.elements.message;

    [nameField, emailField, subjectField, messageField].forEach((f) => setFieldInvalid(f, false));

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const subject = subjectField.value.trim();
    const message = messageField.value.trim();

    if (name.length < 2) {
      setFieldInvalid(nameField, true);
      nameField.focus();
      return { error: 'Please enter your full name (at least 2 characters).' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldInvalid(emailField, true);
      emailField.focus();
      return { error: 'Please enter a valid email address.' };
    }

    if (subject.length < 2) {
      setFieldInvalid(subjectField, true);
      subjectField.focus();
      return { error: 'Please enter a subject for your message.' };
    }

    if (message.length < 5) {
      setFieldInvalid(messageField, true);
      messageField.focus();
      return { error: 'Please enter a message (at least 5 characters).' };
    }

    return { name, email, subject, message };
  }

  function setFormLoading(loading) {
    isSubmittingForm = loading;
    if (!contactSubmitBtn) return;
    contactSubmitBtn.disabled = loading;

    const submitIcon = contactSubmitBtn.querySelector('.js-submit-icon');
    const spinner = contactSubmitBtn.querySelector('.btn-spinner');
    const submitLabel = contactSubmitBtn.querySelector('.js-submit-label');

    if (submitIcon) submitIcon.hidden = loading;
    if (spinner) spinner.hidden = !loading;
    if (submitLabel) submitLabel.textContent = loading ? 'Sending...' : 'Send Message';
  }

  if (contactForm && formFeedback) {
    contactForm.addEventListener('input', (event) => {
      if (event.target.matches('input, textarea')) {
        setFieldInvalid(event.target, false);
      }
    });

    contactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmittingForm) return;

      const validated = validateContactForm();
      if (!validated || validated.error) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent = validated ? validated.error : 'Unable to read form values.';
        return;
      }

      const endpoint = (PORTFOLIO_CONFIG.formspreeEndpoint || '').trim();
      if (!endpoint || !/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9_-]+$/.test(endpoint)) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent =
          `Contact form is not connected to Formspree yet. Add your Formspree endpoint URL in script.js (PORTFOLIO_CONFIG.formspreeEndpoint) or email ${PORTFOLIO_CONFIG.email} directly.`;
        return;
      }

      setFormLoading(true);
      formFeedback.className = 'form-feedback is-info';
      formFeedback.textContent = 'Sending your message...';

      try {
        const formData = new FormData();
        formData.append('name', validated.name);
        formData.append('email', validated.email);
        formData.append('subject', validated.subject);
        formData.append('message', validated.message);
        formData.append('_subject', `[Portfolio Contact] ${validated.subject}`);
        formData.append('_replyto', validated.email);

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData
        });

        if (response.ok) {
          contactForm.reset();
          formFeedback.className = 'form-feedback is-success';
          formFeedback.textContent =
            'Thank you! Your message has been sent successfully. Karkuzhali will get back to you soon.';
          showToast('Message sent successfully!');
        } else {
          let errorDetail = 'Failed to send message. Please check your Formspree configuration or try again later.';
          try {
            const payload = await response.json();
            if (payload && Array.isArray(payload.errors) && payload.errors.length > 0) {
              errorDetail = payload.errors.map((e) => e.message).join(' ');
            }
          } catch (_parseErr) {
            // keep generic error detail
          }
          formFeedback.className = 'form-feedback is-error';
          formFeedback.textContent = errorDetail;
        }
      } catch (_networkErr) {
        formFeedback.className = 'form-feedback is-error';
        formFeedback.textContent =
          `Network error while sending your message. Please check your connection or reach out directly at ${PORTFOLIO_CONFIG.email}.`;
      } finally {
        setFormLoading(false);
      }
    });
  }
})();

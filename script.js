/**
 * OSASENAGA - Web Design & Development
 * Interactive functionality:
 * - Luxury gold preloader with smooth progress & failsafe timeout
 * - Direct WhatsApp, Email, and Clipboard project inquiry submission
 * - Auto-select organization type from specialty/portfolio triggers
 * - Flier video play/pause & mute controls
 * - Portfolio filter by category (Businesses, Schools, Churches)
 * - FAQ accordion, mobile menu, & scroll to top
 */

// 0. Branded Preloader Controller
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloaderBar');
  const preloaderPercent = document.getElementById('preloaderPercent');

  if (!preloader) {
    document.body.classList.remove('is-loading');
    return;
  }

  let progress = 0;
  let dismissed = false;
  const startTime = Date.now();
  const minDisplayMs = 900;

  const progressTimer = setInterval(() => {
    if (progress < 88) {
      progress = Math.min(88, progress + Math.floor(Math.random() * 12) + 4);
      if (preloaderBar) preloaderBar.style.width = `${progress}%`;
      if (preloaderPercent) preloaderPercent.textContent = `${progress}%`;
    }
  }, 90);

  function hidePreloader() {
    if (dismissed) return;
    dismissed = true;
    clearInterval(progressTimer);

    const elapsed = Date.now() - startTime;
    const waitTime = Math.max(0, minDisplayMs - elapsed);

    setTimeout(() => {
      if (preloaderBar) preloaderBar.style.width = '100%';
      if (preloaderPercent) preloaderPercent.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('fade-out');
        document.body.classList.remove('is-loading');
      }, 220);
    }, waitTime);
  }

  window.addEventListener('load', hidePreloader);
  // Failsafe so slow external media never traps the user
  setTimeout(hidePreloader, 2400);
})();

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !navLinks.classList.contains('open'));
        icon.classList.toggle('fa-xmark', navLinks.classList.contains('open'));
      }
    });

    navItems.forEach(item => {
      item.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          navLinks.classList.remove('open');
          const icon = menuToggle.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
          }
        }
      });
    });
  }

  // 2. Navbar Scroll Shadow Effect
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // 3. Flier Video Controls (Play/Pause & Mute/Unmute)
  const flierVideo = document.getElementById('flierVideo');
  const togglePlayBtn = document.getElementById('togglePlayBtn');
  const toggleMuteBtn = document.getElementById('toggleMuteBtn');

  if (flierVideo && togglePlayBtn && toggleMuteBtn) {
    togglePlayBtn.addEventListener('click', () => {
      if (flierVideo.paused) {
        flierVideo.play();
        togglePlayBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      } else {
        flierVideo.pause();
        togglePlayBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
      }
    });

    toggleMuteBtn.addEventListener('click', () => {
      flierVideo.muted = !flierVideo.muted;
      toggleMuteBtn.innerHTML = flierVideo.muted
        ? '<i class="fa-solid fa-volume-xmark"></i>'
        : '<i class="fa-solid fa-volume-high"></i>';
    });
  }

  // 4. Portfolio Filter (All, Business, Schools, Churches)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });

  // 5. FAQ Accordion
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      accordionItems.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          other.classList.remove('active');
          const otherContent = other.querySelector('.accordion-content');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      if (!isOpen) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        content.style.maxHeight = null;
      }
    });
  });

  // 6. Auto-Preselect Organization Type & Project Idea from CTA Triggers
  const projectDetailsInput = document.getElementById('projectDetails');
  const charCountEl = document.getElementById('charCount');
  const orgTriggers = document.querySelectorAll('.org-select-trigger');

  function updateCharCount() {
    if (projectDetailsInput && charCountEl) {
      charCountEl.textContent = projectDetailsInput.value.length;
    }
  }

  if (projectDetailsInput) {
    projectDetailsInput.addEventListener('input', updateCharCount);
  }

  orgTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const targetOrg = trigger.getAttribute('data-org');
      const projectRef = trigger.getAttribute('data-project');

      if (targetOrg) {
        const radio = document.querySelector(`input[name="orgType"][value="${targetOrg}"]`);
        if (radio) radio.checked = true;
      }

      if (projectRef && projectDetailsInput) {
        projectDetailsInput.value = `I would like a website similar to the ${projectRef}. `;
        updateCharCount();
        setTimeout(() => projectDetailsInput.focus(), 450);
      }
    });
  });

  // 7. Interactive Project Inquiry Form (WhatsApp, Email & Clipboard)
  const form = document.getElementById('osasenagaContactForm');
  const emailSubmitBtn = document.getElementById('emailSubmitBtn');
  const copySummaryBtn = document.getElementById('copySummaryBtn');
  const successAlert = document.getElementById('formSuccessAlert');
  const errorAlert = document.getElementById('formErrorAlert');
  const errorMsgEl = document.getElementById('formErrorMessage');

  const OSASENAGA_PHONE = '2347061542613';
  const OSASENAGA_EMAIL = 'Osas3naga@gmail.com';

  const requiredInputs = [
    document.getElementById('clientName'),
    document.getElementById('clientPhone'),
    document.getElementById('projectDetails')
  ].filter(Boolean);

  requiredInputs.forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('input-invalid');
      if (errorAlert) errorAlert.style.display = 'none';
    });
  });

  function getFormData() {
    const selectedOrg = document.querySelector('input[name="orgType"]:checked');
    const selectedFeatures = Array.from(document.querySelectorAll('input[name="features"]:checked'))
      .map(cb => cb.value);

    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const orgType = selectedOrg ? selectedOrg.value : 'Business';
    const orgName = document.getElementById('orgName').value.trim() || 'Not specified';
    const selectedPackage = document.getElementById('packageSelect')?.value || 'Not sure yet';
    const timeline = document.getElementById('timelineSelect')?.value || 'Standard';
    const details = document.getElementById('projectDetails').value.trim();

    return {
      name,
      phone,
      email,
      orgType,
      orgName,
      features: selectedFeatures.length ? selectedFeatures.join(', ') : 'General Website',
      selectedPackage,
      timeline,
      details
    };
  }

  function validateForm(data) {
    const missing = [];
    const nameEl = document.getElementById('clientName');
    const phoneEl = document.getElementById('clientPhone');
    const detailsEl = document.getElementById('projectDetails');

    if (!data.name) {
      missing.push('your name');
      nameEl?.classList.add('input-invalid');
    }
    if (!data.phone) {
      missing.push('WhatsApp/phone number');
      phoneEl?.classList.add('input-invalid');
    }
    if (!data.details) {
      missing.push('project details');
      detailsEl?.classList.add('input-invalid');
    }

    if (missing.length > 0) {
      if (successAlert) successAlert.style.display = 'none';
      if (errorAlert && errorMsgEl) {
        errorMsgEl.textContent = `Please provide ${missing.join(', ')} before sending.`;
        errorAlert.style.display = 'flex';
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return false;
    }

    if (errorAlert) errorAlert.style.display = 'none';
    return true;
  }

  function buildWhatsAppMessage(data) {
    return `Hello Osasenaga! 🚀
I would like to start a website project.

👤 Name: ${data.name}
📞 Phone: ${data.phone}
✉️ Email: ${data.email || 'N/A'}
🏢 Type: ${data.orgType}
🏷️ Organization: ${data.orgName}
✨ Services: ${data.features}
💎 Package: ${data.selectedPackage}
⏱️ Timeline: ${data.timeline}

📝 Project Details:
${data.details}`;
  }

  function showSuccess(title, subtitle) {
    if (!successAlert) return;
    successAlert.style.display = 'flex';
    successAlert.querySelector('strong').textContent = title;
    successAlert.querySelector('p').textContent = subtitle;
    successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  if (form) {
    // Primary Submit: WhatsApp
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = getFormData();
      if (!validateForm(data)) return;

      const waUrl = `https://wa.me/${OSASENAGA_PHONE}?text=${encodeURIComponent(buildWhatsAppMessage(data))}`;
      showSuccess(`Thank you, ${data.name}!`, 'Opening WhatsApp to send your inquiry directly to Osasenaga...');

      setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      }, 650);
    });

    // Secondary Action: Email
    if (emailSubmitBtn) {
      emailSubmitBtn.addEventListener('click', () => {
        const data = getFormData();
        if (!validateForm(data)) return;

        const subject = `Website Project Inquiry from ${data.name} (${data.orgType})`;
        const body = `Hello Osasenaga,

My name is ${data.name} (${data.phone}).
I am reaching out regarding a ${data.orgType} website for: ${data.orgName}

Selected Services: ${data.features}
Preferred Package: ${data.selectedPackage}
Target Timeline: ${data.timeline}
Email: ${data.email || 'N/A'}

Project Details:
${data.details}

Best regards,
${data.name}`;

        const mailtoUrl = `mailto:${OSASENAGA_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        showSuccess(`Thank you, ${data.name}!`, 'Opening your email app to send to Osas3naga@gmail.com...');

        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 450);
      });
    }

    // Secondary Action: Copy Brief
    if (copySummaryBtn) {
      copySummaryBtn.addEventListener('click', async () => {
        const data = getFormData();
        if (!validateForm(data)) return;

        const summary = buildWhatsAppMessage(data);
        const originalHtml = copySummaryBtn.innerHTML;

        try {
          await navigator.clipboard.writeText(summary);
          copySummaryBtn.innerHTML = '<i class="fa-solid fa-check"></i> <span>Copied!</span>';
          showSuccess('Project Brief Copied!', 'You can paste and send it anywhere on WhatsApp or Email.');
        } catch {
          showSuccess('Ready to Copy', 'Clipboard access blocked — use the WhatsApp or Email button above.');
        }

        setTimeout(() => {
          copySummaryBtn.innerHTML = originalHtml;
        }, 2500);
      });
    }
  }

  // 8. Scroll to Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
});

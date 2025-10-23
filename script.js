document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelector('.nav-links');
  const menuToggle = document.querySelector('.menu-toggle');
  const waitlistForm = document.getElementById('waitlist-form');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  const heroScreenshot = document.querySelector('.hero-screenshot');
  const screenshotButtons = document.querySelectorAll('.screenshot-chip');
  const screenshotAlts = {
    'assets/screenshot-coach.png':
      'CoachPA chat screen showing a delegation prompt and guided response',
    'assets/screenshot-home.png':
      'Home dashboard highlighting your current level, focus challenge, and quick actions',
    'assets/screenshot-modules.png':
      'Module list with weekly lessons and actionable tasks ready to start',
    'assets/screenshot-progress.png':
      'Progress tracking view displaying completed modules and growth metrics',
  };

  if (heroScreenshot && screenshotButtons.length) {
    screenshotButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const imagePath = button.dataset.image;
        if (!imagePath) {
          return;
        }

        if (heroScreenshot.getAttribute('src') !== imagePath) {
          heroScreenshot.setAttribute('src', imagePath);
        }

        if (screenshotAlts[imagePath]) {
          heroScreenshot.setAttribute('alt', screenshotAlts[imagePath]);
        }

        screenshotButtons.forEach((chip) => {
          const isActive = chip === button;
          chip.classList.toggle('active', isActive);
          chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
      });
    });
  }

  if (waitlistForm) {
    waitlistForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = waitlistForm.querySelector('#name');
      const emailInput = waitlistForm.querySelector('#email');
      const contextInput = waitlistForm.querySelector('#context');
      const successMessage = waitlistForm.querySelector('.form-success');

      const errors = {
        name: '',
        email: '',
        context: '',
      };

      if (!nameInput.value.trim()) {
        errors.name = 'Please add your name.';
      }

      if (!emailInput.value.trim()) {
        errors.email = 'An email allows us to confirm your spot.';
      } else if (!/^\S+@\S+\.\S+$/.test(emailInput.value.trim())) {
        errors.email = 'Use a valid email address.';
      }

      // Context is optional but we can flag excessive length to keep data tidy.
      if (contextInput.value.length > 500) {
        errors.context = 'Keep it under 500 characters.';
      }

      waitlistForm.querySelectorAll('.error').forEach((el) => {
        const key = el.dataset.for;
        el.textContent = errors[key] || '';
      });

      const hasErrors = Object.values(errors).some((message) => message.length);

      if (hasErrors) {
        successMessage.hidden = true;
        return;
      }

      const waitlistData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        context: contextInput.value.trim(),
        submittedAt: new Date().toISOString(),
      };

      try {
        const existing = JSON.parse(localStorage.getItem('coachpa-waitlist') || '[]');
        existing.push(waitlistData);
        localStorage.setItem('coachpa-waitlist', JSON.stringify(existing));
      } catch (error) {
        console.warn('Could not persist waitlist data locally:', error);
      }

      waitlistForm.reset();
      successMessage.hidden = false;
      if (typeof successMessage.focus === 'function') {
        successMessage.focus();
      }
    });
  }
});

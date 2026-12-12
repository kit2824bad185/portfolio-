/**
 * ==========================================================================
 * YASHWANTH S - PORTFOLIO SCRIPT
 * Features: Light Blue Constellation Canvas, Project Filtering,
 *           Typewriter Rotator, Modal System, Copy Toasts, Number Counters.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------------------
   * 1. Project Specifications Database (Strictly from Resume)
   * ------------------------------------------------------------------------ */
  const projectDatabase = {
    ventureguard: {
      badge: 'AI &amp; Data Science &bull; Hybrid RAG + Multi-Agent AI',
      title: 'VentureGuard AI — Intelligent Business Risk &amp; Loss Investigator',
      description: 'Developed an AI-powered business risk analysis platform that evaluates business ideas using financial, product, location, entrepreneur, and environmental factors.',
      highlights: [
        'Evaluates business ideas across financial, product, location, entrepreneur, and environmental dimensions.',
        'Implemented Hybrid RAG + Multi-Agent AI to retrieve historical business evidence, identify potential loss factors, and generate evidence-backed recommendations.',
        'Built explainable decision support, scenario-based profit analysis, business readiness scoring, and PDF reporting to help entrepreneurs make informed investment decisions.'
      ],
      techStack: ['Hybrid RAG', 'Multi-Agent AI', 'Explainable Decision Support', 'Scenario-Based Profit Analysis', 'PDF Reporting']
    },
    digitalbooks: {
      badge: 'MERN Stack',
      title: 'Managing and Lending Digital Books',
      description: 'Built a web-based platform for managing, publishing, and lending digital books with role-based access for authors, readers, and admins.',
      highlights: [
        'Role-based access control supporting authors, readers, and library admins.',
        'Implemented secure book uploads, reading history tracking, and seamless borrowing functionality.',
        'Added real-time book availability tracking and personalized reading history for efficient digital library management.'
      ],
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN Stack', 'Role-Based Access']
    },
    attendance: {
      badge: 'MERN Stack',
      title: 'Attendance Management System',
      description: 'Developed a digital system for tracking and managing student/employee attendance with real-time reporting and analytics.',
      highlights: [
        'Automated check-ins to reduce errors, providing secure role-based access for admins and users.',
        'Real-time attendance tracking, reporting, and analytics for students and employees.',
        'Implemented attendance history, automated report generation, and data management features, enabling efficient monitoring of attendance records and improving overall administrative workflow.'
      ],
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MERN Stack', 'Reporting & Analytics']
    }
  };

  /* ------------------------------------------------------------------------
   * 2. Scroll Progress Bar & Navbar Scroll State
   * ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById('scroll-progress');
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    highlightActiveNavLink();
  }, { passive: true });

  /* ------------------------------------------------------------------------
   * 3. Nav Active Link Highlight on Scroll
   * ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveNavLink() {
    const scrollY = window.pageYOffset + 140;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
   * 4. Mobile Drawer Navigation
   * ------------------------------------------------------------------------ */
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerLinks = document.querySelectorAll('.drawer-link, .drawer-link-cta');

  function openDrawer() {
    if (!mobileDrawer || !drawerOverlay) return;
    mobileDrawer.classList.add('open');
    drawerOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerOverlay) return;
    mobileDrawer.classList.remove('open');
    drawerOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);
  drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

  /* ------------------------------------------------------------------------
   * 5. Typewriter Role Rotator (Resume-accurate roles)
   * ------------------------------------------------------------------------ */
  const roleTypewriter = document.getElementById('role-typewriter');
  const roles = [
    'AI & Data Science',
    'MERN Stack Development',
    'Competitive Programming (1100+ DSA)',
    'C, C++, Java & Python'
  ];

  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeRole() {
    if (!roleTypewriter) return;

    const currentRole = roles[roleIdx];
    let typingSpeed = 70;

    if (isDeleting) {
      roleTypewriter.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 35;
    } else {
      roleTypewriter.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 75;
    }

    if (!isDeleting && charIdx === currentRole.length) {
      typingSpeed = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 400;
    }

    setTimeout(typeRole, typingSpeed);
  }

  typeRole();

  /* ------------------------------------------------------------------------
   * 6. Subtle Light Blue Constellation Canvas (Hero Background)
   * ------------------------------------------------------------------------ */
  const canvas = document.getElementById('hero-canvas');
  const heroSection = document.getElementById('hero');
  if (canvas && heroSection) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = heroSection.offsetWidth || window.innerWidth);
    let height = (canvas.height = heroSection.offsetHeight || window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = heroSection.offsetWidth || window.innerWidth;
      height = canvas.height = heroSection.offsetHeight || window.innerHeight;
    }, { passive: true });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 24), 55);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.65;
        this.vy = (Math.random() - 0.5) * 0.65;
        this.radius = Math.random() * 2 + 1.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(14, 165, 233, 0.45)';
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    let mouse = { x: null, y: null };
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    heroSection.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(14, 165, 233, ${0.18 * (1 - dist / 120)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(2, 132, 199, ${0.28 * (1 - dist / 150)})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animateCanvas);
    }

    animateCanvas();
  }

  /* ------------------------------------------------------------------------
   * 7. Number Counters Animation (Intersection Observer)
   * ------------------------------------------------------------------------ */
  const statElements = document.querySelectorAll('.stat-num, .cp-triplet-val');

  function animateElementCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseFloat(el.getAttribute('data-target'));
    const isDecimal = el.getAttribute('data-decimal') === 'true';
    const hasPlus = el.getAttribute('data-plus') === 'true';
    if (isNaN(target)) return;

    const duration = 1200;
    const startTime = performance.now();

    function updateNumber(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = target * easeProgress;

      if (isDecimal) {
        el.textContent = currentVal.toFixed(2);
      } else {
        el.textContent = Math.floor(currentVal) + (hasPlus ? '+' : '');
      }

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        if (isDecimal) {
          el.textContent = target.toFixed(2);
        } else {
          el.textContent = target + (hasPlus ? '+' : '');
        }
      }
    }

    requestAnimationFrame(updateNumber);
  }

  if (statElements.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateElementCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    statElements.forEach(el => counterObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
   * 8. Project Filtering (Clean toggle without inline transform collisions)
   * ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.classList.remove('is-hidden');
          card.classList.add('revealed');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
   * 9. Project Modal System
   * ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const modalTarget = document.getElementById('modal-content-target');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const detailButtons = document.querySelectorAll('.project-detail-btn');

  function openProjectModal(projectId) {
    const data = projectDatabase[projectId];
    if (!data || !modalTarget || !projectModal) return;

    modalTarget.innerHTML = `
      <span class="modal-header-badge">${data.badge}</span>
      <h3 class="modal-title" id="modal-title">${data.title}</h3>
      <p class="modal-desc">${data.description}</p>
      
      <h4 class="modal-section-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="m9 12 2 2 4-4"/></svg>
        Key Features &amp; Implementation
      </h4>
      <ul class="modal-bullets">
        ${data.highlights.map(item => `
          <li>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>

      <h4 class="modal-section-title">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
        Technologies Used
      </h4>
      <div class="modal-tech-list">
        ${data.techStack.map(tag => `<span class="tech-tag font-mono">${tag}</span>`).join('')}
      </div>

      <div style="display: flex; justify-content: flex-end; gap: 10px; margin-top: 20px;">
        <button class="btn btn-primary" type="button" id="modal-done-btn">
          Close Details
        </button>
      </div>
    `;

    const doneBtn = document.getElementById('modal-done-btn');
    if (doneBtn) doneBtn.addEventListener('click', closeProjectModal);

    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (projectModal) {
      projectModal.classList.remove('open');
      projectModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  detailButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('open')) {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
   * 10. Copy-to-Clipboard with Floating Toast Notification
   * ------------------------------------------------------------------------ */
  const copyButtons = document.querySelectorAll('.copy-btn');
  const toastContainer = document.getElementById('toast-container');

  function showToast(message) {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';

    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 24 24');
    icon.setAttribute('fill', 'none');
    icon.setAttribute('stroke', 'currentColor');
    icon.setAttribute('stroke-width', '2.2');
    icon.setAttribute('stroke-linecap', 'round');
    icon.setAttribute('stroke-linejoin', 'round');
    icon.innerHTML = '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>';

    const textSpan = document.createElement('span');
    textSpan.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(textSpan);
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentElement) toast.parentElement.removeChild(toast);
      }, 250);
    }, 3200);
  }

  copyButtons.forEach(btn => {
    btn.addEventListener('click', async () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`Copied ${textToCopy} to clipboard.`);
      } catch (err) {
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast(`Copied ${textToCopy} to clipboard.`);
      }
    });
  });

  /* ------------------------------------------------------------------------
   * 11. Contact Form Submission via mailto
   * ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:kit28.24bad185@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
      window.location.href = mailtoUrl;

      showToast('Opening your email client to send message to kit28.24bad185@gmail.com.');
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
   * 12. Back to Top Button
   * ------------------------------------------------------------------------ */
  const backToTopBtn = document.getElementById('back-to-top-btn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
   * 13. Scroll Reveal Animation (Intersection Observer)
   * ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
   * 14. Smooth Scroll for Anchor Links
   * ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 76;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - navH - 10;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
      }
    });
  });

});

/**
 * Navya Mallidi - Personal Portfolio JavaScript
 * Pure Vanilla JavaScript (ES6+)
 * Features:
 * - Theme Switcher (Dark/Light) with localStorage persistence
 * - Mobile Navigation Menu & Smooth Scroll Active Highlighting
 * - Dynamic Project Rendering from Data Array
 * - Interactive Terminal with Typing Animation & Command Prompt
 * - Scroll Reveal Animations & Animated Stat Counters
 * - Interactive DSA Topic Explanations
 * - Contact Form Validation & Feedback
 * - Resume Quick Preview Modal
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initActiveNav();
  renderProjects();
  initTerminal();
  initScrollReveal();
  initStatCounters();
  initFormValidation();
  initScrollTop();
  initModal();
});

/* --------------------------------------------------------------------------
   1. Theme Switcher (Light / Dark Mode with Persistence)
   -------------------------------------------------------------------------- */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('navya_portfolio_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (storedTheme === 'dark' || (!storedTheme && systemPrefersDark)) {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('navya_portfolio_theme', isDark ? 'dark' : 'light');
    });
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburger.classList.toggle('is-active');
    hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function closeMenu() {
    navMenu.classList.remove('is-open');
    hamburger.classList.remove('is-active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('is-open')) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Highlighting on Scroll
   -------------------------------------------------------------------------- */
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
}

/* --------------------------------------------------------------------------
   4. Dynamic Project Data & Rendering
   -------------------------------------------------------------------------- */
const projects = [
  {
    id: 'coding-platform',
    title: 'Coding Question Platform',
    category: 'Learning Platform',
    icon: '⚡',
    description: 'A structured web platform designed for practicing coding questions with dual persona workflows for learners and educators.',
    features: [
      'Student & Admin Modes',
      'Company-Specific Questions',
      'Topic-Wise Filtering',
      'Custom Test Cases',
      'Structured Coding Practice'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'REST API'],
    github: 'https://github.com/navyamallidi',
    demo: '#projects',
    highlight: 'Comprehensive test runner & category filter'
  },
  {
    id: 'dsa-platform',
    title: 'DSA Learning Platform',
    category: 'Education & DSA',
    icon: '🌳',
    description: 'An interactive, structured curriculum platform built to guide learners from fundamental data structures to complex graph & dynamic programming patterns.',
    features: [
      'Topic-Based Learning Paths',
      'Curated Practice Questions',
      'Visual Algorithm Breakdowns',
      'Pattern Recognition Guides',
      'Code Examples & Explanations'
    ],
    technologies: ['JavaScript', 'CSS Grid', 'HTML5', 'Web APIs'],
    github: 'https://github.com/navyamallidi',
    demo: '#projects',
    highlight: 'Interactive step-by-step logic visualization'
  },
  {
    id: 'web-dev-showcase',
    title: 'Modern Web Application Showcase',
    category: 'Web Development',
    icon: '💻',
    description: 'A modular, high-performance web application template demonstrating clean component architecture, responsive design, and modern client-side state handling.',
    features: [
      'Responsive Mobile-First UI',
      'Accessible Form Controls',
      'Modular Architecture',
      'Zero-Dependency Vanilla Core',
      'Extensible API Hooks'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage', 'Flexbox'],
    github: 'https://github.com/navyamallidi',
    demo: '#projects',
    highlight: 'Clean, easily replaceable foundation for future projects'
  }
];

function renderProjects() {
  const container = document.getElementById('projects-container');
  if (!container) return;

  container.innerHTML = projects.map(proj => `
    <article class="project-card reveal" id="project-${proj.id}">
      <div class="project-banner">
        <span class="project-category-badge">${proj.category}</span>
        <div class="project-visual-icon">${proj.icon}</div>
        <div style="font-size: 0.8125rem; font-weight: 600; color: var(--text-muted);">${proj.highlight}</div>
      </div>
      
      <div class="project-content">
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-desc">${proj.description}</p>
        
        <div class="project-features">
          <div class="project-features-title">Key Highlights</div>
          <div class="project-features-list">
            ${proj.features.map(f => `<span class="feature-pill">✓ ${f}</span>`).join('')}
          </div>
        </div>
        
        <div class="project-tech-tags">
          ${proj.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        
        <div class="project-actions">
          <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" id="btn-github-${proj.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
            GitHub
          </a>
          <button class="btn btn-primary btn-sm btn-project-demo" data-project-id="${proj.id}" id="btn-demo-${proj.id}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            Explore Details
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Attach demo button handlers
  document.querySelectorAll('.btn-project-demo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const projId = btn.getAttribute('data-project-id');
      const project = projects.find(p => p.id === projId);
      if (project) {
        showProjectModal(project);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Terminal with Typing Animation & Command Line
   -------------------------------------------------------------------------- */
function initTerminal() {
  const terminalContent = document.getElementById('terminal-content');
  const terminalInput = document.getElementById('terminal-cmd-input');
  if (!terminalContent) return;

  const terminalData = [
    {
      command: 'whoami',
      output: 'Navya Mallidi\nTechnical Trainer @ FACE Prep (2024 - Present) | DSA Educator | Developer\nTrained over 6,000+ students in Programming & Algorithmic Problem Solving'
    },
    {
      command: 'interests',
      output: 'Data Structures & Algorithms\nProblem Solving\nTechnical Education\nSoftware Development\nWeb Development'
    },
    {
      command: 'currently_building',
      output: 'Coding platforms and structured learning experiences'
    }
  ];

  let blockIndex = 0;

  function typeNextBlock() {
    if (blockIndex >= terminalData.length) {
      if (terminalInput) {
        terminalInput.focus();
      }
      return;
    }

    const item = terminalData[blockIndex];
    const blockEl = document.createElement('div');
    blockEl.className = 'term-block';
    blockEl.innerHTML = `
      <div class="term-prompt-line">
        <span>navya@portfolio:~$</span>
        <span class="term-cmd" id="term-cmd-${blockIndex}"></span>
        <span class="term-cursor" id="term-cursor-${blockIndex}"></span>
      </div>
      <div class="term-output" id="term-out-${blockIndex}" style="display:none;"></div>
    `;
    terminalContent.appendChild(blockEl);

    const cmdSpan = document.getElementById(`term-cmd-${blockIndex}`);
    const cursorSpan = document.getElementById(`term-cursor-${blockIndex}`);
    const outDiv = document.getElementById(`term-out-${blockIndex}`);

    let charIndex = 0;
    const typingInterval = setInterval(() => {
      if (charIndex < item.command.length) {
        cmdSpan.textContent += item.command.charAt(charIndex);
        charIndex++;
      } else {
        clearInterval(typingInterval);
        cursorSpan.style.display = 'none';
        outDiv.style.display = 'block';
        outDiv.textContent = item.output;
        blockIndex++;
        setTimeout(typeNextBlock, 500);
      }
    }, 45);
  }

  // Start initial typing
  setTimeout(typeNextBlock, 600);

  // Handle interactive commands
  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        terminalInput.value = '';

        const userBlock = document.createElement('div');
        userBlock.className = 'term-block';
        
        let response = '';
        switch (cmd) {
          case 'help':
            response = 'Available commands: whoami, experience, interests, currently_building, skills, projects, resume, contact, quote, clear';
            break;
          case 'whoami':
            response = 'Navya Mallidi — Technical Trainer @ FACE Prep | DSA Educator | Developer\nTrained 6,000+ students in programming & DSA since 2024.';
            break;
          case 'experience':
            response = 'Technical Trainer @ FACE Prep (Focus Academy for Career Enhancement)\nDuration: 2024 - Present\nImpact: Trained 6,000+ students across colleges in Python, Java, C++, JavaScript & Data Structures.';
            break;
          case 'resume':
            response = 'Access Navya\'s Resume: https://drive.google.com/file/d/1S3ce3oVoRY6m5Hid9Zb7SpEB7DT0pw0E/view?usp=sharing';
            break;
          case 'interests':
            response = '• Data Structures & Algorithms\n• Problem Solving\n• Technical Education\n• Software Development\n• Web Development';
            break;
          case 'currently_building':
            response = 'Coding platforms and structured learning experiences designed to help learners master problem solving.';
            break;
          case 'skills':
            response = 'Languages: Python, Java, C++, JavaScript\nDSA: Trees, Graphs, DP, Sliding Window, Recursion, etc.\nWeb: HTML, CSS, JavaScript, React, Node.js, MongoDB, Firebase';
            break;
          case 'projects':
            response = '1. Coding Question Platform (Student & Admin Modes)\n2. DSA Learning Platform (Structured Visual Curriculum)\n3. Web Development Project Showcase';
            break;
          case 'contact':
            response = 'Email: mallidinavya635@gmail.com\nLinkedIn: https://linkedin.com/in/navyamallidi\nGitHub: https://github.com/navyamallidi';
            break;
          case 'quote':
            response = '"I teach people how to think, not just how to code." — Navya Mallidi';
            break;
          case 'clear':
            terminalContent.innerHTML = '';
            return;
          case '':
            return;
          default:
            response = `command not found: "${cmd}". Type "help" for a list of commands.`;
        }

        userBlock.innerHTML = `
          <div class="term-prompt-line">
            <span>navya@portfolio:~$</span>
            <span class="term-cmd">${escapeHtml(cmd)}</span>
          </div>
          <div class="term-output">${escapeHtml(response)}</div>
        `;
        terminalContent.appendChild(userBlock);
        terminalContent.scrollTop = terminalContent.scrollHeight;
      }
    });
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

/* --------------------------------------------------------------------------
   6. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }
}

/* --------------------------------------------------------------------------
   7. Stat Counters
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const statValues = document.querySelectorAll('.stat-value[data-target]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'), 10);
          const suffix = el.getAttribute('data-suffix') || '+';
          animateCount(el, target, suffix);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    statValues.forEach(el => observer.observe(el));
  }
}

function animateCount(element, target, suffix) {
  let count = 0;
  const duration = 1400; // ms
  const stepTime = 25;
  const totalSteps = duration / stepTime;
  const increment = target / totalSteps;

  const timer = setInterval(() => {
    count += increment;
    if (count >= target) {
      count = target;
      clearInterval(timer);
      element.textContent = `${target}${suffix}`;
    } else {
      element.textContent = `${Math.floor(count)}${suffix}`;
    }
  }, stepTime);
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation & Friendly Feedback
   -------------------------------------------------------------------------- */
function initFormValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const subjectInput = document.getElementById('form-subject');
  const messageInput = document.getElementById('form-message');
  const statusDiv = document.getElementById('form-status');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(input, condition, errorId, errorMsg) {
    const errorEl = document.getElementById(errorId);
    if (!condition) {
      input.classList.add('is-invalid');
      if (errorEl) {
        errorEl.textContent = errorMsg;
        errorEl.classList.add('is-visible');
      }
      return false;
    } else {
      input.classList.remove('is-invalid');
      if (errorEl) {
        errorEl.classList.remove('is-visible');
      }
      return true;
    }
  }

  // Real-time blur validation
  if (nameInput) {
    nameInput.addEventListener('blur', () => {
      validateField(nameInput, nameInput.value.trim().length >= 2, 'error-name', 'Please enter your name (at least 2 characters).');
    });
  }

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      validateField(emailInput, emailRegex.test(emailInput.value.trim()), 'error-email', 'Please enter a valid email address.');
    });
  }

  if (subjectInput) {
    subjectInput.addEventListener('blur', () => {
      validateField(subjectInput, subjectInput.value.trim().length >= 3, 'error-subject', 'Please enter a subject.');
    });
  }

  if (messageInput) {
    messageInput.addEventListener('blur', () => {
      validateField(messageInput, messageInput.value.trim().length >= 15, 'error-message', 'Message must be at least 15 characters long.');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, nameInput.value.trim().length >= 2, 'error-name', 'Please enter your name (at least 2 characters).');
    const isEmailValid = validateField(emailInput, emailRegex.test(emailInput.value.trim()), 'error-email', 'Please enter a valid email address.');
    const isSubjectValid = validateField(subjectInput, subjectInput.value.trim().length >= 3, 'error-subject', 'Please enter a subject.');
    const isMessageValid = validateField(messageInput, messageInput.value.trim().length >= 15, 'error-message', 'Message must be at least 15 characters long.');

    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
      // Form is valid! Display friendly success feedback
      if (statusDiv) {
        statusDiv.className = 'form-status success';
        statusDiv.innerHTML = `
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          <span>Thank you, <strong>${escapeHtml(nameInput.value.trim())}</strong>! Your message has been prepared. Feel free to connect directly via email as well.</span>
        `;
        statusDiv.style.display = 'flex';
      }

      form.reset();
      
      // Auto clear success message after 7 seconds
      setTimeout(() => {
        if (statusDiv) statusDiv.style.display = 'none';
      }, 7000);
    }
  });
}

/* --------------------------------------------------------------------------
   9. Scroll To Top Button
   -------------------------------------------------------------------------- */
function initScrollTop() {
  const scrollBtn = document.getElementById('scroll-top-btn');
  if (!scrollBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollBtn.classList.add('is-visible');
    } else {
      scrollBtn.classList.remove('is-visible');
    }
  }, { passive: true });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* --------------------------------------------------------------------------
   10. Modal Quick View & Project Details
   -------------------------------------------------------------------------- */
function initModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');
  const resumeBtn = document.getElementById('btn-quick-resume');

  if (!backdrop) return;

  function closeModal() {
    backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('is-open')) {
      closeModal();
    }
  });

  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => {
      showResumeModal();
    });
  }
}

function showResumeModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!backdrop || !title || !body) return;

  title.textContent = 'Navya Mallidi — Resume Overview';
  body.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      <div style="padding-bottom: 1rem; border-bottom: 1px solid var(--border);">
        <h4 style="font-size: 1.125rem; font-weight: 700; color: var(--primary); margin-bottom: 0.25rem;">Technical Trainer @ FACE Prep | DSA Educator | Developer</h4>
        <p style="color: var(--text-secondary); font-size: 0.9375rem;">Email: mallidinavya635@gmail.com | Location: India | Experience: 2024 &ndash; Present</p>
      </div>

      <div>
        <h5 style="font-weight: 700; font-size: 0.9375rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.05em;">Professional Summary</h5>
        <p style="font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.6;">
          Dedicated <strong>Technical Trainer at FACE Prep</strong> (working since 2024), having mentored and trained over <strong>6,000+ students</strong> across engineering colleges in Python, Java, C++, JavaScript, and Data Structures &amp; Algorithms. Specializing in simplifying complex algorithmic concepts, optimizing problem-solving strategies for placement exams, and building digital learning tools.
        </p>
      </div>

      <div>
        <h5 style="font-weight: 700; font-size: 0.9375rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.05em;">Core Competencies</h5>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
          <span class="tech-tag">Data Structures &amp; Algorithms</span>
          <span class="tech-tag">Campus Placement Training</span>
          <span class="tech-tag">Python &amp; Java</span>
          <span class="tech-tag">C++ &amp; JavaScript</span>
          <span class="tech-tag">Problem Solving &amp; Optimization</span>
          <span class="tech-tag">Curriculum Design</span>
          <span class="tech-tag">Technical Mentorship (6000+ Students)</span>
          <span class="tech-tag">Web Development</span>
        </div>
      </div>

      <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <span style="font-size: 0.8125rem; color: var(--text-muted);">View complete CV on Google Drive</span>
        <a href="https://drive.google.com/file/d/1S3ce3oVoRY6m5Hid9Zb7SpEB7DT0pw0E/view?usp=sharing" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          Open Resume (Google Drive)
        </a>
      </div>
    </div>
  `;

  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function showProjectModal(project) {
  const backdrop = document.getElementById('modal-backdrop');
  const title = document.getElementById('modal-title');
  const body = document.getElementById('modal-body');
  if (!backdrop || !title || !body) return;

  title.textContent = project.title;
  body.innerHTML = `
    <div style="display: flex; flex-direction: column; gap: 1.25rem;">
      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <span style="font-size: 2rem;">${project.icon}</span>
        <div>
          <span class="tech-tag">${project.category}</span>
          <p style="color: var(--text-secondary); font-size: 0.9375rem; margin-top: 0.25rem;">${project.description}</p>
        </div>
      </div>

      <div style="background: var(--surface-alt); padding: 1.25rem; border-radius: var(--radius-md); border: 1px solid var(--border);">
        <h5 style="font-weight: 700; font-size: 0.875rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.75rem; letter-spacing: 0.05em;">Core Architecture & Features</h5>
        <ul style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.9375rem; color: var(--text-secondary);">
          ${project.features.map(f => `<li>• <strong>${f}</strong>: Engineered for intuitive learner and instructor workflow.</li>`).join('')}
        </ul>
      </div>

      <div>
        <h5 style="font-weight: 700; font-size: 0.875rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; letter-spacing: 0.05em;">Technologies Used</h5>
        <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
          ${project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>

      <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border); display: flex; gap: 0.75rem;">
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          GitHub Repository
        </a>
      </div>
    </div>
  `;

  backdrop.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

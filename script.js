/* ═══════════════════════════════════════════════════════
   INTERACTIVE STUDENT DASHBOARD — SCRIPT
   ═══════════════════════════════════════════════════════
   Built with vanilla JavaScript — no frameworks.
   Uses DOM manipulation, event listeners, arrays/objects,
   Local Storage, and form validation.
   ═══════════════════════════════════════════════════════ */

// ──────────────────────────────────────────────────────
// APPLICATION STATE (stored in an object)
// ──────────────────────────────────────────────────────
const AppState = {
  students: [],       // Array of student objects
  theme: 'light',     // 'light' | 'dark'
};

// ──────────────────────────────────────────────────────
// DOM REFERENCES
// ──────────────────────────────────────────────────────
const DOM = {
  // Navigation
  navbar: document.getElementById('navbar'),
  navMenu: document.getElementById('nav-menu'),
  hamburger: document.getElementById('hamburger'),
  navLinks: document.querySelectorAll('.nav-link'),

  // Theme
  themeToggle: document.getElementById('theme-toggle'),

  // Dropdown
  dropdown: document.getElementById('feature-dropdown'),
  dropdownTrigger: document.getElementById('dropdown-trigger'),
  dropdownValue: document.getElementById('dropdown-value'),
  dropdownMenu: document.getElementById('dropdown-menu'),
  dropdownItems: document.querySelectorAll('.dropdown-item'),
  featureDetailCard: document.getElementById('feature-detail-card'),

  // Modal
  modalOverlay: document.getElementById('modal-overlay'),
  modal: document.getElementById('modal'),
  modalOpenBtn: document.getElementById('open-modal-btn'),
  modalCloseBtn: document.getElementById('modal-close'),
  modalCta: document.getElementById('modal-cta'),

  // Form
  form: document.getElementById('register-form'),
  fullname: document.getElementById('fullname'),
  email: document.getElementById('email'),
  phone: document.getElementById('phone'),
  course: document.getElementById('course'),
  bio: document.getElementById('bio'),
  charCount: document.getElementById('char-count'),
  submitBtn: document.getElementById('submit-btn'),
  successMessage: document.getElementById('success-message'),
  registerAnotherBtn: document.getElementById('register-another-btn'),

  // Students table
  studentsTableWrapper: document.getElementById('students-table-wrapper'),
  studentsTbody: document.getElementById('students-tbody'),
  noStudents: document.getElementById('no-students'),

  // Toast
  toastContainer: document.getElementById('toast-container'),
};

// ──────────────────────────────────────────────────────
// FEATURE DATA (used by the dropdown component)
// ──────────────────────────────────────────────────────
const FEATURE_DATA = {
  'course-catalog': {
    icon: 'fa-solid fa-book',
    title: 'Course Catalog',
    description: 'Browse hundreds of courses across every department. Filter by subject, difficulty, or availability to find the perfect fit for your semester.',
  },
  'grade-tracker': {
    icon: 'fa-solid fa-chart-line',
    title: 'Grade Tracker',
    description: 'Monitor your GPA in real time. View grades by course, semester, or cumulatively and get insights into your academic trajectory.',
  },
  'schedule-planner': {
    icon: 'fa-solid fa-calendar-days',
    title: 'Schedule Planner',
    description: 'Build your weekly class schedule with drag-and-drop simplicity. Avoid conflicts and optimize your time with our intelligent planner.',
  },
  'student-community': {
    icon: 'fa-solid fa-users',
    title: 'Student Community',
    description: 'Connect with fellow students, join study groups, share notes, and collaborate on projects — all within a safe, moderated space.',
  },
  'resource-library': {
    icon: 'fa-solid fa-folder-open',
    title: 'Resource Library',
    description: 'Access lecture slides, textbooks, past exams, and curated study materials uploaded by professors and peers.',
  },
};

// Course name lookup for the table
const COURSE_NAMES = {
  cs101: 'CS 101',
  math201: 'MATH 201',
  eng150: 'ENG 150',
  phys110: 'PHYS 110',
  art100: 'ART 100',
};

// ══════════════════════════════════════════════════════
// 1. NAVIGATION
// ══════════════════════════════════════════════════════

/**
 * Toggle mobile hamburger menu open/close.
 */
function toggleMobileMenu() {
  DOM.hamburger.classList.toggle('active');
  DOM.navMenu.classList.toggle('open');
}

/**
 * Close mobile menu (e.g. after clicking a link).
 */
function closeMobileMenu() {
  DOM.hamburger.classList.remove('active');
  DOM.navMenu.classList.remove('open');
}

/**
 * Update active nav link based on scroll position.
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      DOM.navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === id) {
          link.classList.add('active');
        }
      });
    }
  });
}

/**
 * Add shadow to navbar on scroll.
 */
function handleNavbarScroll() {
  if (window.scrollY > 20) {
    DOM.navbar.classList.add('scrolled');
  } else {
    DOM.navbar.classList.remove('scrolled');
  }
}

// — Event listeners —
DOM.hamburger.addEventListener('click', toggleMobileMenu);

DOM.navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    closeMobileMenu();
  });
});

window.addEventListener('scroll', () => {
  handleNavbarScroll();
  updateActiveNavLink();
});

// ══════════════════════════════════════════════════════
// 2. THEME SWITCHER (with Local Storage)
// ══════════════════════════════════════════════════════

/**
 * Apply the given theme to the document and save to Local Storage.
 * @param {'light'|'dark'} theme
 */
function setTheme(theme) {
  AppState.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('studenthub-theme', theme);
}

/**
 * Toggle between light and dark themes.
 */
function toggleTheme() {
  const next = AppState.theme === 'light' ? 'dark' : 'light';
  setTheme(next);
}

/**
 * Initialize theme from Local Storage or system preference.
 */
function initTheme() {
  const saved = localStorage.getItem('studenthub-theme');
  if (saved) {
    setTheme(saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }
}

DOM.themeToggle.addEventListener('click', toggleTheme);

// ══════════════════════════════════════════════════════
// 3. CUSTOM DROPDOWN
// ══════════════════════════════════════════════════════

/**
 * Toggle the custom dropdown open/close.
 */
function toggleDropdown() {
  const isOpen = DOM.dropdown.classList.toggle('open');
  DOM.dropdownTrigger.setAttribute('aria-expanded', isOpen);
}

/**
 * Close the dropdown.
 */
function closeDropdown() {
  DOM.dropdown.classList.remove('open');
  DOM.dropdownTrigger.setAttribute('aria-expanded', 'false');
}

/**
 * Select a dropdown item and render the feature detail card.
 * @param {HTMLElement} item
 */
function selectDropdownItem(item) {
  const value = item.dataset.value;
  const label = item.textContent.trim();

  // Update trigger text
  DOM.dropdownValue.textContent = label;

  // Update selected state
  DOM.dropdownItems.forEach((i) => i.classList.remove('selected'));
  item.classList.add('selected');

  // Render feature detail
  renderFeatureDetail(value);

  // Close
  closeDropdown();
}

/**
 * Render the feature detail card content.
 * @param {string} featureKey
 */
function renderFeatureDetail(featureKey) {
  const data = FEATURE_DATA[featureKey];
  if (!data) return;

  DOM.featureDetailCard.innerHTML = `
    <div class="detail-icon"><i class="${data.icon}"></i></div>
    <h3>${data.title}</h3>
    <p>${data.description}</p>
  `;
}

// — Event listeners —
DOM.dropdownTrigger.addEventListener('click', (e) => {
  e.stopPropagation();
  toggleDropdown();
});

DOM.dropdownItems.forEach((item) => {
  item.addEventListener('click', () => selectDropdownItem(item));
});

// Close dropdown on outside click
document.addEventListener('click', (e) => {
  if (!DOM.dropdown.contains(e.target)) {
    closeDropdown();
  }
});

// ══════════════════════════════════════════════════════
// 4. MODAL POPUP
// ══════════════════════════════════════════════════════

/**
 * Open the modal popup.
 */
function openModal() {
  DOM.modalOverlay.classList.add('visible');
  document.body.style.overflow = 'hidden'; // Prevent background scroll
}

/**
 * Close the modal popup.
 */
function closeModal() {
  DOM.modalOverlay.classList.remove('visible');
  document.body.style.overflow = '';
}

// — Event listeners —
DOM.modalOpenBtn.addEventListener('click', openModal);
DOM.modalCloseBtn.addEventListener('click', closeModal);
DOM.modalCta.addEventListener('click', closeModal);

// Close modal on overlay click (but not modal body)
DOM.modalOverlay.addEventListener('click', (e) => {
  if (e.target === DOM.modalOverlay) {
    closeModal();
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeDropdown();
  }
});

// ══════════════════════════════════════════════════════
// 5. FORM VALIDATION
// ══════════════════════════════════════════════════════

/**
 * Validation rules for each field.
 * Each rule is an object with { test, message }.
 */
const VALIDATION_RULES = {
  fullname: [
    {
      test: (v) => v.trim().length >= 2,
      message: 'Full name must be at least 2 characters.',
    },
    {
      test: (v) => /^[a-zA-Z\s\-'.]+$/.test(v.trim()),
      message: 'Name can only contain letters, spaces, hyphens, and apostrophes.',
    },
  ],
  email: [
    {
      test: (v) => v.trim().length > 0,
      message: 'Email address is required.',
    },
    {
      test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
      message: 'Please enter a valid email address.',
    },
  ],
  phone: [
    {
      test: (v) => v.trim().length > 0,
      message: 'Phone number is required.',
    },
    {
      test: (v) => /^[\d\s\+\-\(\)]{7,20}$/.test(v.trim()),
      message: 'Please enter a valid phone number (7-20 digits).',
    },
  ],
  course: [
    {
      test: (v) => v.length > 0,
      message: 'Please select a course.',
    },
  ],
};

/**
 * Validate a single form field. Returns true if valid.
 * @param {string} fieldName
 * @returns {boolean}
 */
function validateField(fieldName) {
  const input = DOM[fieldName];
  const value = input.value;
  const rules = VALIDATION_RULES[fieldName];
  const group = document.getElementById(`group-${fieldName}`);
  const errorEl = document.getElementById(`error-${fieldName}`);

  // Clear previous state
  group.classList.remove('error', 'success');
  errorEl.textContent = '';

  if (!rules) return true;

  for (const rule of rules) {
    if (!rule.test(value)) {
      group.classList.add('error');
      errorEl.textContent = rule.message;
      return false;
    }
  }

  group.classList.add('success');
  return true;
}

/**
 * Validate the entire form. Returns true if all fields pass.
 * @returns {boolean}
 */
function validateForm() {
  const fields = ['fullname', 'email', 'phone', 'course'];
  let isValid = true;

  fields.forEach((field) => {
    if (!validateField(field)) {
      isValid = false;
    }
  });

  return isValid;
}

// Real-time validation on blur
['fullname', 'email', 'phone', 'course'].forEach((field) => {
  DOM[field].addEventListener('blur', () => validateField(field));
  // Also validate on input (after first blur attempt)
  DOM[field].addEventListener('input', () => {
    const group = document.getElementById(`group-${field}`);
    if (group.classList.contains('error') || group.classList.contains('success')) {
      validateField(field);
    }
  });
});

// ══════════════════════════════════════════════════════
// 6. LIVE CHARACTER COUNTER
// ══════════════════════════════════════════════════════

/**
 * Update the character counter for the bio textarea.
 */
function updateCharCounter() {
  const length = DOM.bio.value.length;
  const max = 250;
  DOM.charCount.textContent = length;

  const counterEl = DOM.charCount.parentElement;
  counterEl.classList.remove('warning', 'danger');

  if (length >= max) {
    counterEl.classList.add('danger');
  } else if (length >= max * 0.8) {
    counterEl.classList.add('warning');
  }
}

DOM.bio.addEventListener('input', updateCharCounter);

// ══════════════════════════════════════════════════════
// 7. FORM SUBMISSION & LOCAL STORAGE
// ══════════════════════════════════════════════════════

/**
 * Handle form submission.
 * @param {Event} e
 */
function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) {
    showToast('Please fix the errors before submitting.', 'error');
    return;
  }

  // Build student object
  const student = {
    id: Date.now(),
    fullname: DOM.fullname.value.trim(),
    email: DOM.email.value.trim(),
    phone: DOM.phone.value.trim(),
    course: DOM.course.value,
    bio: DOM.bio.value.trim(),
    registeredAt: new Date().toISOString(),
  };

  // Save to state and Local Storage
  AppState.students.push(student);
  saveStudents();

  // Show success
  DOM.successMessage.classList.add('visible');
  showToast(`${student.fullname} registered successfully!`, 'success');

  // Refresh table
  renderStudentsTable();
}

/**
 * Reset the form and hide the success overlay.
 */
function resetForm() {
  DOM.form.reset();
  DOM.successMessage.classList.remove('visible');

  // Clear validation states
  ['fullname', 'email', 'phone', 'course'].forEach((field) => {
    const group = document.getElementById(`group-${field}`);
    group.classList.remove('error', 'success');
    document.getElementById(`error-${field}`).textContent = '';
  });

  // Reset character counter
  DOM.charCount.textContent = '0';
  DOM.charCount.parentElement.classList.remove('warning', 'danger');
}

/**
 * Save students array to Local Storage.
 */
function saveStudents() {
  localStorage.setItem('studenthub-students', JSON.stringify(AppState.students));
}

/**
 * Load students array from Local Storage.
 */
function loadStudents() {
  const data = localStorage.getItem('studenthub-students');
  if (data) {
    try {
      AppState.students = JSON.parse(data);
    } catch {
      AppState.students = [];
    }
  }
}

/**
 * Delete a student by ID.
 * @param {number} id
 */
function deleteStudent(id) {
  AppState.students = AppState.students.filter((s) => s.id !== id);
  saveStudents();
  renderStudentsTable();
  showToast('Student removed.', 'info');
}

/**
 * Render the registered students table.
 */
function renderStudentsTable() {
  const students = AppState.students;

  if (students.length === 0) {
    DOM.studentsTableWrapper.classList.remove('visible');
    return;
  }

  DOM.studentsTableWrapper.classList.add('visible');
  DOM.noStudents.style.display = 'none';

  DOM.studentsTbody.innerHTML = students
    .map(
      (s, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${escapeHTML(s.fullname)}</td>
      <td>${escapeHTML(s.email)}</td>
      <td>${escapeHTML(s.phone)}</td>
      <td>${COURSE_NAMES[s.course] || s.course}</td>
      <td>
        <button class="btn btn-sm btn-danger" onclick="deleteStudent(${s.id})" aria-label="Delete ${escapeHTML(s.fullname)}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </td>
    </tr>
  `
    )
    .join('');
}

/**
 * Escape HTML entities to prevent XSS.
 * @param {string} str
 * @returns {string}
 */
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// — Event listeners —
DOM.form.addEventListener('submit', handleFormSubmit);
DOM.registerAnotherBtn.addEventListener('click', resetForm);

// ══════════════════════════════════════════════════════
// 8. FAQ ACCORDION
// ══════════════════════════════════════════════════════

/**
 * Initialize the FAQ accordion.
 */
function initAccordion() {
  const items = document.querySelectorAll('.accordion-item');

  items.forEach((item) => {
    const trigger = item.querySelector('.accordion-trigger');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      const content = item.querySelector('.accordion-content');

      // Close all items
      items.forEach((otherItem) => {
        otherItem.classList.remove('active');
        const otherContent = otherItem.querySelector('.accordion-content');
        otherContent.style.maxHeight = null;
        otherItem.querySelector('.accordion-trigger').setAttribute('aria-expanded', 'false');
      });

      // Open clicked item (if it wasn't already open)
      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

// ══════════════════════════════════════════════════════
// 9. TOAST NOTIFICATIONS
// ══════════════════════════════════════════════════════

/**
 * Show a toast notification.
 * @param {string} message
 * @param {'success'|'error'|'info'} type
 */
function showToast(message, type = 'info') {
  const icons = {
    success: 'fa-solid fa-circle-check',
    error: 'fa-solid fa-circle-exclamation',
    info: 'fa-solid fa-circle-info',
  };

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon"><i class="${icons[type]}"></i></span>
    <span>${message}</span>
  `;

  DOM.toastContainer.appendChild(toast);

  // Auto-remove after 4 seconds
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }, 4000);
}

// ══════════════════════════════════════════════════════
// 10. HERO COUNTER ANIMATION
// ══════════════════════════════════════════════════════

/**
 * Animate stat counters in the hero section.
 */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');

  counters.forEach((counter) => {
    const target = parseInt(counter.dataset.target, 10);
    const duration = 2000; // ms
    const step = target / (duration / 16); // ~60fps
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// ══════════════════════════════════════════════════════
// 11. SCROLL REVEAL ANIMATIONS
// ══════════════════════════════════════════════════════

/**
 * Initialize scroll-reveal for elements with the '.reveal' class.
 * Uses IntersectionObserver for performance.
 */
function initScrollReveal() {
  // Add .reveal class to animatable elements
  const revealSelectors = [
    '.section-header',
    '.feature-card',
    '.dropdown-wrapper',
    '.feature-detail-card',
    '.form-wrapper',
    '.accordion-item',
    '.students-table-wrapper',
  ];

  revealSelectors.forEach((selector) => {
    document.querySelectorAll(selector).forEach((el, index) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${index * 0.08}s`;
    });
  });

  // Observe
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

// ══════════════════════════════════════════════════════
// 12. INITIALIZATION
// ══════════════════════════════════════════════════════

/**
 * Boot the application.
 */
function init() {
  // Theme
  initTheme();

  // Load persisted students
  loadStudents();
  renderStudentsTable();

  // Accordion
  initAccordion();

  // Counter animation (triggered on scroll into hero)
  const heroObserver = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        heroObserver.disconnect();
      }
    },
    { threshold: 0.3 }
  );
  heroObserver.observe(document.getElementById('hero'));

  // Scroll reveal
  initScrollReveal();
}

// Run after DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);

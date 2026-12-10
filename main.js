/* ═══════════════════════════════════════════════════════════
   PORTFOLIO JS — Srujalkumar Patel
   ═══════════════════════════════════════════════════════════ */

/* ── Typing effect for Hero Roles ── */
const ROLES = [
  'AI/ML Engineer',
  'Python Developer',
  'Machine Learning Enthusiast',
  'Generative AI Explorer'
];

let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const typedEl = document.getElementById('typedOutput');

function typeLoop() {
  if (!typedEl) return;
  const current = ROLES[roleIdx];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx = (roleIdx + 1) % ROLES.length;
    }
  }
  setTimeout(typeLoop, deleting ? 45 : 85);
}
typeLoop();

/* ── Featured Project Mini-Card Switcher (Hero Top-Right) ── */
const MINI_PROJECTS = [
  {
    coverTitle: 'Data\nXpert',
    title: 'DataXpert',
    desc: 'AI-Assisted Business Data Analytics Platform built with Flask, Pandas & Supabase.',
    tags: 'Python / Flask / Supabase',
    coverBg: '#f8dccb',
    spine: '#ff3e1d'
  },
  {
    coverTitle: 'Smart\nE-Print',
    title: 'Smart E-Print',
    desc: 'Smart Online Printing Management System with FastAPI, admin dashboard & print agent.',
    tags: 'Python / FastAPI / Vercel',
    coverBg: '#d3e3d2',
    spine: '#5f8d6b'
  },
  {
    coverTitle: 'Agri\nCare',
    title: 'AgriCare',
    desc: 'Frontend agriculture & pesticide shopping platform with accessible product browsing.',
    tags: 'HTML / CSS / JavaScript',
    coverBg: '#f4e6c3',
    spine: '#c98a2c'
  }
];

let miniIdx = 0;
const fmNextBtn = document.getElementById('fmNextBtn');
const fmCover = document.getElementById('fmCover');
const fmCoverTitle = document.getElementById('fmCoverTitle');
const fmCoverNum = document.getElementById('fmCoverNum');
const fmTitle = document.getElementById('fmTitle');
const fmDesc = document.getElementById('fmDesc');
const fmTags = document.getElementById('fmTags');

function renderMiniProject(idx) {
  const p = MINI_PROJECTS[idx];
  if (!fmCoverTitle) return;
  fmCoverTitle.innerHTML = p.coverTitle.replace(/\n/g, '<br />');
  fmCoverNum.textContent = `0${idx + 1} / 0${MINI_PROJECTS.length}`;
  fmTitle.textContent = p.title;
  fmDesc.textContent = p.desc;
  fmTags.textContent = p.tags;
  if (fmCover) {
    fmCover.style.background = p.coverBg;
    fmCover.style.borderLeftColor = p.spine;
  }
}

if (fmNextBtn) {
  fmNextBtn.addEventListener('click', () => {
    miniIdx = (miniIdx + 1) % MINI_PROJECTS.length;
    renderMiniProject(miniIdx);
  });
}

/* ── Interactive Note Card (Hero Bottom-Right) ── */
const NOTES = [
  'I build practical AI, Machine Learning, and RAG solutions for real-world problems.',
  'Currently pursuing B.Tech Computer Science at CHARUSAT (2024–2028) with 350+ LeetCode problems solved.',
  'Completed ML Internship at Mindenous Edutech, Bengaluru and selected for HackOut 2026 Offline Round.',
  'Exploring Large Language Models (LLMs), FastAPI backends, and AI-assisted data platforms.'
];

let noteIdx = 0;
let noteTimer = null;
const noteOutput = document.getElementById('noteOutput');
const noteCounter = document.getElementById('noteCounter');
const noteNextBtn = document.getElementById('noteNextBtn');

function typeNote(text) {
  if (!noteOutput) return;
  if (noteTimer) clearTimeout(noteTimer);
  let i = 0;
  noteOutput.textContent = '';
  function step() {
    if (i < text.length) {
      noteOutput.textContent += text.charAt(i++);
      noteTimer = setTimeout(step, 22);
    }
  }
  step();
}

if (noteNextBtn) {
  noteNextBtn.addEventListener('click', () => {
    noteIdx = (noteIdx + 1) % NOTES.length;
    if (noteCounter) noteCounter.textContent = `NOTE 0${noteIdx + 1} / 0${NOTES.length}`;
    typeNote(NOTES[noteIdx]);
  });
}

/* ── Theme Toggle (Editorial Dark Default / Warm Light) ── */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeIcon) themeIcon.className = 'fa-solid fa-moon';
  }
}

applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('portfolio-theme', next);
  });
}

/* ── Scroll Progress, Sticky Navbar, Active Nav & Back-to-Top ── */
const progressBar = document.getElementById('scrollProgressBar');
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function onScroll() {
  const sy = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar && total > 0) {
    progressBar.style.width = `${(sy / total) * 100}%`;
  }
  if (navbar) navbar.classList.toggle('scrolled', sy > 20);
  if (backToTop) backToTop.classList.toggle('show', sy > 420);

  let current = 'home';
  sections.forEach(sec => {
    if (sy >= sec.offsetTop - 160) current = sec.id;
  });
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === current));
}

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ── Mobile Drawer ── */
const mobileBtn = document.getElementById('mobileBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

if (mobileBtn && mobileDrawer) {
  mobileBtn.addEventListener('click', () => {
    mobileDrawer.classList.toggle('open');
  });
  mobileDrawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
  });
}

/* ── Scroll Reveal ── */
const revealIO = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealIO.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('[data-reveal]').forEach(el => revealIO.observe(el));

/* ── Contact Form (FormSubmit -> officialsrujal@gmail.com with mailto fallback) ── */
const contactForm = document.getElementById('contactForm');
const formOk = document.getElementById('formOk');
const submitBtn = document.getElementById('submitBtn');

function showFormStatus(msg) {
  if (!formOk) return;
  formOk.textContent = msg;
  formOk.classList.add('show');
  setTimeout(() => formOk.classList.remove('show'), 8000);
}

if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = document.getElementById('fName')?.value.trim() || '';
    const email = document.getElementById('fEmail')?.value.trim() || '';
    const subject = document.getElementById('fSubject')?.value.trim() || 'Portfolio Contact';
    const message = document.getElementById('fMsg')?.value.trim() || '';

    if (!name || !email || !message) {
      showFormStatus('Please fill in your name, email, and message.');
      return;
    }

    const btnText = submitBtn?.querySelector('span');
    if (submitBtn && btnText) {
      submitBtn.disabled = true;
      btnText.textContent = 'Sending...';
    }

    try {
      const res = await fetch('https://formsubmit.co/ajax/officialsrujal@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _subject: `Portfolio Message from ${name}: ${subject}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && (data.success === 'true' || data.success === true)) {
        showFormStatus('Message sent! Delivered to officialsrujal@gmail.com.');
        contactForm.reset();
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      const mailtoBody = `Name: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoUrl = `mailto:officialsrujal@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
      window.location.href = mailtoUrl;
      showFormStatus('Opening your email app to send directly to officialsrujal@gmail.com.');
    } finally {
      if (submitBtn && btnText) {
        submitBtn.disabled = false;
        btnText.textContent = 'Send Message';
      }
    }
  });
}

/* ── Profile Photo Medium Preview Modal ── */
const navAvatarBtn = document.getElementById('navAvatarBtn');
const photoModal = document.getElementById('photoModal');
const photoModalClose = document.getElementById('photoModalClose');

function openPhotoModal() {
  if (!photoModal) return;
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
}

function closePhotoModal() {
  if (!photoModal) return;
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
}

if (navAvatarBtn) navAvatarBtn.addEventListener('click', openPhotoModal);
if (photoModalClose) photoModalClose.addEventListener('click', closePhotoModal);
if (photoModal) {
  photoModal.addEventListener('click', e => {
    if (e.target === photoModal) closePhotoModal();
  });
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closePhotoModal();
});

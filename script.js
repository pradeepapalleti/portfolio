
// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 70);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach((el) => observer.observe(el));

// Cursor glow effect
const cursorMotionQuery = window.matchMedia('(pointer: fine)');
const cursorFollower = document.querySelector('.cursor-follower');
const cursorState = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false,
  rafId: null
};

const followerState = {
  x: window.innerWidth / 2,
  y: window.innerHeight / 2,
  active: false,
  rafId: null
};

function updateCursorEffect() {
  document.documentElement.style.setProperty('--cursor-x', `${cursorState.x}px`);
  document.documentElement.style.setProperty('--cursor-y', `${cursorState.y}px`);
  document.documentElement.style.setProperty('--cursor-active', cursorState.active ? '1' : '0');
  cursorState.rafId = null;
}

function updateFollowerPosition() {
  if (!cursorFollower) {
    return;
  }

  followerState.x += (cursorState.x - followerState.x) * 0.12;
  followerState.y += (cursorState.y - followerState.y) * 0.12;

  cursorFollower.style.left = `${followerState.x}px`;
  cursorFollower.style.top = `${followerState.y}px`;
  cursorFollower.style.opacity = cursorState.active ? '1' : '0';

  if (cursorState.active) {
    followerState.rafId = requestAnimationFrame(updateFollowerPosition);
  } else {
    followerState.rafId = null;
    cursorFollower.classList.remove('is-visible');
  }
}

if (cursorMotionQuery.matches) {
  document.addEventListener('pointermove', (event) => {
    cursorState.x = event.clientX;
    cursorState.y = event.clientY;
    cursorState.active = true;

    if (cursorFollower) {
      cursorFollower.classList.add('is-visible');
    }

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }

    if (!followerState.rafId) {
      followerState.rafId = requestAnimationFrame(updateFollowerPosition);
    }
  }, { passive: true });

  document.addEventListener('pointerdown', () => {
    if (cursorFollower) {
      cursorFollower.classList.add('is-active');
    }
  });

  document.addEventListener('pointerup', () => {
    if (cursorFollower) {
      cursorFollower.classList.remove('is-active');
    }
  });

  document.addEventListener('pointerleave', () => {
    cursorState.active = false;

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }
  });

  window.addEventListener('blur', () => {
    cursorState.active = false;

    if (!cursorState.rafId) {
      cursorState.rafId = requestAnimationFrame(updateCursorEffect);
    }
  });
}

// Active nav
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.querySelector('nav');
const navToggle = document.querySelector('.nav-toggle');
const navToggleIcon = navToggle ? navToggle.querySelector('i') : null;

function setNavOpen(isOpen) {
  if (!nav || !navToggle || !navToggleIcon) {
    return;
  }

  nav.classList.toggle('nav-open', isOpen);
  navToggle.setAttribute('aria-expanded', String(isOpen));
  navToggleIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}

if (navToggle) {
  navToggle.addEventListener('click', () => {
    setNavOpen(!nav.classList.contains('nav-open'));
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      setNavOpen(false);
    }
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    setNavOpen(false);
  }
});

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 100) {
      current = sec.id;
    }
  });

  navLinks.forEach((a) => {
    a.style.color = a.getAttribute('href') === '#' + current ? '#fff' : '';
  });
});

// Resume download hook
const resumeDownloadLink = document.getElementById('download-resume');
if (resumeDownloadLink) {
  resumeDownloadLink.addEventListener('click', () => {
    // The download attribute on the anchor performs the download.
  });
}

const projectData = {
  collegenavigator: {
    title: 'CollegeNavigator',
    problem: 'Students struggle to find, compare, and evaluate colleges in one place. CollegeNavigator solves this by providing a unified platform to search, filter, save, and compare colleges based on courses, placements, and reviews.',
    tech: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Tailwind CSS'],
    github: 'https://github.com/pradeepapalleti/CollegeNavigator',
    live: 'https://college-navigator-psi.vercel.app/',
    snapshot: 'project-snapshots/collegenavigator.png'
  },
  moodify: {
    title: 'MOODIFY',
    problem: 'Music discovery is often generic and fails to reflect a listener\'s current emotional state. Moodify addresses this by analyzing the user\'s mood from text input using NLP-based sentiment analysis and dynamically generating personalized Spotify playlists that match their emotions in real time.',
    tech: ['Python', 'NLP', 'Spotipy', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/pradeepapalleti/Moodify',
    live: 'https://moodify-gso9.onrender.com/',
    snapshot: 'project-snapshots/moodify.png'
  },
  codesync: {
    title: 'CodeSync',
    problem: 'Remote teams and pair programmers lack a lightweight, real-time environment to collaboratively write and share code without setup overhead. CodeSync solves this by providing a browser-based platform where multiple users can simultaneously edit code with instant, low-latency synchronization via Socket.IO.',
    tech: ['JavaScript', 'Node.js', 'Socket.IO', 'HTML', 'CSS'],
    github: 'https://github.com/pradeepapalleti/Codesync',
    live: 'https://codesync-virid-tau.vercel.app/',
    snapshot: 'project-snapshots/codesync.png'
  },
  'mentor-management': {
    title: 'Mentor Management',
    problem: 'Academic institutions often lack a structured digital system to track mentee progress, activities, and feedback — relying on manual records that are error-prone and hard to manage. The Mentor Management System bridges this gap with a role-based web platform where mentors can monitor academic performance and provide feedback, while mentees can log activities, upload certifications, and track their progress.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    github: 'https://github.com/pradeepapalleti/Mentor-Management',
    live: 'https://mentorbridge.infinityfreeapp.com/',
    snapshot: 'project-snapshots/mentor-management.png'
  },
  'faq-bot': {
    title: 'FAQ Bot (n8n + RAG)',
    problem: 'Organizations often struggle to keep FAQ responses consistent and up to date across support channels. This chatbot indexes company knowledge into a vector database and retrieves the most relevant FAQ chunks before answering, ensuring grounded and context-aware responses.',
    tech: ['n8n', 'RAG', 'Supabase', 'Gemini', 'PostgreSQL'],
    github: 'https://github.com/pradeepapalleti/FAQ_chatbot_n8n',
    live: '',
    snapshot: 'project-snapshots/faq_bot.png'
  },
  'cse-portal': {
    title: 'CSE Portal PESITM',
    problem: 'Academic institutions rely on fragmented tools to manage student, faculty, and admin workflows, leading to inefficiency and poor communication. The CSE Portal centralizes these operations with role-based access control, enabling each user type to interact with only their relevant data and features.',
    tech: ['React', 'Node.js', 'Express.js', 'PostgreSQL'],
    github: 'https://github.com/shubhamrajput27/CSE-Portal-PESITM',
    live: '',
    snapshot: 'project-snapshots/cse-portal-pesitm.png'
  },
  'titanic-survival-predictor': {
    title: 'Titanic Survival Predictor',
    problem: 'Built a machine learning application using Logistic Regression to predict passenger survival on the Titanic dataset. The project includes data preprocessing, feature scaling, model training, and evaluation using a confusion matrix and ROC analysis, plus an exported model for browser-based inference with an interactive frontend for real-time predictions.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib'],
    github: 'https://github.com/pradeepapalleti/titanic',
    live: '',
    snapshot: ''
  },
  'fraudnet-synth': {
    title: 'FraudNet-Synth',
    problem: 'Final-year major project built by a team: a federated learning system that lets multiple banks jointly train a fraud classifier without sharing raw data, using Flower/FedAvg on the ULB Credit Card dataset. It adds CTGAN- and LLM-based synthetic fraud data, filtered through a shared validation gate. Federated training matched centralized performance at about 0.80 fraud F1 and improved the smallest bank’s F1 by 0.34. Synthetic augmentation showed no reliable gain, which was reported as a finding. The system includes a React dashboard, Node/Express gateway, and FastAPI orchestrator.',
    tech: ['Python', 'PyTorch', 'Flower', 'CTGAN', 'FastAPI', 'Node.js', 'MongoDB', 'React'],
    github: 'https://github.com/pradeepapalleti/fraudnet-synth',
    live: '',
    snapshot: 'fraudnet.png'
  },
  'aqua-track': {
    title: 'AquaTrack: Water Billing Application',
    problem: 'A full-stack water usage and billing application for apartment communities. Admins manage communities, households, tariffs, CSV meter imports, and billing cycles with shared-area and bulk-purchase allocation. Residents can review usage, receive alerts, and access PDF invoices. The application also includes anomaly alerts, resident-admin support tickets, role-based access with JWT and Google sign-in, and email delivery. Built with a React dashboard and a Spring Boot REST API backed by MySQL, and containerized with Docker Compose.',
    tech: ['React', 'Vite', 'Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'MySQL', 'Flyway', 'Docker'],
    github: 'https://github.com/pradeepapalleti/Water_Billing_Application',
    live: 'https://water-billing-application.vercel.app',
    snapshot: ''
  }
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('project-modal-title');
const modalProblem = document.getElementById('project-modal-problem');
const modalTech = document.getElementById('project-modal-tech');
const modalLinks = document.getElementById('project-modal-links');
const modalSnapshotWrap = document.getElementById('project-modal-snapshot');
const modalSnapshotImg = document.getElementById('project-modal-snapshot-img');

function openProjectModal(projectKey) {
  const project = projectData[projectKey];
  if (!project || !modal) {
    return;
  }

  modalTitle.textContent = project.title;
  modalProblem.textContent = project.problem;
  modalTech.innerHTML = project.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join('');
  if (modalSnapshotWrap && modalSnapshotImg) {
    modalSnapshotImg.onload = () => {
      modalSnapshotWrap.hidden = false;
    };
    modalSnapshotImg.onerror = () => {
      modalSnapshotWrap.hidden = true;
      modalSnapshotImg.removeAttribute('src');
    };
    modalSnapshotWrap.hidden = !project.snapshot;
    if (project.snapshot) {
      modalSnapshotImg.src = project.snapshot;
      modalSnapshotImg.alt = `${project.title} project snapshot`;
    }
  }
  modalLinks.innerHTML = `
    <a class="project-modal-link github" href="${project.github}" target="_blank" rel="noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>
    ${project.live ? `<a class="project-modal-link live" href="${project.live}" target="_blank" rel="noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live</a>` : ''}
  `;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProjectModal() {
  if (!modal) {
    return;
  }
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.project-card[data-project]').forEach((card) => {
  card.addEventListener('click', (event) => {
    const clickedLink = event.target.closest('a');
    if (clickedLink) {
      return;
    }
    openProjectModal(card.dataset.project);
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProjectModal(card.dataset.project);
    }
  });
});

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target.matches('[data-close-modal]')) {
      closeProjectModal();
    }
  });
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeProjectModal();
  }
});

// Floating icons parallax and cursor interaction
const photoWrap = document.querySelector('.hero-photo-wrap');
const floatingIcons = document.querySelectorAll('.floating-icon');
if (photoWrap && floatingIcons.length) {
  photoWrap.addEventListener('mousemove', (e) => {
    const rect = photoWrap.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    floatingIcons.forEach((el, i) => {
      const factor = 0.02 + i * 0.015;
      el.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  });
  photoWrap.addEventListener('mouseleave', () => {
    floatingIcons.forEach(el => el.style.transform = '');
  });
}

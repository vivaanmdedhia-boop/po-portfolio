const navLinks = document.querySelectorAll('.nav-links a');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const themeToggle = document.querySelector('#theme-toggle');
const body = document.body;

const revealElements = document.querySelectorAll('.reveal');

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.85;
  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < triggerBottom) {
      element.classList.add('animate');
    }
  });
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

window.addEventListener('scroll', () => {
  const fromTop = window.scrollY + 100;
  navLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (!section) return;
    if (section.offsetTop <= fromTop && section.offsetTop + section.offsetHeight > fromTop) {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    }
  });
  handleReveal();
});

window.addEventListener('load', () => {
  handleReveal();
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    body.classList.add('light');
  }
});

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = body.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showMessage('Please complete all fields before sending.', false);
      return;
    }

    showMessage('Thanks for reaching out! I’ll review your message and respond shortly.', true);
    form.reset();
  });
}

function showMessage(message, success) {
  formStatus.textContent = message;
  formStatus.style.color = success ? 'var(--success)' : 'var(--warn)';
  formStatus.style.opacity = '1';
  setTimeout(() => {
    formStatus.style.opacity = '0';
  }, 4500);
}

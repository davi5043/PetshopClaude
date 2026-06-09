/* ============================================================
   PawLuxe — script.js
   Navbar · Cursor · Counter · Scroll Reveal · Form · Masks
   ============================================================ */

'use strict';

/* ─── NAVBAR SCROLL EFFECT ─── */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ─── MOBILE MENU ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Fecha menu ao clicar em um link
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ─── CURSOR GLOW ─── */
const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = e.clientX + 'px';
  cursorGlow.style.top  = e.clientY + 'px';
});

document.addEventListener('mouseleave', () => {
  cursorGlow.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursorGlow.style.opacity = '1';
});

/* ─── BACK TO TOP ─── */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ─── SCROLL REVEAL ─── */
function initScrollReveal() {
  const elements = document.querySelectorAll(
    '.service-card, .feature-item, .testi-card, .gal-item, .tech-card, .trust-item'
  );

  elements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          // Delay escalonado para animação em sequência
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el, target, suffix) {
  const duration = 1800;
  const start    = performance.now();

  function update(time) {
    const elapsed  = time - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing out cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(ease * target);

    el.textContent = value.toLocaleString('pt-BR');

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target.toLocaleString('pt-BR');
    }
  }

  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target, 10);
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(counter => observer.observe(counter));
}

/* ─── PHONE MASK ─── */
/**
 * Formata o campo de telefone enquanto o usuário digita.
 * Formato: (11) 99999-9999
 */
function applyPhoneMask(input) {
  input.addEventListener('input', (e) => {
    let value = input.value.replace(/\D/g, '');

    if (value.length > 11) value = value.slice(0, 11);

    let formatted = '';

    if (value.length === 0) {
      formatted = '';
    } else if (value.length <= 2) {
      formatted = `(${value}`;
    } else if (value.length <= 7) {
      formatted = `(${value.slice(0,2)}) ${value.slice(2)}`;
    } else if (value.length <= 10) {
      formatted = `(${value.slice(0,2)}) ${value.slice(2,6)}-${value.slice(6)}`;
    } else {
      formatted = `(${value.slice(0,2)}) ${value.slice(2,7)}-${value.slice(7)}`;
    }

    input.value = formatted;
  });
}

/* ─── DATE RESTRICTION ─── */
/**
 * Segurança de UX: impede seleção de datas passadas no campo de data.
 * Seta o atributo `min` para a data de hoje.
 */
function restrictPastDates(input) {
  const today = new Date();
  const yyyy  = today.getFullYear();
  const mm    = String(today.getMonth() + 1).padStart(2, '0');
  const dd    = String(today.getDate()).padStart(2, '0');
  const todayStr = `${yyyy}-${mm}-${dd}`;

  input.setAttribute('min', todayStr);

  // Validação extra ao mudar o valor (para bypass via teclado)
  input.addEventListener('change', () => {
    if (input.value && input.value < todayStr) {
      input.value = todayStr;
      showFieldError(input, 'Por favor, selecione uma data a partir de hoje.');
    } else {
      clearFieldError(input);
    }
  });
}

/* ─── FORM VALIDATION ─── */
function showFieldError(input, message) {
  input.classList.add('error');

  let errorEl = input.parentElement.querySelector('.field-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'field-error';
    input.parentElement.appendChild(errorEl);
  }
  errorEl.textContent = message;
  errorEl.classList.add('visible');
}

function clearFieldError(input) {
  input.classList.remove('error');
  const errorEl = input.parentElement.querySelector('.field-error');
  if (errorEl) errorEl.classList.remove('visible');
}

function validateForm() {
  const fields = {
    tutorName: { label: 'nome do tutor',   min: 3 },
    petName:   { label: 'nome do pet',     min: 2 },
    phone:     { label: 'telefone',        min: 14 },
    petType:   { label: 'espécie do pet',  select: true },
    service:   { label: 'serviço',         select: true },
    bookDate:  { label: 'data',            date: true },
  };

  let valid = true;

  Object.entries(fields).forEach(([id, rules]) => {
    const el = document.getElementById(id);
    if (!el) return;

    const value = el.value.trim();

    if (!value) {
      showFieldError(el, `Informe o ${rules.label}.`);
      valid = false;
    } else if (rules.min && value.replace(/\D/g,'').length < rules.min.toString().replace(/\D/g,'').length) {
      // Validação simples de tamanho mínimo de texto
      if (value.length < rules.min) {
        showFieldError(el, `${rules.label.charAt(0).toUpperCase() + rules.label.slice(1)} muito curto.`);
        valid = false;
      } else {
        clearFieldError(el);
      }
    } else {
      clearFieldError(el);
    }
  });

  // Validação específica de telefone: deve ter no mínimo 14 chars com máscara
  const phoneEl = document.getElementById('phone');
  if (phoneEl && phoneEl.value.replace(/\D/g,'').length < 10) {
    showFieldError(phoneEl, 'Informe um telefone válido com DDD.');
    valid = false;
  }

  // Validação de data não-passada (dupla segurança JS)
  const dateEl = document.getElementById('bookDate');
  if (dateEl && dateEl.value) {
    const today = new Date();
    today.setHours(0,0,0,0);
    const selected = new Date(dateEl.value + 'T00:00:00');
    if (selected < today) {
      showFieldError(dateEl, 'Selecione uma data a partir de hoje.');
      valid = false;
    }
  }

  return valid;
}

/* ─── SUBMIT FORM ─── */
function submitForm() {
  if (!validateForm()) return;

  const btn = document.getElementById('submitBtn');
  btn.disabled = true;
  btn.querySelector('span').textContent = 'Enviando...';

  // Simula chamada assíncrona
  setTimeout(() => {
    document.getElementById('formCard').style.display    = 'none';
    document.getElementById('formSuccess').style.display = 'block';

    // Scroll suave até o card de sucesso
    document.getElementById('formSuccess').scrollIntoView({
      behavior: 'smooth', block: 'center'
    });
  }, 1200);
}

/* ─── RESET FORM ─── */
function resetForm() {
  const fields = ['tutorName','petName','phone','petType','service','bookDate','notes'];
  fields.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.value = '';
      clearFieldError(el);
    }
  });

  const btn = document.getElementById('submitBtn');
  if (btn) {
    btn.disabled = false;
    btn.querySelector('span').textContent = 'Confirmar Agendamento';
  }

  document.getElementById('formSuccess').style.display = 'none';
  document.getElementById('formCard').style.display    = 'block';
}

/* ─── ACTIVE NAV LINK (scroll spy) ─── */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${id}`
              ? 'var(--neon-cyan)'
              : '';
          });
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(sec => observer.observe(sec));
}

/* ─── SMOOTH ANCHOR CLICKS ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href').slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // altura do navbar
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCounters();
  initScrollSpy();
  initSmoothScroll();

  // Máscara de telefone
  const phoneInput = document.getElementById('phone');
  if (phoneInput) applyPhoneMask(phoneInput);

  // Restrição de data passada
  const dateInput = document.getElementById('bookDate');
  if (dateInput) restrictPastDates(dateInput);

  // Remove erros ao digitar
  document.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input',  () => clearFieldError(el));
    el.addEventListener('change', () => clearFieldError(el));
  });
});
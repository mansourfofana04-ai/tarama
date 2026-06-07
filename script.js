// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (mobileMenu.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ===== HERO SLIDER =====
const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('sliderDots');
let currentSlide = 0;
let slideTimer;

slides.forEach((_, i) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.dot')[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.dot')[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

document.getElementById('nextBtn').addEventListener('click', () => { nextSlide(); resetTimer(); });
document.getElementById('prevBtn').addEventListener('click', () => { prevSlide(); resetTimer(); });

function resetTimer() {
  clearInterval(slideTimer);
  slideTimer = setInterval(nextSlide, 5000);
}

slideTimer = setInterval(nextSlide, 5000);

// ===== MENU TABS =====
const tabBtns = document.querySelectorAll('.tab-btn');
const menuContents = document.querySelectorAll('.menu-content');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    menuContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }
  });
});

// ===== RESERVATION FORM → WHATSAPP =====
const reservationForm = document.getElementById('reservationForm');
const formSuccess = document.getElementById('formSuccess');
const WHATSAPP_NUMBER = '2252722488805';

reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const inputs = reservationForm.querySelectorAll('input, select');
  const nom     = inputs[0].value.trim();
  const contact = inputs[1].value.trim();
  const nbrPers = inputs[2].value.trim();
  const date    = inputs[3].value.trim();
  const heure   = inputs[4].value.trim() || 'Non précisée';
  const formule = inputs[5].value.trim() || 'Non précisée';

  const message =
    `Bonjour Restaurant Tarama ! Je souhaite faire une réservation :\n\n` +
    `👤 Nom : ${nom}\n` +
    `📞 Contact : ${contact}\n` +
    `👥 Nombre de personnes : ${nbrPers}\n` +
    `📅 Date souhaitée : ${date}\n` +
    `⏰ Heure souhaitée : ${heure}\n` +
    `🍽️ Formule : ${formule}\n\n` +
    `Merci de confirmer ma réservation.`;

  const btn = reservationForm.querySelector('.btn-submit');
  btn.textContent = 'Ouverture WhatsApp...';
  btn.disabled = true;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
  formSuccess.classList.add('show');
  reservationForm.reset();
  btn.textContent = 'Réserver via WhatsApp';
  btn.disabled = false;
  setTimeout(() => formSuccess.classList.remove('show'), 6000);
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.exp-card, .formule-card, .actu-card, .vibes-item, .about-text, .about-img, .menu-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});
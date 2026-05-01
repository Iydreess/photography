// Jeffs Photography interactions: navigation, animation, gallery, and carousel.
const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('#menu-toggle');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.querySelector('#back-to-top');

window.addEventListener('load', () => {
  document.querySelector('#preloader')?.classList.add('opacity-0', 'pointer-events-none');
  setTimeout(() => document.querySelector('#preloader')?.remove(), 450);
});

menuToggle?.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const updateHeader = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('show', window.scrollY > 700);
};

window.addEventListener('scroll', updateHeader);
updateHeader();

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Hero image slideshow.
const slides = document.querySelectorAll('.hero-slide');
let slideIndex = 0;
setInterval(() => {
  slides[slideIndex].classList.remove('active');
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add('active');
}, 5200);

// Typing effect.
const typedText = document.querySelector('#typed-text');
const phrase = 'Capturing stories through timeless photography.';
let typeIndex = 0;
const typePhrase = () => {
  if (!typedText) return;
  typedText.textContent = phrase.slice(0, typeIndex);
  typeIndex = typeIndex < phrase.length ? typeIndex + 1 : 0;
  setTimeout(typePhrase, typeIndex === 0 ? 1100 : 58);
};
typePhrase();

// Reveal animations and active section highlighting.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

// Animated counters run once when visible.
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.target);
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.45 });

document.querySelectorAll('.counter').forEach((counter) => counterObserver.observe(counter));

// Portfolio filters and lightbox.
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');
const lightbox = document.querySelector('#lightbox');
const lightboxImg = document.querySelector('#lightbox-img');
const lightboxCaption = document.querySelector('#lightbox-caption');
const lightboxClose = document.querySelector('#lightbox-close');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    portfolioItems.forEach((item) => {
      const matches = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hidden', !matches);
    });
  });
});

portfolioItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.src;
    lightboxImg.alt = item.querySelector('img').alt;
    lightboxCaption.textContent = item.dataset.title;
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  });
});

const closeLightbox = () => {
  lightbox.classList.add('hidden');
  lightbox.classList.remove('flex');
  lightboxImg.src = '';
  document.body.style.overflow = '';
};

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox();
});

// Testimonials carousel.
const testimonialTrack = document.querySelector('#testimonial-track');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dotsContainer = document.querySelector('#testimonial-dots');
let testimonialIndex = 0;

testimonialCards.forEach((_, index) => {
  const dot = document.createElement('button');
  dot.className = `testimonial-dot${index === 0 ? ' active' : ''}`;
  dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
  dot.addEventListener('click', () => showTestimonial(index));
  dotsContainer.appendChild(dot);
});

function showTestimonial(index) {
  testimonialIndex = index;
  testimonialTrack.style.transform = `translateX(-${testimonialIndex * 100}%)`;
  document.querySelectorAll('.testimonial-dot').forEach((dot, dotIndex) => {
    dot.classList.toggle('active', dotIndex === testimonialIndex);
  });
}

setInterval(() => {
  showTestimonial((testimonialIndex + 1) % testimonialCards.length);
}, 5200);

document.querySelector('form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  alert('Thanks for reaching out. Jeffs Photography will contact you soon.');
});

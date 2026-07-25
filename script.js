/* =============================================================
   RAJARAJESHWARA RAKHI STORE — SCRIPT
   Handles: mobile navigation, scroll-reveal animations,
   active nav-link highlighting, back-to-top button,
   and the auto-updating footer year.
============================================================= */

// -------------------------------------------------------------
// Mobile Navigation Toggle
// -------------------------------------------------------------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close the mobile menu whenever a link is tapped
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// -------------------------------------------------------------
// Scroll-Reveal Animations
// Elements marked with [data-aos] fade + rise into view once
// they enter the viewport. Uses IntersectionObserver so it's
// lightweight and doesn't run on every scroll event.
// -------------------------------------------------------------
const revealTargets = document.querySelectorAll('[data-aos]');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// -------------------------------------------------------------
// Active Nav Link Highlighting on Scroll
// Highlights the nav link matching whichever section is
// currently in view.
// -------------------------------------------------------------
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!matchingLink) return;

      if (entry.isIntersecting) {
        navLinkEls.forEach((link) => link.classList.remove('active-link'));
        matchingLink.classList.add('active-link');
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' } // triggers when section is roughly centered
);

sections.forEach((section) => sectionObserver.observe(section));

// -------------------------------------------------------------
// Back-to-Top Button
// -------------------------------------------------------------
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// -------------------------------------------------------------
// Auto-Update Footer Year
// -------------------------------------------------------------
document.getElementById('year').textContent = new Date().getFullYear();

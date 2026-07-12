// main.js — Shared navigation behaviour
// Used on every page. Handles:
//   1. Hamburger menu toggle (mobile)
//   2. Auto-marking the active nav link based on current page

document.addEventListener('DOMContentLoaded', function () {

  // ---- 1. HAMBURGER MENU ----
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      // Toggle the .open class on both elements
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');

      // Update ARIA attribute for accessibility
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close the menu when any nav link is clicked (useful on mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }

  // ---- 2. ACTIVE NAV LINK ----
  // Match the current page filename to the href of each nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

});

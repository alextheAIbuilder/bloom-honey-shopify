/* Bloom & Honey — Theme JS */

(function() {
  'use strict';

  /* --- Sticky Header Shadow --- */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* --- Mobile Menu --- */
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
      document.body.classList.toggle('nav-open', isOpen);
    });
  }

  /* --- Product Gallery Thumbnails --- */
  document.querySelectorAll('.product-gallery__thumb').forEach(thumb => {
    thumb.addEventListener('click', function() {
      const mainImg = this.closest('.product-gallery').querySelector('.product-gallery__main img');
      if (mainImg) {
        mainImg.src = this.querySelector('img').src.replace('_100x', '_800x');
        mainImg.srcset = '';
      }
      this.parentNode.querySelectorAll('.product-gallery__thumb').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* --- Quantity Selectors --- */
  document.querySelectorAll('.product-form__quantity').forEach(qty => {
    const input = qty.querySelector('input');
    const minus = qty.querySelector('[data-action="minus"]');
    const plus = qty.querySelector('[data-action="plus"]');
    if (minus) minus.addEventListener('click', () => {
      input.value = Math.max(1, parseInt(input.value) - 1);
    });
    if (plus) plus.addEventListener('click', () => {
      input.value = parseInt(input.value) + 1;
    });
  });

  /* --- Variant Selector --- */
  const variantSelect = document.querySelector('.product-form__select[name="id"]');
  if (variantSelect) {
    variantSelect.addEventListener('change', function() {
      const priceEl = document.querySelector('.product-info__price');
      const option = this.options[this.selectedIndex];
      if (priceEl && option.dataset.price) {
        priceEl.textContent = option.dataset.price;
      }
    });
  }

  /* --- Smooth scroll for anchor links --- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* --- Intersection Observer for animations --- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.collection-card, .product-card, .ingredient-card, .review-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(el);
    });
  }

  /* Visibility class */
  const style = document.createElement('style');
  style.textContent = '.is-visible { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);

})();

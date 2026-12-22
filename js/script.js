/* ==========================================================================
   Sazwan's Introduction — Mobile & Desktop Front-End Interactive Script
   ========================================================================== */

(function () {
  'use strict';

  let savedScrollY = 0;

  function lockBodyScroll() {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${savedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }

  function unlockBodyScroll() {
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  }

  window.toggleMenu = function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggleBtn = document.querySelector('.menu-toggle');
    if (!navLinks) return;

    const isOpen = navLinks.classList.toggle('show');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    }
  };

  function initNavAutoClose() {
    const navLinks = document.getElementById('navLinks');
    if (!navLinks) return;

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('show');
        const toggleBtn = document.querySelector('.menu-toggle');
        if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (event) => {
      const navbar = document.querySelector('.navbar');
      if (navbar && !navbar.contains(event.target)) {
        navLinks.classList.remove('show');
      }
    });
  }

  function syncActiveNavLink() {
    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#navLinks a').forEach((link) => {
      const hrefFile = link.getAttribute('href');
      if (hrefFile === currentFile) {
        link.classList.add('active');
      } else if (currentFile !== '') {
        link.classList.remove('active');
      }
    });
  }

  window.slideTrack = function slideTrack(trackId, direction) {
    const track = document.getElementById(trackId);
    if (!track) return;

    const firstSlide = track.querySelector('article');
    const gap = parseFloat(window.getComputedStyle(track).gap) || 18;
    const step = firstSlide
      ? firstSlide.getBoundingClientRect().width + gap
      : Math.max(250, track.clientWidth * 0.8);

    const maxScrollLeft = track.scrollWidth - track.clientWidth;

    if (direction > 0 && track.scrollLeft >= maxScrollLeft - 8) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }

    if (direction < 0 && track.scrollLeft <= 8) {
      track.scrollTo({ left: Math.max(0, maxScrollLeft), behavior: 'smooth' });
      return;
    }

    track.scrollBy({
      left: direction * step,
      behavior: 'smooth'
    });
  };

  function initWheelHorizontalScroll() {
    document.querySelectorAll('.landscape-track').forEach((track) => {
      track.addEventListener(
        'wheel',
        (event) => {
          if (Math.abs(event.deltaY) > Math.abs(event.deltaX) && track.scrollWidth > track.clientWidth) {
            track.scrollLeft += event.deltaY;
            event.preventDefault();
          }
        },
        { passive: false }
      );
    });
  }

  function initSingleVideoPlayback() {
    const videos = Array.from(document.querySelectorAll('video'));
    if (!videos.length) return;

    videos.forEach((activeVideo) => {
      activeVideo.setAttribute('playsinline', '');
      activeVideo.addEventListener('play', () => {
        videos.forEach((otherVideo) => {
          if (otherVideo !== activeVideo && !otherVideo.paused) {
            otherVideo.pause();
          }
        });
      });
    });
  }

  window.openPreviewModal = function openPreviewModal(imgSrc, titleText, descText) {
    const modal = document.getElementById('previewModal');
    const modalImg = document.getElementById('previewImg');
    const modalTitle = document.getElementById('previewTitle');
    const modalDesc = document.getElementById('previewDesc');

    if (!modal || !modalImg || !imgSrc) return;

    modalImg.src = imgSrc;
    modalImg.alt = titleText ? `${titleText} full-screen preview` : 'Full-screen preview';

    if (modalTitle) {
      modalTitle.textContent = titleText || '';
      modalTitle.style.display = titleText ? 'block' : 'none';
    }

    if (modalDesc) {
      modalDesc.textContent = descText || '';
      modalDesc.style.display = descText ? 'block' : 'none';
    }

    if (!modal.classList.contains('open')) {
      lockBodyScroll();
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  };

  window.closePreviewModal = function closePreviewModal() {
    const modal = document.getElementById('previewModal');
    const modalImg = document.getElementById('previewImg');
    if (!modal || !modal.classList.contains('open')) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    unlockBodyScroll();

    if (modalImg) {
      modalImg.src = '';
    }
  };

  function initKeyboardPreviewableSlides() {
    document.querySelectorAll('.previewable-slide').forEach((slide) => {
      slide.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          slide.click();
        }
      });
    });
  }

  function initModalEvents() {
    const previewModal = document.getElementById('previewModal');
    if (previewModal) {
      previewModal.setAttribute('aria-hidden', 'true');
      previewModal.addEventListener('click', (event) => {
        if (event.target === previewModal) {
          window.closePreviewModal();
        }
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        window.closePreviewModal();
        const navLinks = document.getElementById('navLinks');
        if (navLinks) navLinks.classList.remove('show');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    syncActiveNavLink();
    initNavAutoClose();
    initWheelHorizontalScroll();
    initSingleVideoPlayback();
    initKeyboardPreviewableSlides();
    initModalEvents();
  });
})();
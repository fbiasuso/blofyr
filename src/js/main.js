/**
 * Blofyr Landing Page — Main JavaScript
 * Initializes navbar behavior, mobile menu, and coordinates other modules
 */

(function() {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.navbar__hamburger');
  const navMenu = document.querySelector('.navbar__menu');
  const navLinks = document.querySelectorAll('.navbar__link');

  // ============================================
  // Navbar Scroll Behavior
  // ============================================
  
  function initNavbarScroll() {
    if (!navbar) return;

    const handleScroll = () => {
      if (window.scrollY > 50) {
        navbar.classList.add('navbar--scrolled');
      } else {
        navbar.classList.remove('navbar--scrolled');
      }
    };

    // Initial check
    handleScroll();
    
    // Listen to scroll
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ============================================
  // Mobile Menu
  // ============================================
  
  function initMobileMenu() {
    if (!hamburger || !navMenu) return;

    const toggleMenu = () => {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      
      // Toggle aria-expanded
      hamburger.setAttribute('aria-expanded', !isOpen);
      
      // Toggle menu visibility
      navMenu.classList.toggle('navbar__menu--open');
      
      // Toggle body scroll lock
      document.body.classList.toggle('body--menu-open');
      
      // Animate hamburger to X
      hamburger.classList.toggle('navbar__hamburger--active');
    };

    // Click handler
    hamburger.addEventListener('click', toggleMenu);

    // Close menu on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('navbar__menu--open');
        document.body.classList.remove('body--menu-open');
        hamburger.classList.remove('navbar__hamburger--active');
      });
    });
  }

  // ============================================
  // Keyboard Support
  // ============================================
  
  function initKeyboardSupport() {
    // Escape key closes mobile menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const isMenuOpen = navMenu?.classList.contains('navbar__menu--open');
        
        if (isMenuOpen) {
          hamburger.setAttribute('aria-expanded', 'false');
          navMenu.classList.remove('navbar__menu--open');
          document.body.classList.remove('body--menu-open');
          hamburger.classList.remove('navbar__hamburger--active');
          hamburger.focus(); // Return focus to hamburger
        }
      }
    });

    // Enter/Space on hamburger
    hamburger?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        hamburger.click();
      }
    });
  }

  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          e.preventDefault();
          
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // ============================================
  // Cleanup on Page Unload
  // ============================================
  
  function initCleanup() {
    window.addEventListener('pagehide', () => {
      // Kill ScrollTrigger instances if available
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      }
    });
  }

  // ============================================
  // Initialize All
  // ============================================
  
  function init() {
    initNavbarScroll();
    initMobileMenu();
    initKeyboardSupport();
    initSmoothScroll();
    initCleanup();
    
    // Dispatch custom event for other modules
    document.dispatchEvent(new CustomEvent('main:initialized'));
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
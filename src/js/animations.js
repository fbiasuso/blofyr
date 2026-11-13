/**
 * Blofyr Landing Page — GSAP Animations
 * Scroll-triggered animations with prefers-reduced-motion support
 */

(function() {
  'use strict';

  // ============================================
  // Configuration
  // ============================================
  
  const ANIMATION_CONFIG = {
    hero: {
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.12
    },
    services: {
      y: 40,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.15,
      start: 'top 80%'
    },
    process: {
      y: 30,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.1,
      start: 'top bottom'
    },
    technologies: {
      scale: 0.85,
      duration: 0.5,
      ease: 'back.out(1.7)',
      stagger: 0.08,
      start: 'top 85%'
    },
    typewriter: {
      delay: 500
    }
  };

  // ============================================
  // Check prefers-reduced-motion
  // ============================================
  
  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  // ============================================
  // Hero Entrance Animation
  // ============================================
  
  function initHeroAnimation() {
    const heroLabel = document.querySelector('.hero__label');
    const heroTitle = document.querySelector('.hero__title');
    const heroSubtitle = document.querySelector('.hero__subtitle');
    const heroCTAs = document.querySelector('.hero__ctas');
    const heroBadges = document.querySelector('.hero__badges');

    if (!heroLabel || !heroTitle) return;

    const tl = gsap.timeline({ 
      defaults: { 
        duration: ANIMATION_CONFIG.hero.duration, 
        ease: ANIMATION_CONFIG.hero.ease 
      }
    });

    // Animate label and title lines
    tl.from([heroLabel, heroTitle], {
      y: 30,
      opacity: 0,
      stagger: ANIMATION_CONFIG.hero.stagger,
      duration: 0.8
    });

    // Animate subtitle
    if (heroSubtitle) {
      tl.from(heroSubtitle, {
        y: 20,
        opacity: 0
      }, '-=0.4');
    }

    // Animate CTAs
    if (heroCTAs) {
      tl.from(heroCTAs, {
        y: 20,
        opacity: 0
      }, '-=0.3');
    }

    // Animate badges
    if (heroBadges) {
      tl.from(heroBadges, {
        y: 20,
        opacity: 0
      }, '-=0.2');
    }

    return tl;
  }

  // ============================================
  // Service Cards Animation
  // ============================================
  
  function initServicesAnimation() {
    const cards = document.querySelectorAll('.services__card');
    
    if (cards.length === 0) return;

    cards.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: ANIMATION_CONFIG.services.start,
          toggleActions: 'play none none none'
        },
        y: ANIMATION_CONFIG.services.y,
        opacity: 0,
        duration: ANIMATION_CONFIG.services.duration,
        ease: ANIMATION_CONFIG.services.ease,
        delay: index * ANIMATION_CONFIG.services.stagger
      });
    });
  }

  // ============================================
  // Process Steps Animation
  // ============================================
  
  function initProcessAnimation() {
    const steps = document.querySelectorAll('.process__step');
    
    if (steps.length === 0) return;

    steps.forEach((step, index) => {
      gsap.from(step, {
        scrollTrigger: {
          trigger: step,
          start: ANIMATION_CONFIG.process.start,
          toggleActions: 'play none none none'
        },
        y: ANIMATION_CONFIG.process.y,
        opacity: 0,
        duration: ANIMATION_CONFIG.process.duration,
        ease: ANIMATION_CONFIG.process.ease,
        delay: index * ANIMATION_CONFIG.process.stagger
      });
    });
  }

  // ============================================
  // Technology Pills Animation
  // ============================================
  
  function initTechnologiesAnimation() {
    const pills = document.querySelectorAll('.technologies__pill');
    
    if (pills.length === 0) return;

    pills.forEach((pill, index) => {
      gsap.from(pill, {
        scrollTrigger: {
          trigger: pill,
          start: ANIMATION_CONFIG.technologies.start,
          toggleActions: 'play none none none'
        },
        scale: ANIMATION_CONFIG.technologies.scale,
        opacity: 0,
        duration: ANIMATION_CONFIG.technologies.duration,
        ease: ANIMATION_CONFIG.technologies.ease,
        delay: index * ANIMATION_CONFIG.technologies.stagger
      });
    });
  }

  // ============================================
  // Navbar Link Hover Effects
  // ============================================
  
  function initNavbarHoverEffects() {
    const navLinks = document.querySelectorAll('.navbar__link');
    
    if (navLinks.length === 0) return;

    navLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        gsap.to(link, {
          color: 'var(--color-text-primary)',
          duration: 0.2,
          ease: 'power2.out'
        });
      });
      
      link.addEventListener('mouseleave', () => {
        gsap.to(link, {
          color: 'var(--color-text-secondary)',
          duration: 0.2,
          ease: 'power2.out'
        });
      });
    });
  }

  // ============================================
  // CTA Banner Pulse Animation
  // ============================================
  
  function initCTAPulseAnimation() {
    const ctaBanner = document.querySelector('.cta-banner');
    
    if (!ctaBanner) return;

    // Subtle border pulse
    gsap.to(ctaBanner, {
      scrollTrigger: {
        trigger: ctaBanner,
        start: 'top bottom',
        toggleActions: 'play none none none'
      },
      boxShadow: '0 0 30px var(--color-accent-glow)',
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }

  // ============================================
  // Typewriter Initialization
  // ============================================
  
  function initTypewriter(heroTimeline) {
    const codeElement = document.getElementById('typewriter-code');
    const editorElement = document.querySelector('.hero__editor');
    
    if (!codeElement || !editorElement) return null;

    // Code snippet from src/CONTEXT.md Section 2
    const codeSnippet = `const solution = (idea) => {
  const plan    = analyze(idea);
  const design  = createDesign(plan);
  const code    = develop(design);
  const test    = ensureQuality(code);
  const deploy  = launch(test);

  return success(deploy);
};

// Tu idea, nuestro código,
// resultados reales.`;

    const typewriter = new Typewriter(codeElement, {
      typingSpeed: 40,
      cursorChar: '|',
      onStart: () => {
        // Fade in editor when typing starts
        gsap.from(editorElement, {
          opacity: 0,
          duration: 0.3
        });
      },
      onComplete: () => {
        // Typing complete - cursor keeps blinking via CSS
      }
    });

    // Start typewriter after hero animation completes
    const startTypewriter = () => {
      setTimeout(() => {
        typewriter.start(codeSnippet);
      }, ANIMATION_CONFIG.typewriter.delay);
    };

    // If hero animation exists, chain after it
    if (heroTimeline) {
      heroTimeline.call(startTypewriter);
    } else {
      startTypewriter();
    }

    return typewriter;
  }

  // ============================================
  // Main Initialize Function
  // ============================================
  
  function initAnimations() {
    // Check for reduced motion preference
    if (prefersReducedMotion()) {
      // Show all content immediately without animations
      document.querySelectorAll('.services__card, .process__step, .technologies__pill').forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      
      // Initialize typewriter without animation
      const codeElement = document.getElementById('typewriter-code');
      if (codeElement) {
        const codeSnippet = `const solution = (idea) => {
  const plan    = analyze(idea);
  const design  = createDesign(plan);
  const code    = develop(design);
  const test    = ensureQuality(code);
  const deploy  = launch(test);

  return success(deploy);
};

// Tu idea, nuestro código,
// resultados reales.`;
        // Tokenize and display immediately
        const tokens = [];
        codeSnippet.split('').forEach(char => {
          tokens.push({ text: char, type: null });
        });
        
        // Apply basic syntax highlighting
        codeElement.innerHTML = codeSnippet
          .replace(/\b(const|let|var|return)\b/g, '<span class="code-keyword">$1</span>')
          .replace(/\b(solution|analyze|createDesign|develop|ensureQuality|launch|success)\b/g, '<span class="code-fn">$1</span>')
          .replace(/\/\/.*$/gm, '<span class="code-comment">$&</span>')
          .replace(/\(idea\)/g, '<span class="code-string">(idea)</span>')
          .replace(/\(plan\)/g, '<span class="code-string">(plan)</span>')
          .replace(/\(design\)/g, '<span class="code-string">(design)</span>')
          .replace(/\(code\)/g, '<span class="code-string">(code)</span>')
          .replace(/\(test\)/g, '<span class="code-string">(test)</span>')
          .replace(/\(deploy\)/g, '<span class="code-string">(deploy)</span>');
      }
      
      return;
    }

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Initialize all animations
    const heroTimeline = initHeroAnimation();
    initServicesAnimation();
    initProcessAnimation();
    initTechnologiesAnimation();
    initCTAPulseAnimation();
    initTypewriter(heroTimeline);
  }

  // ============================================
  // Initialize When DOM Ready
  // ============================================
  
  function init() {
    // Wait for main.js to initialize first
    if (typeof gsap === 'undefined') {
      console.warn('GSAP not loaded. Animations will not initialize.');
      return;
    }

    if (typeof ScrollTrigger === 'undefined') {
      console.warn('ScrollTrigger not loaded. Animations will not initialize.');
      return;
    }

    initAnimations();
  }

  // Run after DOM and main.js
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    // Delay slightly to ensure main.js has run
    setTimeout(init, 0);
  }

  // Export for external use
  window.initAnimations = initAnimations;

})();
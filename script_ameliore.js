// ===== Mobile Menu Functionality =====
class MobileMenu {
  constructor() {
    this.menuBtn = document.querySelector('.mobile-menu-btn');
    this.sidebar = document.querySelector('.sidebar');
    this.overlay = document.querySelector('.sidebar-overlay');
    this.body = document.body;
    this.isOpen = false;
    
    this.init();
  }
  
  init() {
    if (this.menuBtn && this.sidebar && this.overlay) {
      this.menuBtn.addEventListener('click', () => this.toggle());
      this.overlay.addEventListener('click', () => this.close());
      
      // Close menu when clicking on navigation links
      const navLinks = this.sidebar.querySelectorAll('a');
      navLinks.forEach(link => {
        link.addEventListener('click', () => this.close());
      });
      
      // Handle escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && this.isOpen) {
          this.close();
        }
      });
      
      // Handle window resize
      window.addEventListener('resize', () => {
        if (window.innerWidth > 900 && this.isOpen) {
          this.close();
        }
      });
    }
  }
  
  toggle() {
    this.isOpen ? this.close() : this.open();
  }
  
  open() {
    this.sidebar.classList.add('active');
    this.overlay.classList.add('active');
    this.menuBtn.setAttribute('aria-expanded', 'true');
    this.menuBtn.setAttribute('aria-label', 'إغلاق القائمة');
    this.body.style.overflow = 'hidden';
    this.isOpen = true;
    
    // Focus first navigation link
    const firstLink = this.sidebar.querySelector('a');
    if (firstLink) {
      setTimeout(() => firstLink.focus(), 100);
    }
  }
  
  close() {
    this.sidebar.classList.remove('active');
    this.overlay.classList.remove('active');
    this.menuBtn.setAttribute('aria-expanded', 'false');
    this.menuBtn.setAttribute('aria-label', 'فتح القائمة');
    this.body.style.overflow = '';
    this.isOpen = false;
  }
}

// ===== Smooth Scrolling Enhancement =====
class SmoothScroll {
  constructor() {
    this.init();
  }
  
  init() {
    // Enhanced smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const headerHeight = document.querySelector('header').offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          
          // Update URL without jumping
          history.pushState(null, null, `#${targetId}`);
          
          // Focus the target element for accessibility
          targetElement.setAttribute('tabindex', '-1');
          targetElement.focus();
          targetElement.addEventListener('blur', () => {
            targetElement.removeAttribute('tabindex');
          }, { once: true });
        }
      });
    });
  }
}

// ===== Enhanced Lazy Loading =====
class LazyLoader {
  constructor() {
    this.init();
  }
  
  init() {
    // Enhanced lazy loading for images and iframes
    if ('IntersectionObserver' in window) {
      const lazyElements = document.querySelectorAll('img[loading="lazy"], iframe[loading="lazy"]');
      
      const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            
            if (element.tagName === 'IMG') {
              // Add loading class for shimmer effect
              const container = element.closest('.image-container');
              if (container) {
                container.classList.add('loading');
              }
              
              // Handle image load
              element.addEventListener('load', () => {
                element.classList.add('loaded');
                if (container) {
                  container.classList.remove('loading');
                }
              });
              
              // Handle image error
              element.addEventListener('error', () => {
                if (container) {
                  container.classList.remove('loading');
                  container.classList.add('error');
                }
              });
              
            } else if (element.tagName === 'IFRAME') {
              // Add loading indicator for videos
              const container = element.closest('.video-container');
              if (container) {
                container.classList.add('loading');
                element.addEventListener('load', () => {
                  container.classList.remove('loading');
                  container.classList.add('loaded');
                });
              }
            }
            
            lazyObserver.unobserve(element);
          }
        });
      }, {
        rootMargin: '50px'
      });
      
      lazyElements.forEach(element => {
        lazyObserver.observe(element);
      });
    }
  }
}

// ===== Image Enhancement =====
class ImageEnhancer {
  constructor() {
    this.init();
  }
  
  init() {
    this.addImageClickHandlers();
    this.addImageKeyboardSupport();
    this.preloadCriticalImages();
  }
  
  addImageClickHandlers() {
    // Add click handlers for image zoom/lightbox functionality
    const images = document.querySelectorAll('.image-container img');
    images.forEach(img => {
      img.addEventListener('click', (e) => {
        this.handleImageClick(e);
      });
    });
  }
  
  addImageKeyboardSupport() {
    // Add keyboard support for images
    const imageContainers = document.querySelectorAll('.image-container');
    imageContainers.forEach(container => {
      container.setAttribute('tabindex', '0');
      container.setAttribute('role', 'button');
      container.setAttribute('aria-label', 'اضغط لعرض الصورة بحجم أكبر');
      
      container.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const img = container.querySelector('img');
          if (img) {
            this.handleImageClick({ target: img });
          }
        }
      });
    });
  }
  
  handleImageClick(e) {
    const img = e.target;
    const src = img.src;
    const alt = img.alt;
    
    // Simple lightbox implementation
    this.createLightbox(src, alt);
  }
  
  createLightbox(src, alt) {
    // Create lightbox overlay
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox-overlay';
    lightbox.innerHTML = `
      <div class="lightbox-content">
        <img src="${src}" alt="${alt}" class="lightbox-image">
        <button class="lightbox-close" aria-label="إغلاق">×</button>
        <div class="lightbox-caption">${alt}</div>
      </div>
    `;
    
    // Add styles
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    
    const content = lightbox.querySelector('.lightbox-content');
    content.style.cssText = `
      position: relative;
      max-width: 90%;
      max-height: 90%;
      text-align: center;
    `;
    
    const image = lightbox.querySelector('.lightbox-image');
    image.style.cssText = `
      max-width: 100%;
      max-height: 80vh;
      object-fit: contain;
      border-radius: 8px;
    `;
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    closeBtn.style.cssText = `
      position: absolute;
      top: -40px;
      right: 0;
      background: none;
      border: none;
      color: white;
      font-size: 2rem;
      cursor: pointer;
      padding: 0.5rem;
    `;
    
    const caption = lightbox.querySelector('.lightbox-caption');
    caption.style.cssText = `
      color: white;
      margin-top: 1rem;
      font-style: italic;
    `;
    
    // Add to DOM
    document.body.appendChild(lightbox);
    
    // Animate in
    setTimeout(() => {
      lightbox.style.opacity = '1';
    }, 10);
    
    // Close handlers
    const closeLightbox = () => {
      lightbox.style.opacity = '0';
      setTimeout(() => {
        document.body.removeChild(lightbox);
      }, 300);
    };
    
    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
    
    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape') {
        closeLightbox();
        document.removeEventListener('keydown', escHandler);
      }
    });
  }
  
  preloadCriticalImages() {
    // Preload critical images for better performance
    const criticalImages = document.querySelectorAll('.image-container img:not([loading="lazy"])');
    criticalImages.forEach(img => {
      const preloadLink = document.createElement('link');
      preloadLink.rel = 'preload';
      preloadLink.as = 'image';
      preloadLink.href = img.src;
      document.head.appendChild(preloadLink);
    });
  }
}

// ===== Accessibility Enhancements =====
class AccessibilityEnhancer {
  constructor() {
    this.init();
  }
  
  init() {
    // Add skip links functionality
    this.enhanceSkipLinks();
    
    // Improve keyboard navigation
    this.enhanceKeyboardNavigation();
    
    // Add ARIA live regions for dynamic content
    this.addLiveRegions();
    
    // Enhance focus management
    this.enhanceFocusManagement();
  }
  
  enhanceSkipLinks() {
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
      skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(skipLink.getAttribute('href'));
        if (target) {
          target.setAttribute('tabindex', '-1');
          target.focus();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
  
  enhanceKeyboardNavigation() {
    // Improve focus management for sidebar navigation
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    sidebarLinks.forEach((link, index) => {
      link.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          const nextLink = sidebarLinks[index + 1];
          if (nextLink) nextLink.focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          const prevLink = sidebarLinks[index - 1];
          if (prevLink) prevLink.focus();
        }
      });
    });
  }
  
  enhanceFocusManagement() {
    // Add focus indicators for better visibility
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select, [tabindex]');
    focusableElements.forEach(element => {
      element.addEventListener('focus', () => {
        element.classList.add('focused');
      });
      
      element.addEventListener('blur', () => {
        element.classList.remove('focused');
      });
    });
  }
  
  addLiveRegions() {
    // Add ARIA live region for announcements
    const liveRegion = document.createElement('div');
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    liveRegion.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
    document.body.appendChild(liveRegion);
    
    // Announce section changes
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
          const heading = entry.target.querySelector('h2');
          if (heading) {
            liveRegion.textContent = `القسم الحالي: ${heading.textContent}`;
          }
        }
      });
    }, { threshold: 0.5 });
    
    sections.forEach(section => observer.observe(section));
  }
}

// ===== Performance Monitoring =====
class PerformanceMonitor {
  constructor() {
    this.init();
  }
  
  init() {
    // Monitor page load performance
    window.addEventListener('load', () => {
      if ('performance' in window) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
        
        // Report Core Web Vitals if available
        this.reportWebVitals();
      }
    });
    
    // Monitor image loading performance
    this.monitorImageLoading();
  }
  
  monitorImageLoading() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      const startTime = performance.now();
      
      img.addEventListener('load', () => {
        const loadTime = performance.now() - startTime;
        console.log(`Image loaded in ${loadTime.toFixed(2)}ms: ${img.src}`);
      });
      
      img.addEventListener('error', () => {
        console.error(`Failed to load image: ${img.src}`);
      });
    });
  }
  
  reportWebVitals() {
    // Basic performance metrics
    if (performance.getEntriesByType) {
      const paintEntries = performance.getEntriesByType('paint');
      paintEntries.forEach(entry => {
        console.log(`${entry.name}: ${entry.startTime.toFixed(2)}ms`);
      });
      
      // Largest Contentful Paint
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          console.log(`LCP: ${lastEntry.startTime.toFixed(2)}ms`);
        });
        observer.observe({ entryTypes: ['largest-contentful-paint'] });
      }
    }
  }
}

// ===== Theme Preference Handler =====
class ThemeHandler {
  constructor() {
    this.init();
  }
  
  init() {
    // Respect user's color scheme preference
    if (window.matchMedia) {
      const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.handleThemeChange(darkModeQuery);
      darkModeQuery.addListener(this.handleThemeChange);
    }
    
    // Respect user's motion preference
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.handleMotionPreference(reducedMotionQuery);
    reducedMotionQuery.addListener(this.handleMotionPreference);
  }
  
  handleThemeChange(query) {
    document.documentElement.setAttribute('data-theme', query.matches ? 'dark' : 'light');
  }
  
  handleMotionPreference(query) {
    document.documentElement.setAttribute('data-motion', query.matches ? 'reduce' : 'allow');
  }
}

// ===== Error Handling =====
class ErrorHandler {
  constructor() {
    this.init();
  }
  
  init() {
    // Global error handling
    window.addEventListener('error', (e) => {
      console.error('JavaScript error:', e.error);
      this.logError('JavaScript Error', e.error);
    });
    
    window.addEventListener('unhandledrejection', (e) => {
      console.error('Unhandled promise rejection:', e.reason);
      this.logError('Promise Rejection', e.reason);
    });
  }
  
  logError(type, error) {
    // In production, you might want to send this to an error reporting service
    const errorInfo = {
      type: type,
      message: error.message || error,
      stack: error.stack,
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent,
      url: window.location.href
    };
    
    // For now, just log to console
    console.log('Error logged:', errorInfo);
  }
}

// ===== Initialize Everything =====
document.addEventListener('DOMContentLoaded', () => {
  // Update copyright year
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
  
  // Initialize all components
  try {
    new MobileMenu();
    new SmoothScroll();
    new LazyLoader();
    new ImageEnhancer();
    new AccessibilityEnhancer();
    new PerformanceMonitor();
    new ThemeHandler();
    new ErrorHandler();
    
    // Add loading complete class to body
    document.body.classList.add('loaded');
    
    console.log('All components initialized successfully');
  } catch (error) {
    console.error('Error initializing components:', error);
  }
});

// ===== Service Worker Registration (Progressive Web App) =====
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration);
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError);
      });
  });
}


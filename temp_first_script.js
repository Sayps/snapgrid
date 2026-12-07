if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(registration => {
          console.log('SW registered:', registration.scope);
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('New version available');
                showToast('New version available! Refresh to update.');
              }
            });
          });
        })
        .catch(err => console.log('SW registration failed:', err));
    });
  }
  
  /* ==================== ACCESSIBILITY FUNCTIONS ==================== */

  // Announce to screen readers via live region
  function announceToScreenReader(message, priority = 'polite') {
    const liveRegion = document.getElementById(
      priority === 'assertive' ? 'a11y-live-assertive' : 'a11y-live-polite'
    );
    if (liveRegion) {
      liveRegion.textContent = '';
      // Small delay to ensure the change is announced
      setTimeout(() => {
        liveRegion.textContent = message;
      }, 50);
    }
  }

  // Enhanced showToast with screen reader announcement
  function showToast(message, announce = true) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--color-text)] text-[var(--color-bg)] px-6 py-3 rounded-xl shadow-xl z-50 animate-slide-up';
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    
    if (announce) {
      announceToScreenReader(message);
    }
    
    setTimeout(() => {
      toast.classList.add('animate-fade-out');
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // Focus management for modals
  function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    function handleTab(e) {
      if (e.key !== 'Tab') return;
      
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }

    element.addEventListener('keydown', handleTab);
    firstElement?.focus();
    
    return () => {
      element.removeEventListener('keydown', handleTab);
    };
  }

  // Restore focus to previous element
  function restoreFocus() {
    const previousFocus = state.a11yFocusHistory.pop();
    if (previousFocus && typeof previousFocus.focus === 'function') {
      previousFocus.focus();
    }
  }

  // Save current focus
  function saveFocus() {
    state.a11yFocusHistory.push(document.activeElement);
  }

  // Keyboard navigation for horizontal scrollable areas
  function initHorizontalKeyboardScroll(containerSelector, itemSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    
    container.addEventListener('keydown', (e) => {
      const items = container.querySelectorAll(itemSelector);
      const currentIndex = Array.from(items).findIndex(item => item === document.activeElement);
      
      if (currentIndex === -1) return;
      
      let nextIndex = currentIndex;
      if (e.key === 'ArrowRight') {
        nextIndex = Math.min(currentIndex + 1, items.length - 1);
      } else if (e.key === 'ArrowLeft') {
        nextIndex = Math.max(currentIndex - 1, 0);
      } else if (e.key === 'Home') {
        nextIndex = 0;
      } else if (e.key === 'End') {
        nextIndex = items.length - 1;
      } else {
        return;
      }
      
      e.preventDefault();
      items[nextIndex]?.focus();
    });
  }

  // Check and apply accessibility preferences
  function initAccessibilityPreferences() {
    // Reduced motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    state.prefersReducedMotion = reducedMotionQuery.matches;
    reducedMotionQuery.addEventListener('change', (e) => {
      state.prefersReducedMotion = e.matches;
      document.documentElement.classList.toggle('reduce-motion', e.matches);
    });
    document.documentElement.classList.toggle('reduce-motion', state.prefersReducedMotion);

    // High contrast
    const highContrastQuery = window.matchMedia('(prefers-contrast: high)');
    state.prefersHighContrast = highContrastQuery.matches;
    highContrastQuery.addEventListener('change', (e) => {
      state.prefersHighContrast = e.matches;
      document.documentElement.classList.toggle('high-contrast', e.matches);
    });
    document.documentElement.classList.toggle('high-contrast', state.prefersHighContrast);
  }

  // Initialize horizontal keyboard scroll for all tab/scrollable areas
  function initAllKeyboardNavigation() {
    // Layout selector
    initHorizontalKeyboardScroll('#layout-selector', 'button[data-layout]');
    // Template selector
    initHorizontalKeyboardScroll('#template-selector', 'button[data-template]');
    // Filter options
    initHorizontalKeyboardScroll('#filter-options', 'button[data-filter]');
    // Frame options
    initHorizontalKeyboardScroll('#frame-options', 'button[data-frame]');
    // Sticker categories
    initHorizontalKeyboardScroll('#sticker-categories', 'button[data-category]');
    // Community tabs
    initHorizontalKeyboardScroll('#template-category-tabs', 'button[data-category]');
  }

  // Enhanced photo capture announcement
  function announcePhotoCapture(shotNumber, totalShots) {
    announceToScreenReader(
      `Photo ${shotNumber} of ${totalShots} captured. ${totalShots - shotNumber} photos remaining.`
    );
  }

  // Enhanced layout/filter change announcement
  function announceSettingChange(setting, value) {
    announceToScreenReader(`${setting} changed to ${value}`);
  }

  // Countdown announcement for screen readers
  function announceCountdown(seconds) {
    if (seconds > 0) {
      announceToScreenReader(`${seconds}`, 'assertive');
    } else {
      announceToScreenReader('Smile!', 'assertive');
    }
  }

  // Modal open/close focus management
  function openModal(modalElement) {
    saveFocus();
    modalElement.classList.remove('hidden');
    const cleanup = trapFocus(modalElement);
    modalElement._focusCleanup = cleanup;
    // Announce modal opened
    const title = modalElement.querySelector('h3, h2, [role="heading"]');
    if (title) {
      announceToScreenReader(`${title.textContent} opened`);
    }
  }

  function closeModal(modalElement) {
    modalElement.classList.add('hidden');
    if (modalElement._focusCleanup) {
      modalElement._focusCleanup();
      modalElement._focusCleanup = null;
    }
    restoreFocus();
  }
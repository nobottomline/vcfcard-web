const SUPPORTED_LANGS = ["en", "ru", "zh"];

function detectLanguage() {
  const saved = localStorage.getItem("lang");
  if (saved && SUPPORTED_LANGS.includes(saved)) return saved;

  const browserLang = navigator.language.slice(0, 2);
  if (SUPPORTED_LANGS.includes(browserLang)) return browserLang;

  return "en";
}

async function loadLanguage(lang) {
  try {
    const response = await fetch(`i18n/${lang}.json`);
    const dict = await response.json();

    document.querySelectorAll("[data-i18n]").forEach((el, index) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
        // Stagger animation for elements
        el.style.animationDelay = `${index * 30}ms`;
      } else {
        el.textContent = key;
      }
    });

    localStorage.setItem("lang", lang);

    // Smooth scroll to top on language change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (e) {
    console.error("Language load error:", e);
  }
}

function switchLanguage(lang) {
  // Add fade transition
  document.body.style.opacity = '0.8';
  setTimeout(() => {
    loadLanguage(lang);
    document.body.style.opacity = '1';
  }, 100);
}

// Smooth scroll behavior
function smoothScroll(target) {
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  // Load language
  loadLanguage(detectLanguage());

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections for scroll animation
  document.querySelectorAll('section, .policy-intro, .support-intro').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });

  // Handle details elements
  document.querySelectorAll('details').forEach(details => {
    details.addEventListener('toggle', (e) => {
      if (e.target.open) {
        e.target.style.borderColor = 'var(--accent-primary)';
      } else {
        e.target.style.borderColor = 'var(--border-color)';
      }
    });
  });

  // Body transition smoothing
  document.body.style.transition = 'opacity 0.15s ease-in-out';
});
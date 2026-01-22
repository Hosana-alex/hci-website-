// ==========================================================================
// Main JavaScript - HCI Website
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  // Navigation functionality
  initNavigation();

  // Scroll animations
  initScrollAnimations();

  // Smooth scroll for anchor links
  initSmoothScroll();
});

// ==========================================================================
// Navigation
// ==========================================================================

function initNavigation() {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  // Sticky navbar on scroll
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    // Add scrolled class for shadow effect
    if (currentScrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
  });

  // Mobile menu toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.style.overflow = navLinks.classList.contains("active")
        ? "hidden"
        : "";
    });

    // Close mobile menu when clicking a link
    navItems.forEach((item) => {
      item.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.style.overflow = "";
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navbar.contains(e.target) && navLinks.classList.contains("active")) {
        navToggle.classList.remove("active");
        navLinks.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  }
}

// ==========================================================================
// Scroll Animations
// ==========================================================================

function initScrollAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (revealElements.length === 0) return;

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px",
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        // Optionally unobserve after revealing
        // revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

// ==========================================================================
// Smooth Scroll
// ==========================================================================

function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // Only apply smooth scroll for anchor links, not empty href
      if (href && href !== "#" && href.length > 1) {
        const targetId = href.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          e.preventDefault();

          const navbarHeight = document.querySelector(".navbar").offsetHeight;
          const targetPosition = targetElement.offsetTop - navbarHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });
}

// ==========================================================================
// Form Validation (for contact page - will be used in Batch 2)
// ==========================================================================

function validateForm(form) {
  const inputs = form.querySelectorAll("input[required], textarea[required]");
  let isValid = true;

  inputs.forEach((input) => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add("error");

      // Remove error class on input
      input.addEventListener(
        "input",
        function () {
          this.classList.remove("error");
        },
        { once: true },
      );
    }
  });

  // Email validation
  const emailInput = form.querySelector('input[type="email"]');
  if (emailInput && emailInput.value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
      isValid = false;
      emailInput.classList.add("error");
    }
  }

  return isValid;
}

// ==========================================================================
// Download Buttons (for project documents)
// ==========================================================================

function initDownloadButtons() {
  const downloadButtons = document.querySelectorAll("[data-download]");

  downloadButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const filePath = this.getAttribute("data-download");

      if (filePath) {
        // Show download feedback
        const originalText = this.textContent;
        this.textContent = "Downloading...";
        this.disabled = true;

        // Simulate download delay (in production, this would be actual file download)
        setTimeout(() => {
          this.textContent = "Downloaded!";

          setTimeout(() => {
            this.textContent = originalText;
            this.disabled = false;
          }, 2000);
        }, 1000);
      }
    });
  });
}

// ==========================================================================
// Back to Top Button
// ==========================================================================

function initBackToTop() {
  const backToTopButton = document.querySelector(".back-to-top");

  if (backToTopButton) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 500) {
        backToTopButton.classList.add("visible");
      } else {
        backToTopButton.classList.remove("visible");
      }
    });

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
}

// ==========================================================================
// Utility Functions
// ==========================================================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Format date
function formatDate(date) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(date).toLocaleDateString("en-US", options);
}

// Copy to clipboard
function copyToClipboard(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(text);
  } else {
    // Fallback for older browsers
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    document.body.appendChild(textArea);
    textArea.select();

    try {
      document.execCommand("copy");
      textArea.remove();
      return Promise.resolve();
    } catch (err) {
      textArea.remove();
      return Promise.reject(err);
    }
  }
}

// ==========================================================================
// Export for use in other scripts if needed
// ==========================================================================

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    validateForm,
    debounce,
    isInViewport,
    formatDate,
    copyToClipboard,
  };
}

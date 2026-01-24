// ==========================================================================
// KRA iTax Prototype - JavaScript
// Nil Returns Filing Interactions
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  // Initialize based on current page
  const currentPage = window.location.pathname.split("/").pop();

  if (currentPage === "declaration.html" || currentPage === "") {
    initDeclarationForm();
  }
});

// ==========================================================================
// Declaration Form Functions
// ==========================================================================

function initDeclarationForm() {
  const form = document.getElementById("nilReturnForm");
  const checkbox = document.getElementById("nilDeclaration");
  const submitBtn = document.getElementById("submitBtn");
  const radioOptions = document.querySelectorAll(".radio-option");

  if (!form || !checkbox || !submitBtn) return;

  // Handle checkbox change
  checkbox.addEventListener("change", function () {
    submitBtn.disabled = !this.checked;

    if (this.checked) {
      submitBtn.style.opacity = "1";
      submitBtn.style.cursor = "pointer";
    } else {
      submitBtn.style.opacity = "0.5";
      submitBtn.style.cursor = "not-allowed";
    }
  });

  // Handle radio button selection styling
  radioOptions.forEach((option) => {
    const radio = option.querySelector('input[type="radio"]');

    radio.addEventListener("change", function () {
      // Remove selected class from all options
      radioOptions.forEach((opt) => opt.classList.remove("selected"));

      // Add selected class to chosen option
      if (this.checked) {
        option.classList.add("selected");
      }
    });

    // Allow clicking anywhere on the option to select
    option.addEventListener("click", function (e) {
      if (e.target.type !== "radio") {
        radio.click();
      }
    });
  });

  // Handle form submission
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate checkbox is checked
    if (!checkbox.checked) {
      alert("Please confirm your declaration by checking the box");
      return;
    }

    // Get selected residency
    const residency = document.querySelector(
      'input[name="residency"]:checked',
    ).value;

    // Store form data for success page (in real app, this would be sent to backend)
    sessionStorage.setItem(
      "filingData",
      JSON.stringify({
        residency: residency,
        period: "January 2024 - December 2024",
        timestamp: new Date().toISOString(),
      }),
    );

    // Show loading state on button
    submitBtn.innerHTML = "<span>Processing...</span>";
    submitBtn.disabled = true;

    // Redirect to loading page after brief delay
    setTimeout(() => {
      window.location.href = "loading.html";
    }, 500);
  });
}

// ==========================================================================
// Receipt Functions (for success page)
// ==========================================================================

function generateReceiptNumber() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(Math.random() * 10000);

  return `NIL-${year}-A123456789X-${year}${month}${day}${random}`;
}

function formatDateTime(date) {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  };

  return date.toLocaleDateString("en-US", options);
}

// ==========================================================================
// Utility Functions
// ==========================================================================

// Smooth scroll to element
function scrollToElement(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Show notification (simple toast-like notification)
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 1.5rem;
    background: ${type === "success" ? "#d1fae5" : "#dbeafe"};
    color: ${type === "success" ? "#065f46" : "#1e40af"};
    border: 2px solid ${type === "success" ? "#059669" : "#3b82f6"};
    border-radius: 0.75rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    z-index: 9999;
    font-weight: 600;
    animation: slideIn 0.3s ease;
  `;

  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation styles
const style = document.createElement("style");
style.textContent = `
  @keyframes slideIn {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOut {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ==========================================================================
// Form Validation Helpers
// ==========================================================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePIN(pin) {
  // KRA PIN format: A123456789X
  const re = /^[A-Z]\d{9}[A-Z]$/;
  return re.test(pin);
}

// ==========================================================================
// Accessibility Enhancements
// ==========================================================================

// Add keyboard navigation support for custom radio buttons
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    const activeElement = document.activeElement;

    if (activeElement.classList.contains("radio-option")) {
      const radio = activeElement.querySelector('input[type="radio"]');
      if (radio) {
        radio.click();
        e.preventDefault();
      }
    }
  }
});

// ==========================================================================
// Debug/Development Helpers
// ==========================================================================

// Log page load for debugging
console.log("KRA iTax Prototype loaded successfully");
console.log("Current page:", window.location.pathname);
console.log("Design principles applied:");
console.log("- Direct Manipulation (Declaration Card metaphor)");
console.log("- Smart Defaults (Pre-filled data, auto-detected period)");
console.log("- Explicit Feedback (Progress indicators, clear confirmations)");
console.log("- Recognition over Recall (Plain language, visible options)");

// Export functions for global access
window.generateReceiptNumber = generateReceiptNumber;
window.formatDateTime = formatDateTime;
window.scrollToElement = scrollToElement;
window.showNotification = showNotification;
window.validateEmail = validateEmail;
window.validatePIN = validatePIN;

// ==========================================================================
// PROJECT.JS - Project Page Specific JavaScript
// ==========================================================================

document.addEventListener("DOMContentLoaded", function () {
  initSidebarNavigation();
});

// ==========================================================================
// Sidebar Navigation & Scroll Spy
// ==========================================================================

function initSidebarNavigation() {
  const sidebarLinks = document.querySelectorAll(".sidebar-link");
  const sections = document.querySelectorAll(".content-section");

  if (sidebarLinks.length === 0 || sections.length === 0) return;

  // Update active link on click
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      // Remove active class from all links
      sidebarLinks.forEach((l) => l.classList.remove("active"));

      // Add active class to clicked link
      this.classList.add("active");
    });
  });

  // Scroll Spy - Update active link based on scroll position
  const observerOptions = {
    root: null,
    rootMargin: "-100px 0px -66%",
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute("id");

        // Remove active class from all links
        sidebarLinks.forEach((link) => {
          link.classList.remove("active");
        });

        // Add active class to corresponding link
        const activeLink = document.querySelector(
          `.sidebar-link[href="#${sectionId}"]`,
        );
        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  }, observerOptions);

  // Observe all sections
  sections.forEach((section) => {
    observer.observe(section);
  });

  // Handle initial state - activate first link if none active
  const hasActive = Array.from(sidebarLinks).some((link) =>
    link.classList.contains("active"),
  );
  if (!hasActive && sidebarLinks.length > 0) {
    sidebarLinks[0].classList.add("active");
  }
}

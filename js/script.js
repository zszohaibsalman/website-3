/**
 * Lex & Co. Law Firm - Interactions
 * Handles:
 * - Mobile navigation toggle
 * - Smooth scrolling for in-page links
 * - Facts counter animation on scroll
 * - Simple form handling (demo only)
 */

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const hero = document.getElementById("hero");

  // Mobile navigation
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("show");
      navToggle.classList.toggle("open");
    });

    // Close on link click (mobile)
    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A" && navLinks.classList.contains("show")) {
        navLinks.classList.remove("show");
        navToggle.classList.remove("open");
      }
    });
  }

  // Smooth scroll for internal anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#" || targetId === "#!") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();

      const yOffset = (document.querySelector(".navbar")?.offsetHeight || 0) + 10;
      const targetPosition =
        targetEl.getBoundingClientRect().top + window.pageYOffset - yOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });

  // Facts counters
  const counters = document.querySelectorAll(".fact-number");
  if (counters.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-target") || "0", 10);
          if (!target || el.dataset.animated === "true") {
            obs.unobserve(el);
            return;
          }
          el.dataset.animated = "true";
          animateCounter(el, target);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  // Evaluation form (demo)
  const evaluationForm = document.getElementById("evaluation-form");
  if (evaluationForm) {
    evaluationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(evaluationForm);
      const name = (formData.get("name") || "").toString().trim();

      alert(
        name
          ? `Thank you, ${name}. Your case evaluation request has been received.`
          : "Thank you. Your case evaluation request has been received."
      );
      evaluationForm.reset();
    });
  }

  // Newsletter form (demo)
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm
        .querySelector("input[name='newsletter-email']")
        .value.trim();
      if (!email) {
        alert("Please enter a valid email address.");
        return;
      }
      alert("Subscribed successfully.");
      newsletterForm.reset();
    });
  }
});

/**
 * Animate numbers for facts section.
 */
function animateCounter(element, target) {
  const duration = 1400;
  const start = 0;
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const value = Math.floor(start + (target - start) * easeOutQuad(progress));
    element.textContent = value.toLocaleString();
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}

function easeOutQuad(t) {
  return t * (2 - t);
}
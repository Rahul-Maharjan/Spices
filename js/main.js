// Main JavaScript for Spices Website
// Author: Spices Team
// Description: Interactive functionality for Nepal's spiciest street food website

class SpicesWebsite {
  constructor() {
    this.init();
    this.bindEvents();
    this.setupAnimations();
    this.setupScrollEffects();
  }

  init() {
    // Initialize website functionality
    this.createScrollProgressBar();
    this.setupLazyLoading();
    this.initializeParticles();

    // Add cursor trail effect for desktop
    if (window.innerWidth > 768) {
      this.setupCursorTrail();
    }

    console.log("🌶️ Spices website loaded! Crave garchhau?");
  }

  bindEvents() {
    // Mobile menu toggle
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    if (hamburger && navMenu) {
      hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");

        // Animate hamburger bars
        const bars = hamburger.querySelectorAll(".bar");
        bars.forEach((bar, index) => {
          bar.style.transform = hamburger.classList.contains("active")
            ? `rotate(${
                index === 1 ? 0 : index === 0 ? 45 : -45
              }deg) translate(${index === 1 ? "100px" : "0"}, ${
                index === 0 ? "6px" : index === 2 ? "-6px" : "0"
              })`
            : "none";
          bar.style.opacity =
            index === 1 && hamburger.classList.contains("active") ? "0" : "1";
        });
      });

      // Close menu when clicking nav links
      navMenu.querySelectorAll(".nav-link").forEach((link) => {
        link.addEventListener("click", () => {
          hamburger.classList.remove("active");
          navMenu.classList.remove("active");

          // Reset hamburger bars
          const bars = hamburger.querySelectorAll(".bar");
          bars.forEach((bar) => {
            bar.style.transform = "none";
            bar.style.opacity = "1";
          });
        });
      });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute("href"));
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      });
    });

    // Form validation and submission
    this.setupFormHandling();

    // Add hover effects to interactive elements
    this.setupHoverEffects();

    // Handle window resize
    window.addEventListener("resize", () => {
      this.handleResize();
    });

    // Add keyboard navigation
    this.setupKeyboardNavigation();
  }

  setupAnimations() {
    // Animate elements on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animated");

          // Add stagger effect for grid items
          if (entry.target.classList.contains("stagger-parent")) {
            this.animateStaggerChildren(entry.target);
          }
        }
      });
    }, observerOptions);

    // Observe elements that should animate on scroll
    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    // Add animation classes to appropriate elements
    this.addAnimationClasses();
  }

  addAnimationClasses() {
    // Add animation classes to various elements
    document
      .querySelectorAll(
        ".featured-item, .feature-card, .value-card, .menu-item, .team-member, .fact-card"
      )
      .forEach((el) => {
        el.classList.add("animate-on-scroll");
      });

    // Add stagger animation to grid containers
    document
      .querySelectorAll(
        ".featured-grid, .features-grid, .values-grid, .menu-grid, .team-grid"
      )
      .forEach((el) => {
        el.classList.add("stagger-parent");
      });

    // Add hover effects
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.classList.add("btn-hover-effect");
    });

    // Add special effects to specific elements
    document.querySelectorAll(".fire-emoji").forEach((el) => {
      el.classList.add("heat-wave");
    });

    document.querySelectorAll(".particle").forEach((el) => {
      el.classList.add("spice-float");
    });
  }

  animateStaggerChildren(parent) {
    const children = parent.children;
    Array.from(children).forEach((child, index) => {
      setTimeout(() => {
        child.classList.add("stagger-animation");
      }, index * 100);
    });
  }

  setupScrollEffects() {
    let ticking = false;

    const updateScrollEffects = () => {
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.5;

      // Parallax effect for hero elements
      const heroVisual = document.querySelector(".hero-visual");
      if (heroVisual) {
        heroVisual.style.transform = `translateY(${rate}px)`;
      }

      // Update scroll progress
      this.updateScrollProgress();

      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    });

    // Floating golgappa animation
    this.animateFloatingGolgappa();
  }

  animateFloatingGolgappa() {
    const golgappa = document.getElementById("golgappa");
    if (!golgappa) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.01;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.01;
    });

    const animate = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      golgappa.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px))`;
      requestAnimationFrame(animate);
    };

    animate();
  }

  createScrollProgressBar() {
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress";
    document.body.appendChild(progressBar);
  }

  updateScrollProgress() {
    const scrollProgress = document.querySelector(".scroll-progress");
    if (!scrollProgress) return;

    const scrollTop = window.pageYOffset;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;

    scrollProgress.style.width = scrollPercent + "%";
  }

  setupLazyLoading() {
    // Setup lazy loading for images
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.classList.add("image-load");
          observer.unobserve(img);
        }
      });
    });

    document.querySelectorAll(".image-placeholder").forEach((img) => {
      imageObserver.observe(img);
    });
  }

  setupFormHandling() {
    const forms = document.querySelectorAll("form");

    forms.forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        this.handleFormSubmission(form);
      });

      // Real-time validation
      const inputs = form.querySelectorAll("input, textarea, select");
      inputs.forEach((input) => {
        input.addEventListener("blur", () => {
          this.validateField(input);
        });

        input.addEventListener("input", () => {
          if (input.classList.contains("error")) {
            this.validateField(input);
          }
        });
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = "";

    // Required field validation
    if (field.hasAttribute("required") && !value) {
      isValid = false;
      errorMessage = "Yo field required cha!";
    }

    // Email validation
    if (field.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = "Valid email address chahincha!";
      }
    }

    // Phone validation (Nepali format)
    if (field.type === "tel" && value) {
      const phoneRegex = /^[98]\d{9}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMessage = "Valid phone number chahincha! (98XXXXXXXX format ma)";
      }
    }

    this.showFieldValidation(field, isValid, errorMessage);
    return isValid;
  }

  showFieldValidation(field, isValid, errorMessage) {
    // Remove existing error styling
    field.classList.remove("error", "success");

    // Remove existing error message
    const existingError = field.parentNode.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }

    if (!isValid) {
      field.classList.add("error");
      field.classList.add("form-error");

      // Add error message
      const errorDiv = document.createElement("div");
      errorDiv.className = "error-message";
      errorDiv.textContent = errorMessage;
      errorDiv.style.color = "var(--primary-red)";
      errorDiv.style.fontSize = "0.9rem";
      errorDiv.style.marginTop = "0.25rem";
      field.parentNode.appendChild(errorDiv);

      // Remove animation class after animation completes
      setTimeout(() => {
        field.classList.remove("form-error");
      }, 500);
    } else if (field.value.trim()) {
      field.classList.add("success");
    }
  }

  handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate all fields
    const inputs = form.querySelectorAll(
      "input[required], textarea[required], select[required]"
    );
    let isFormValid = true;

    inputs.forEach((input) => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      this.showNotification(
        "Kripaya sabai required fields fill gara!",
        "error"
      );
      return;
    }

    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    form.classList.add("form-loading");

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      // Remove loading state
      form.classList.remove("form-loading");
      form.classList.add("form-success");
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;

      // Show success message
      this.showNotification(
        "Message successfully pathayo! Hamiley jaldi reply dinchhau! 🎉",
        "success"
      );

      // Reset form
      form.reset();

      // Remove success class
      setTimeout(() => {
        form.classList.remove("form-success");
      }, 600);
    }, 1500);
  }

  showNotification(message, type = "info") {
    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;

    // Style the notification
    Object.assign(notification.style, {
      position: "fixed",
      top: "20px",
      right: "20px",
      padding: "1rem 1.5rem",
      borderRadius: "var(--radius-md)",
      boxShadow: "var(--shadow-lg)",
      zIndex: "10000",
      display: "flex",
      alignItems: "center",
      gap: "1rem",
      maxWidth: "400px",
      transform: "translateX(100%)",
      transition: "transform 0.3s ease-out",
    });

    // Type-specific styling
    if (type === "success") {
      notification.style.background = "#4CAF50";
      notification.style.color = "white";
    } else if (type === "error") {
      notification.style.background = "var(--primary-red)";
      notification.style.color = "white";
    } else {
      notification.style.background = "var(--primary-yellow)";
      notification.style.color = "var(--black)";
    }

    // Add to DOM
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.transform = "translateX(0)";
    }, 100);

    // Close functionality
    const closeBtn = notification.querySelector(".notification-close");
    const closeNotification = () => {
      notification.style.transform = "translateX(100%)";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    };

    closeBtn.addEventListener("click", closeNotification);

    // Auto close after 5 seconds
    setTimeout(closeNotification, 5000);
  }

  setupHoverEffects() {
    // Add special hover effects to menu items
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.addEventListener("mouseenter", () => {
        const spiceLevel = item.dataset.spice;
        if (spiceLevel >= 4) {
          item.classList.add("glow-effect");
        }
      });

      item.addEventListener("mouseleave", () => {
        item.classList.remove("glow-effect");
      });
    });

    // Add elastic animation to buttons
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.target.classList.add("elastic");
        setTimeout(() => {
          e.target.classList.remove("elastic");
        }, 600);
      });
    });

    // Add wobble animation to important CTAs
    document.querySelectorAll(".order-btn, .pulse").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        el.classList.add("wobble");
        setTimeout(() => {
          el.classList.remove("wobble");
        }, 1000);
      });
    });
  }

  setupCursorTrail() {
    document.addEventListener("mousemove", (e) => {
      if (Math.random() > 0.8) {
        // Only create trail sometimes for performance
        const trail = document.createElement("div");
        trail.className = "cursor-trail";
        trail.style.left = e.clientX + "px";
        trail.style.top = e.clientY + "px";

        document.body.appendChild(trail);

        setTimeout(() => {
          if (trail.parentNode) {
            trail.parentNode.removeChild(trail);
          }
        }, 500);
      }
    });
  }

  initializeParticles() {
    // Create floating spice particles
    const createParticle = () => {
      const particles = ["🌶️", "💥", "🔥", "⚡", "✨"];
      const particle = document.createElement("div");
      particle.textContent =
        particles[Math.floor(Math.random() * particles.length)];
      particle.className = "floating-particle";

      Object.assign(particle.style, {
        position: "fixed",
        fontSize: "1rem",
        pointerEvents: "none",
        zIndex: "1",
        left: Math.random() * window.innerWidth + "px",
        top: window.innerHeight + "px",
        opacity: "0.7",
      });

      document.body.appendChild(particle);

      // Animate particle
      const animation = particle.animate(
        [
          { transform: "translateY(0px) rotate(0deg)", opacity: 0.7 },
          {
            transform: `translateY(-${
              window.innerHeight + 100
            }px) rotate(360deg)`,
            opacity: 0,
          },
        ],
        {
          duration: 8000 + Math.random() * 4000,
          easing: "ease-out",
        }
      );

      animation.onfinish = () => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      };
    };

    // Create particles periodically
    setInterval(createParticle, 3000);
  }

  setupKeyboardNavigation() {
    document.addEventListener("keydown", (e) => {
      // ESC key closes mobile menu
      if (e.key === "Escape") {
        const hamburger = document.getElementById("hamburger");
        const navMenu = document.getElementById("nav-menu");

        if (hamburger && navMenu && navMenu.classList.contains("active")) {
          hamburger.classList.remove("active");
          navMenu.classList.remove("active");
        }
      }

      // Tab navigation enhancement
      if (e.key === "Tab") {
        document.body.classList.add("keyboard-navigation");
      }
    });

    // Remove keyboard navigation class on mouse use
    document.addEventListener("mousedown", () => {
      document.body.classList.remove("keyboard-navigation");
    });
  }

  handleResize() {
    // Close mobile menu on resize
    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("nav-menu");

    if (window.innerWidth > 768 && hamburger && navMenu) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
    }

    // Recalculate any position-dependent elements
    this.updateScrollProgress();
  }

  // Utility methods
  static addSpiceAnimation(element, level) {
    element.classList.add("spice-level-animate");

    if (level >= 4) {
      element.classList.add("heat-wave");
    }

    setTimeout(() => {
      element.classList.remove("spice-level-animate");
    }, 300);
  }

  static formatPrice(price) {
    return `Rs. ${price}`;
  }

  static getSpiceEmojis(level) {
    const emojis = {
      1: "🌶️",
      2: "🌶️🌶️",
      3: "🌶️🌶️🌶️",
      4: "🌶️🌶️🌶️🌶️",
      5: "🔥🔥🔥",
    };
    return emojis[level] || "🌶️";
  }
}

// Initialize website when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new SpicesWebsite();
});

// Add some fun Easter eggs
const konamiCode = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];
let konamiIndex = 0;

document.addEventListener("keydown", (e) => {
  if (e.code === konamiCode[konamiIndex]) {
    konamiIndex++;
    if (konamiIndex === konamiCode.length) {
      // Easter egg activated!
      document.body.style.filter = "hue-rotate(180deg)";
      setTimeout(() => {
        document.body.style.filter = "none";
      }, 3000);

      // Show special message
      const spicesWebsite = new SpicesWebsite();
      spicesWebsite.showNotification(
        "🎉 Secret Spice Mode Activated! Tumhara dedication salaam! 🌶️",
        "success"
      );
      konamiIndex = 0;
    }
  } else {
    konamiIndex = 0;
  }
});

// Performance optimization
if ("IntersectionObserver" in window) {
  // Use modern Intersection Observer API
} else {
  // Fallback for older browsers
  window.addEventListener("scroll", () => {
    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.8) {
        el.classList.add("animated");
      }
    });
  });
}

// Add CSS for keyboard navigation
const style = document.createElement("style");
style.textContent = `
    .keyboard-navigation *:focus {
        outline: 3px solid var(--primary-yellow) !important;
        outline-offset: 2px !important;
    }
    
    .notification {
        font-weight: 600;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: 50%;
        transition: background-color 0.3s ease;
    }
    
    .notification-close:hover {
        background-color: rgba(255, 255, 255, 0.2);
    }
    
    .floating-particle {
        user-select: none;
        will-change: transform, opacity;
    }
    
    .error-message {
        animation: slideInDown 0.3s ease-out;
    }
    
    @keyframes slideInDown {
        0% {
            opacity: 0;
            transform: translateY(-10px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    input.error, textarea.error, select.error {
        border-color: var(--primary-red) !important;
        box-shadow: 0 0 0 3px rgba(255, 45, 45, 0.2) !important;
    }
    
    input.success, textarea.success, select.success {
        border-color: #4CAF50 !important;
        box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.2) !important;
    }
`;
document.head.appendChild(style);

// Export for use in other modules
window.SpicesWebsite = SpicesWebsite;

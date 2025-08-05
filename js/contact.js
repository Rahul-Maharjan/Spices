// Contact Page JavaScript for Spices Website
// Handles contact form, validation, and interactive features

class SpicesContact {
  constructor() {
    this.init();
  }

  init() {
    this.setupContactForm();
    this.setupInteractiveElements();
    this.setupSocialLinks();
    console.log("📞 Contact system loaded! Ready to receive messages!");
  }

  setupContactForm() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    // Enhanced form validation
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleContactFormSubmission(contactForm);
    });

    // Real-time validation with Nepali context
    this.setupRealTimeValidation(contactForm);

    // Add character counter for message field
    this.setupCharacterCounter();

    // Auto-format phone number
    this.setupPhoneFormatter();
  }

  setupRealTimeValidation(form) {
    const inputs = form.querySelectorAll("input, textarea, select");

    inputs.forEach((input) => {
      // Validation on blur
      input.addEventListener("blur", () => {
        this.validateContactField(input);
      });

      // Clear errors on input
      input.addEventListener("input", () => {
        if (input.classList.contains("error")) {
          this.clearFieldError(input);
        }
      });

      // Special handling for different field types
      if (input.type === "tel") {
        input.addEventListener("input", () => {
          this.formatPhoneNumber(input);
        });
      }

      if (input.name === "name") {
        input.addEventListener("input", () => {
          this.validateName(input);
        });
      }
    });
  }

  validateContactField(field) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = "";

    // Required field validation
    if (field.hasAttribute("required") && !value) {
      isValid = false;
      errorMessage = "Yo field required cha! Fill gara na!";
    }

    // Name validation (only letters and common Nepali characters)
    if (field.name === "name" && value) {
      const nameRegex = /^[a-zA-Z\s\u0900-\u097F]+$/;
      if (!nameRegex.test(value)) {
        isValid = false;
        errorMessage =
          "Name ma sirf letters use gara! Special characters nahi!";
      } else if (value.length < 2) {
        isValid = false;
        errorMessage = "Name chai kam ma kam 2 letters ko huna parcha!";
      }
    }

    // Phone validation (Nepali mobile format)
    if (field.type === "tel" && value) {
      const phoneRegex = /^[98]\d{9}$/;
      if (!phoneRegex.test(value.replace(/\s/g, ""))) {
        isValid = false;
        errorMessage =
          "Valid Nepali phone number chahincha! (98XXXXXXXX format ma)";
      }
    }

    // Email validation
    if (field.type === "email" && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = "Valid email address chahincha! (example@domain.com)";
      }
    }

    // Message validation
    if (field.name === "message" && value) {
      if (value.length < 10) {
        isValid = false;
        errorMessage =
          "Message chai ali detailed lekhnu na! Kam ma kam 10 characters!";
      } else if (value.length > 1000) {
        isValid = false;
        errorMessage =
          "Message dherei lamo bhayo! 1000 characters bhanda kam rakhnu!";
      }
    }

    // Subject validation
    if (field.name === "subject" && field.hasAttribute("required") && !value) {
      isValid = false;
      errorMessage = "Ke bare ma kura garnucha select gara!";
    }

    this.showFieldValidation(field, isValid, errorMessage);
    return isValid;
  }

  validateName(input) {
    const value = input.value;
    // Remove numbers and special characters except spaces
    const cleanValue = value.replace(/[^a-zA-Z\s\u0900-\u097F]/g, "");
    if (cleanValue !== value) {
      input.value = cleanValue;
    }
  }

  formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, ""); // Remove non-digits

    // Limit to 10 digits
    if (value.length > 10) {
      value = value.substring(0, 10);
    }

    // Format as XX XXXX XXXX
    if (value.length > 2) {
      value = value.substring(0, 2) + " " + value.substring(2);
    }
    if (value.length > 7) {
      value = value.substring(0, 7) + " " + value.substring(7);
    }

    input.value = value;
  }

  setupCharacterCounter() {
    const messageField = document.getElementById("message");
    if (!messageField) return;

    const counter = document.createElement("div");
    counter.className = "character-counter";
    counter.style.cssText = `
            text-align: right;
            font-size: 0.8rem;
            color: var(--gray-dark);
            margin-top: 0.25rem;
        `;

    messageField.parentNode.appendChild(counter);

    const updateCounter = () => {
      const length = messageField.value.length;
      const maxLength = 1000;
      counter.textContent = `${length}/${maxLength} characters`;

      if (length > maxLength * 0.9) {
        counter.style.color = "var(--primary-red)";
      } else if (length > maxLength * 0.7) {
        counter.style.color = "var(--primary-yellow)";
      } else {
        counter.style.color = "var(--gray-dark)";
      }
    };

    messageField.addEventListener("input", updateCounter);
    updateCounter(); // Initial count
  }

  setupPhoneFormatter() {
    const phoneField = document.getElementById("phone");
    if (!phoneField) return;

    // Add country code indicator
    const indicator = document.createElement("div");
    indicator.className = "phone-indicator";
    indicator.innerHTML = "🇳🇵 +977";
    indicator.style.cssText = `
            position: absolute;
            left: 10px;
            top: 50%;
            transform: translateY(-50%);
            font-size: 0.9rem;
            color: var(--gray-dark);
            pointer-events: none;
        `;

    phoneField.parentNode.style.position = "relative";
    phoneField.parentNode.appendChild(indicator);
    phoneField.style.paddingLeft = "70px";
  }

  showFieldValidation(field, isValid, errorMessage) {
    // Remove existing validation
    field.classList.remove("error", "success", "form-error");
    const existingError = field.parentNode.querySelector(".error-message");
    if (existingError) {
      existingError.remove();
    }

    if (!isValid) {
      field.classList.add("error", "form-error");

      // Create error message
      const errorDiv = document.createElement("div");
      errorDiv.className = "error-message";
      errorDiv.textContent = errorMessage;
      errorDiv.style.cssText = `
                color: var(--primary-red);
                font-size: 0.85rem;
                margin-top: 0.25rem;
                display: flex;
                align-items: center;
                gap: 0.25rem;
            `;
      errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${errorMessage}`;

      field.parentNode.appendChild(errorDiv);

      // Remove animation class after animation
      setTimeout(() => {
        field.classList.remove("form-error");
      }, 500);
    } else if (field.value.trim()) {
      field.classList.add("success");
    }
  }

  clearFieldError(field) {
    field.classList.remove("error");
    const errorMessage = field.parentNode.querySelector(".error-message");
    if (errorMessage) {
      errorMessage.style.animation = "fadeOut 0.3s ease-out";
      setTimeout(() => {
        if (errorMessage.parentNode) {
          errorMessage.remove();
        }
      }, 300);
    }
  }

  handleContactFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Validate all required fields
    const requiredFields = form.querySelectorAll("[required]");
    let isFormValid = true;

    requiredFields.forEach((field) => {
      if (!this.validateContactField(field)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      this.showNotification(
        "Kripaya sabai required fields properly fill gara! 😅",
        "error"
      );
      this.focusFirstError(form);
      return;
    }

    // Show loading state
    this.setFormLoading(form, true);

    // Simulate API call (replace with actual submission)
    this.submitContactForm(data, form);
  }

  submitContactForm(data, form) {
    // Simulate network delay
    setTimeout(() => {
      // In real implementation, you would send data to your backend
      console.log("Contact form data:", data);

      // Show success
      this.setFormLoading(form, false);
      this.showContactSuccess(data);

      // Reset form
      form.reset();
      this.clearAllFieldErrors(form);

      // Update character counter
      const counter = form.querySelector(".character-counter");
      if (counter) {
        counter.textContent = "0/1000 characters";
        counter.style.color = "var(--gray-dark)";
      }
    }, 2000); // 2 second delay to simulate processing
  }

  setFormLoading(form, isLoading) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const inputs = form.querySelectorAll("input, textarea, select, button");

    if (isLoading) {
      submitBtn.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Sending Message...';
      submitBtn.disabled = true;
      form.classList.add("form-loading");

      inputs.forEach((input) => {
        if (input !== submitBtn) {
          input.disabled = true;
        }
      });
    } else {
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled = false;
      form.classList.remove("form-loading");
      form.classList.add("form-success");

      inputs.forEach((input) => {
        input.disabled = false;
      });

      // Remove success class after animation
      setTimeout(() => {
        form.classList.remove("form-success");
      }, 600);
    }
  }

  showContactSuccess(data) {
    const message = `
            🎉 Thank you ${data.name}! 
            
            Tumharo message successfully receive garyo! 
            Hamile ${data.subject} bare ma jaldi reply dinchhau.
            
            Call pani garna milcha: 9818639012
        `;

    this.showNotification(message, "success");

    // Create special success animation
    this.createSuccessAnimation();
  }

  createSuccessAnimation() {
    // Create floating success emojis
    const emojis = ["🎉", "✨", "🌶️", "❤️", "👏"];

    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        const emoji = document.createElement("div");
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.className = "success-emoji";

        Object.assign(emoji.style, {
          position: "fixed",
          left: Math.random() * window.innerWidth + "px",
          top: window.innerHeight + "px",
          fontSize: "2rem",
          pointerEvents: "none",
          zIndex: "9999",
          animation: "successFloat 3s ease-out forwards",
        });

        document.body.appendChild(emoji);

        setTimeout(() => {
          if (emoji.parentNode) {
            emoji.parentNode.removeChild(emoji);
          }
        }, 3000);
      }, i * 100);
    }

    // Add success animation CSS
    this.addSuccessAnimationCSS();
  }

  addSuccessAnimationCSS() {
    if (document.querySelector("#success-animation-styles")) return;

    const style = document.createElement("style");
    style.id = "success-animation-styles";
    style.textContent = `
            @keyframes successFloat {
                0% {
                    opacity: 1;
                    transform: translateY(0) rotate(0deg);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-100vh) rotate(360deg);
                }
            }
            
            @keyframes fadeOut {
                0% { opacity: 1; transform: translateY(0); }
                100% { opacity: 0; transform: translateY(-10px); }
            }
        `;
    document.head.appendChild(style);
  }

  focusFirstError(form) {
    const firstError = form.querySelector(".error");
    if (firstError) {
      firstError.focus();
      firstError.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  clearAllFieldErrors(form) {
    form.querySelectorAll(".error, .success").forEach((field) => {
      field.classList.remove("error", "success");
    });
    form.querySelectorAll(".error-message").forEach((error) => {
      error.remove();
    });
  }

  setupInteractiveElements() {
    // Add click animations to contact cards
    document.querySelectorAll(".contact-card").forEach((card) => {
      card.addEventListener("click", () => {
        card.classList.add("elastic");
        setTimeout(() => {
          card.classList.remove("elastic");
        }, 600);
      });
    });

    // Add hover effects to FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.addEventListener("mouseenter", () => {
        item.style.transform = "translateY(-2px)";
        item.style.boxShadow = "var(--shadow-md)";
      });

      item.addEventListener("mouseleave", () => {
        item.style.transform = "translateY(0)";
        item.style.boxShadow = "var(--shadow-sm)";
      });
    });

    // Add click-to-copy functionality for phone numbers
    this.setupClickToCopy();

    // Add map click functionality
    this.setupMapInteraction();
  }

  setupClickToCopy() {
    document.querySelectorAll('a[href^="tel:"]').forEach((phoneLink) => {
      phoneLink.addEventListener("click", (e) => {
        const phoneNumber = phoneLink.getAttribute("href").replace("tel:", "");

        // Copy to clipboard
        if (navigator.clipboard) {
          navigator.clipboard.writeText(phoneNumber).then(() => {
            this.showNotification(
              `Phone number copied: ${phoneNumber} 📋`,
              "success"
            );
          });
        } else {
          // Fallback for older browsers
          const textArea = document.createElement("textarea");
          textArea.value = phoneNumber;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
          this.showNotification(
            `Phone number copied: ${phoneNumber} 📋`,
            "success"
          );
        }

        // Add visual feedback
        phoneLink.classList.add("pulse-order");
        setTimeout(() => {
          phoneLink.classList.remove("pulse-order");
        }, 2000);
      });
    });
  }

  setupMapInteraction() {
    const mapPlaceholder = document.querySelector(".map-placeholder");
    if (!mapPlaceholder) return;

    mapPlaceholder.addEventListener("click", () => {
      // In a real implementation, you might open a full map or directions
      this.showNotification(
        "Exact location call garera thaha pauchu! 📍",
        "info"
      );

      // Add click animation
      mapPlaceholder.classList.add("wobble");
      setTimeout(() => {
        mapPlaceholder.classList.remove("wobble");
      }, 1000);
    });
  }

  setupSocialLinks() {
    document.querySelectorAll(".social-card, .social-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();

        // Add click animation
        link.classList.add("social-hover");
        setTimeout(() => {
          link.classList.remove("social-hover");
        }, 300);

        // Get platform name
        const platform = this.getSocialPlatform(link);
        this.showNotification(
          `${platform} ma jaldai launch huncha! Follow ready rakhnu! 🚀`,
          "info"
        );
      });
    });
  }

  getSocialPlatform(link) {
    if (
      link.classList.contains("instagram") ||
      link.querySelector(".fa-instagram")
    ) {
      return "Instagram";
    } else if (
      link.classList.contains("tiktok") ||
      link.querySelector(".fa-tiktok")
    ) {
      return "TikTok";
    } else if (
      link.classList.contains("facebook") ||
      link.querySelector(".fa-facebook")
    ) {
      return "Facebook";
    }
    return "Social Media";
  }

  showNotification(message, type = "info") {
    // Use the notification system from main.js if available
    if (window.SpicesWebsite) {
      const website = new window.SpicesWebsite();
      website.showNotification(message, type);
    } else {
      // Fallback notification
      alert(message);
    }
  }

  // Utility methods
  static validateNepaliPhone(phone) {
    const cleaned = phone.replace(/\s/g, "");
    return /^[98]\d{9}$/.test(cleaned);
  }

  static formatNepaliPhone(phone) {
    const cleaned = phone.replace(/\D/g, "");
    if (cleaned.length === 10) {
      return `${cleaned.substring(0, 2)} ${cleaned.substring(
        2,
        6
      )} ${cleaned.substring(6)}`;
    }
    return phone;
  }

  static isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
}

// Initialize contact system when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Only initialize on contact page
  if (document.querySelector(".contact-form-section")) {
    window.spicesContact = new SpicesContact();
  }
});

// Export for use in other modules
window.SpicesContact = SpicesContact;

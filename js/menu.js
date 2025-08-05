// Menu Page JavaScript for Spices Website
// Handles menu filtering, order management, and interactive features

class SpicesMenu {
  constructor() {
    this.cart = [];
    this.filters = {
      spiceLevel: "all",
    };
    this.init();
  }

  init() {
    this.setupFilters();
    this.setupOrderSystem();
    this.setupMenuAnimations();
    this.loadCartFromStorage();
    this.initializeMenuDisplay();
    console.log("🍽️ Menu system loaded! Ready to serve spicy orders!");
  }

  initializeMenuDisplay() {
    // Ensure all menu items are visible initially
    const menuItems = document.querySelectorAll(".menu-item");
    const allFilterBtn = document.querySelector(
      '.filter-btn[data-spice="all"]'
    );

    // Make sure all items are visible and reset any animation states
    menuItems.forEach((item) => {
      item.style.display = "flex";
      item.style.opacity = "1";
      item.style.transform = "translateX(0)";
      item.classList.remove("menu-item-entrance");
    });

    // Set the "All" button as active
    if (allFilterBtn) {
      allFilterBtn.classList.add("active");
    }
  }

  setupFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuItems = document.querySelectorAll(".menu-item");

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Update active filter button
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        // Get filter value
        const spiceLevel = btn.dataset.spice;
        this.filters.spiceLevel = spiceLevel;

        // Filter menu items
        this.filterMenuItems(menuItems, spiceLevel);

        // Add filter animation
        btn.classList.add("elastic");
        setTimeout(() => btn.classList.remove("elastic"), 600);
      });
    });
  }

  filterMenuItems(menuItems, spiceLevel) {
    menuItems.forEach((item, index) => {
      const itemSpiceLevel = item.dataset.spice;
      const shouldShow = spiceLevel === "all" || itemSpiceLevel === spiceLevel;

      if (shouldShow) {
        item.style.display = "flex";
        item.style.opacity = "1";
        item.style.transform = "translateX(0)";
        // Only add animation class if filtering (not on initial load)
        if (spiceLevel !== "all") {
          setTimeout(() => {
            item.classList.add("menu-item-entrance");
          }, index * 50);
        }
      } else {
        item.style.display = "none";
        item.classList.remove("menu-item-entrance");
      }
    });

    // Show feedback message
    const visibleItems = Array.from(menuItems).filter(
      (item) => item.style.display !== "none"
    ).length;

    if (visibleItems === 0) {
      this.showFilterMessage(
        "Yo spice level ma item chaina! Try different level!",
        "info"
      );
    } else {
      const levelText = this.getSpiceLevelText(spiceLevel);
      this.showFilterMessage(
        `${visibleItems} items found for ${levelText}! 🌶️`,
        "success"
      );
    }
  }

  getSpiceLevelText(level) {
    const levels = {
      all: "All Levels",
      1: "Mild",
      2: "Medium",
      3: "Spicy",
      4: "Hot",
      5: "FIRE",
    };
    return levels[level] || "Unknown";
  }

  setupOrderSystem() {
    // Setup add to cart buttons
    document.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const button = e.target.closest(".add-btn");
        const menuItem = button.closest(".menu-item");

        if (menuItem) {
          this.addToCart(menuItem);
        }
      });
    });

    // Setup order summary functionality
    this.setupOrderSummary();
  }

  addToCart(menuItem) {
    const itemName = menuItem.querySelector("h3").textContent;
    const itemPrice = parseInt(
      menuItem.querySelector(".price").textContent.replace(/\D/g, "")
    );
    const spiceLevel = menuItem.dataset.spice;

    // Check if item already exists in cart
    const existingItem = this.cart.find((item) => item.name === itemName);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({
        name: itemName,
        price: itemPrice,
        spiceLevel: spiceLevel,
        quantity: 1,
      });
    }

    // Update UI
    this.updateOrderSummary();
    this.showCartFeedback(menuItem, itemName);
    this.saveCartToStorage();

    // Add visual feedback to button
    const addBtn = menuItem.querySelector(".add-btn");
    addBtn.classList.add("btn-success");
    addBtn.innerHTML = '<i class="fas fa-check"></i> Added!';

    setTimeout(() => {
      addBtn.classList.remove("btn-success");
      addBtn.innerHTML = '<i class="fas fa-plus"></i> Add';
    }, 1500);
  }

  showCartFeedback(menuItem, itemName) {
    // Create floating feedback
    const feedback = document.createElement("div");
    feedback.textContent = `${itemName} added! 🛒`;
    feedback.className = "cart-feedback";

    Object.assign(feedback.style, {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      background: "var(--primary-yellow)",
      color: "var(--black)",
      padding: "0.5rem 1rem",
      borderRadius: "var(--radius-md)",
      fontWeight: "600",
      fontSize: "0.9rem",
      zIndex: "1000",
      pointerEvents: "none",
      boxShadow: "var(--shadow-md)",
      animation: "cartFeedback 2s ease-out forwards",
    });

    menuItem.style.position = "relative";
    menuItem.appendChild(feedback);

    setTimeout(() => {
      if (feedback.parentNode) {
        feedback.parentNode.removeChild(feedback);
      }
    }, 2000);

    // Add CSS animation
    this.addCartFeedbackAnimation();
  }

  addCartFeedbackAnimation() {
    if (document.querySelector("#cart-feedback-styles")) return;

    const style = document.createElement("style");
    style.id = "cart-feedback-styles";
    style.textContent = `
            @keyframes cartFeedback {
                0% {
                    opacity: 0;
                    transform: translate(-50%, -50%) scale(0.5);
                }
                20% {
                    opacity: 1;
                    transform: translate(-50%, -50%) scale(1.1);
                }
                40% {
                    transform: translate(-50%, -50%) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(-50%, -80%) scale(0.8);
                }
            }
            
            .btn-success {
                background: #4CAF50 !important;
                transform: scale(1.05);
            }
        `;
    document.head.appendChild(style);
  }

  setupOrderSummary() {
    // Close button functionality
    const closeBtn = document.querySelector(".close-summary");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        this.closeOrderSummary();
      });
    }

    // Clear order functionality
    const clearBtn = document.querySelector(".order-actions .btn-secondary");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        this.clearOrder();
      });
    }
  }

  updateOrderSummary() {
    const orderSummary = document.getElementById("orderSummary");
    const orderItems = document.getElementById("orderItems");
    const orderTotal = document.getElementById("orderTotal");

    if (!orderSummary || !orderItems || !orderTotal) return;

    // Show order summary if items exist
    if (this.cart.length > 0) {
      orderSummary.style.display = "block";
      orderSummary.classList.add("bounce-in");
    }

    // Update items list
    orderItems.innerHTML = "";
    let total = 0;

    this.cart.forEach((item, index) => {
      const itemElement = this.createOrderItemElement(item, index);
      orderItems.appendChild(itemElement);
      total += item.price * item.quantity;
    });

    // Update total
    orderTotal.textContent = total;

    // Add empty state if no items
    if (this.cart.length === 0) {
      orderItems.innerHTML =
        '<p style="text-align: center; color: var(--gray-dark); padding: 1rem;">Your cart is empty! Add some spicy items! 🌶️</p>';
    }
  }

  createOrderItemElement(item, index) {
    const itemDiv = document.createElement("div");
    itemDiv.className = "order-item";
    itemDiv.innerHTML = `
            <div class="item-name">
                ${item.name}
                <small style="display: block; opacity: 0.7;">
                    ${SpicesWebsite.getSpiceEmojis(item.spiceLevel)}
                </small>
            </div>
            <div class="item-quantity">
                <button class="qty-btn" onclick="spicesMenu.decreaseQuantity(${index})">
                    <i class="fas fa-minus"></i>
                </button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="spicesMenu.increaseQuantity(${index})">
                    <i class="fas fa-plus"></i>
                </button>
            </div>
            <div class="item-total">Rs. ${item.price * item.quantity}</div>
        `;

    // Add animation
    itemDiv.style.animation = "slideInRight 0.3s ease-out";

    return itemDiv;
  }

  increaseQuantity(index) {
    if (this.cart[index]) {
      this.cart[index].quantity += 1;
      this.updateOrderSummary();
      this.saveCartToStorage();
    }
  }

  decreaseQuantity(index) {
    if (this.cart[index]) {
      if (this.cart[index].quantity > 1) {
        this.cart[index].quantity -= 1;
      } else {
        this.cart.splice(index, 1);
      }
      this.updateOrderSummary();
      this.saveCartToStorage();
    }
  }

  clearOrder() {
    // Add confirmation
    if (this.cart.length === 0) {
      this.showFilterMessage("Cart already empty cha! 🛒", "info");
      return;
    }

    const confirmed = confirm(
      "Sure clear garna chahanchu? All items remove hunchan!"
    );
    if (confirmed) {
      this.cart = [];
      this.updateOrderSummary();
      this.closeOrderSummary();
      this.saveCartToStorage();
      this.showFilterMessage("Cart cleared successfully! 🗑️", "success");
    }
  }

  closeOrderSummary() {
    const orderSummary = document.getElementById("orderSummary");
    if (orderSummary) {
      orderSummary.style.display = "none";
    }
  }

  saveCartToStorage() {
    try {
      localStorage.setItem("spices-cart", JSON.stringify(this.cart));
    } catch (e) {
      console.warn("Could not save cart to localStorage:", e);
    }
  }

  loadCartFromStorage() {
    try {
      const savedCart = localStorage.getItem("spices-cart");
      if (savedCart) {
        this.cart = JSON.parse(savedCart);
        this.updateOrderSummary();
      }
    } catch (e) {
      console.warn("Could not load cart from localStorage:", e);
      this.cart = [];
    }
  }

  setupMenuAnimations() {
    // Add hover animations to menu items
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.addEventListener("mouseenter", () => {
        const spiceLevel = parseInt(item.dataset.spice);

        // Add special effects for high spice levels
        if (spiceLevel >= 4) {
          item.classList.add("glow-effect");
          this.createSpiceParticles(item);
        }

        // Animate spice meter
        const spiceMeter = item.querySelector(".spice-meter");
        if (spiceMeter) {
          spiceMeter.classList.add("spice-meter-fill");
        }
      });

      item.addEventListener("mouseleave", () => {
        item.classList.remove("glow-effect");

        const spiceMeter = item.querySelector(".spice-meter");
        if (spiceMeter) {
          spiceMeter.classList.remove("spice-meter-fill");
        }
      });
    });

    // Add click animations
    document.querySelectorAll(".menu-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        // Don't trigger if clicking on add button
        if (e.target.closest(".add-btn")) return;

        // Add wobble effect
        item.classList.add("wobble");
        setTimeout(() => {
          item.classList.remove("wobble");
        }, 1000);
      });
    });
  }

  createSpiceParticles(item) {
    // Create temporary spice particles around the item
    const particles = ["🌶️", "🔥", "💥"];
    const rect = item.getBoundingClientRect();

    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const particle = document.createElement("div");
        particle.textContent =
          particles[Math.floor(Math.random() * particles.length)];
        particle.className = "temp-spice-particle";

        Object.assign(particle.style, {
          position: "fixed",
          left: rect.left + Math.random() * rect.width + "px",
          top: rect.top + Math.random() * rect.height + "px",
          fontSize: "1.5rem",
          pointerEvents: "none",
          zIndex: "1000",
          animation: "tempParticle 1.5s ease-out forwards",
        });

        document.body.appendChild(particle);

        setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 1500);
      }, i * 200);
    }

    // Add particle animation CSS if not exists
    this.addParticleAnimation();
  }

  addParticleAnimation() {
    if (document.querySelector("#temp-particle-styles")) return;

    const style = document.createElement("style");
    style.id = "temp-particle-styles";
    style.textContent = `
            @keyframes tempParticle {
                0% {
                    opacity: 1;
                    transform: scale(1) translateY(0);
                }
                100% {
                    opacity: 0;
                    transform: scale(0.5) translateY(-50px);
                }
            }
        `;
    document.head.appendChild(style);
  }

  showFilterMessage(message, type) {
    // Remove existing filter message
    const existingMessage = document.querySelector(".filter-message");
    if (existingMessage) {
      existingMessage.remove();
    }

    // Create new message
    const messageDiv = document.createElement("div");
    messageDiv.className = `filter-message filter-message-${type}`;
    messageDiv.textContent = message;

    Object.assign(messageDiv.style, {
      position: "fixed",
      top: "100px",
      left: "50%",
      transform: "translateX(-50%)",
      padding: "0.75rem 1.5rem",
      borderRadius: "var(--radius-lg)",
      fontWeight: "600",
      fontSize: "0.9rem",
      zIndex: "1000",
      boxShadow: "var(--shadow-md)",
      animation: "filterMessage 3s ease-out forwards",
    });

    // Type-specific styling
    if (type === "success") {
      messageDiv.style.background = "#4CAF50";
      messageDiv.style.color = "white";
    } else if (type === "error") {
      messageDiv.style.background = "var(--primary-red)";
      messageDiv.style.color = "white";
    } else {
      messageDiv.style.background = "var(--primary-yellow)";
      messageDiv.style.color = "var(--black)";
    }

    document.body.appendChild(messageDiv);

    // Auto remove
    setTimeout(() => {
      if (messageDiv.parentNode) {
        messageDiv.parentNode.removeChild(messageDiv);
      }
    }, 3000);

    // Add animation CSS
    this.addFilterMessageAnimation();
  }

  addFilterMessageAnimation() {
    if (document.querySelector("#filter-message-styles")) return;

    const style = document.createElement("style");
    style.id = "filter-message-styles";
    style.textContent = `
            @keyframes filterMessage {
                0% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
                15%, 85% {
                    opacity: 1;
                    transform: translateX(-50%) translateY(0);
                }
                100% {
                    opacity: 0;
                    transform: translateX(-50%) translateY(-20px);
                }
            }
        `;
    document.head.appendChild(style);
  }

  // Utility methods
  getCartTotal() {
    return this.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  getCartItemCount() {
    return this.cart.reduce((count, item) => count + item.quantity, 0);
  }

  getCartSummaryText() {
    const itemCount = this.getCartItemCount();
    const total = this.getCartTotal();

    if (itemCount === 0) {
      return "Cart empty cha! Add some spicy items! 🌶️";
    }

    return `${itemCount} items (Rs. ${total}) - Call gara order ko lagi! 📞`;
  }
}

// Initialize menu system when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Only initialize on menu page
  if (document.querySelector(".menu-section")) {
    window.spicesMenu = new SpicesMenu();
  }
});

// Add global functions for button clicks
window.addToOrder = function (itemName, price) {
  if (window.spicesMenu) {
    // This is a fallback method
    console.log(`Adding ${itemName} for Rs. ${price}`);
  }
};

window.closeOrderSummary = function () {
  if (window.spicesMenu) {
    window.spicesMenu.closeOrderSummary();
  }
};

window.clearOrder = function () {
  if (window.spicesMenu) {
    window.spicesMenu.clearOrder();
  }
};

// Export for use in other modules
window.SpicesMenu = SpicesMenu;

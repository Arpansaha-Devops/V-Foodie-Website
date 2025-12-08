const menuIcon = document.querySelector(".ham-menu");
const navList = document.querySelector(".navlist");
const cross = document.querySelector("#close1")

cross.addEventListener("click", ()=> {
   navList.classList.toggle("active");
})

menuIcon.addEventListener("click", () => {
  navList.classList.toggle("active");
   updateCartUI();
    updateCartCount();
    closePaymentModal();
    closeCartPanel();
});

var swiper = new Swiper(".reviews-swiper", {
  loop: true,
  autoplay: {
    delay: 3200,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".reviews-next",
    prevEl: ".reviews-prev",
  },
});

// input section --
const emailInput = document.querySelector(".input-content input");
const subscribeBtn = document.querySelector(".input-content .btn");

const popup = document.createElement("div");
popup.className = "subscribe-popup";
popup.setAttribute("role", "status");
popup.setAttribute("aria-live", "polite");
document.body.appendChild(popup);

let isSubscribed = false;
let popupTimeout = null;

function showPopup(message, type = "success", duration = 2000) {
  // remove any previous status classes
  popup.classList.remove("error", "success");

  // set message and show with the new type
  popup.innerHTML = message;
  popup.classList.add(type, "show");

  // clear existing timeout if any
  if (popupTimeout) clearTimeout(popupTimeout);

  // hide after duration and also remove the type class after transition
  popupTimeout = setTimeout(() => {
    popup.classList.remove("show");

    // wait for CSS transition to finish before removing the status class
    setTimeout(() => popup.classList.remove(type), 400);
    popupTimeout = null;
  }, duration);
}

subscribeBtn.addEventListener("click", () => {
  let email = emailInput.value.trim();
  let validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (isSubscribed) {
    showPopup("😒 Why Unsubscribe? Stay with us!", "error");
    subscribeBtn.textContent = "Subscribe";
    isSubscribed = false;
    return;
  }

  // Normal subscribe process
  if (email === "" || !validEmail.test(email)) {
    emailInput.classList.add("shake");
    showPopup("⚠ Please enter a valid email!", "error", 1500);

    setTimeout(() => {
      emailInput.classList.remove("shake");
    }, 1500);
  } else {
    showPopup("🎉 Subscribed Successfully!", "success");
    subscribeBtn.textContent = "Unsubscribe";
    isSubscribed = true;
    emailInput.value = "";
  }
});




// Sign In Functionality (Simple Alert for Demo)
document.querySelectorAll('.btn').forEach(btn => {
  if (btn.textContent.includes('Sign In')) {
    btn.addEventListener('click', () => {
      alert('Sign In functionality coming soon! For demo, assume logged in.');
    });
  }
});

// Order Now Link Scroll
document.querySelector('.btn-primary').addEventListener('click', (e) => {
  e.preventDefault();
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});

// Cart logo Functionality -
const cart = document.getElementById("cart-logo")
const cart_container = document.querySelector(".cart-tab")
const close_btn = document.querySelector(".close-btn")
const overlay = document.querySelector(".overlay")

function openCart() {
  cart_container.classList.add("cart-open")
  overlay.classList.add("active")
  document.body.classList.add("no-scroll")
}

function closeCart() {
  cart_container.classList.remove("cart-open")
  overlay.classList.remove("active")
  document.body.classList.remove("no-scroll")
}

cart.addEventListener("click", openCart)
close_btn.addEventListener("click", closeCart)

overlay.addEventListener("click", closeCart)

// Menu Items --
let menuData = [];
let cartItems = [];

// DOM SELECTORS
const menuContainer = document.querySelector(".dishes");
const cartContainer = document.querySelector(".cart-lists");
const totalAmountEl = document.querySelector(".cart-total");
const cartPanel = document.querySelector(".cart-tab");
const cartOverlay = document.querySelector(".overlay");
const cartCloseBtn = document.querySelector(".close-btn");
const checkoutBtn = document.querySelector(".checkout-btn");

// Payment Modal Selectors
const paymentModal = document.getElementById("paymentModal");
const modalClose = document.querySelector(".close");
const paymentForm = document.getElementById("paymentForm");
const cardDetails = document.getElementById("cardDetails");
const modalTotal = document.getElementById("modalTotal");

// Update Cart Count in Header
const updateCartCount = () => {
  const count = cartItems.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('.cart-count').forEach(span => {
    span.textContent = count;
  });
};

// DISPLAY MENU CARDS - Enhanced with Description (No Qty Selector)
const renderMenu = () => {
  menuContainer.innerHTML = "";
  menuData.forEach(food => {
    const menuCard = document.createElement("div");
    menuCard.classList.add("order-menu");

    menuCard.innerHTML = `
      <div class="card-images">
        <img src="${food.image}" alt="${food.name}" />
      </div>
      <h4>${food.name}</h4>
      <p class="item-desc">${food.description}</p>
      <h4 class="price">$${food.price.toFixed(2)}</h4>
      <button class="btn add-btn">Add to cart</button>
    `;

    menuContainer.appendChild(menuCard);

    const addBtn = menuCard.querySelector(".add-btn");
    addBtn.addEventListener("click", () => addItemToCart({ ...food, qty: 1 }));
  });
};

// ADD ITEM TO CART
const addItemToCart = (food) => {
  const existItem = cartItems.find(i => i.id === food.id);

  if (existItem) {
    existItem.qty += food.qty;
  } else {
    cartItems.push({ ...food, qty: food.qty });
  }

  updateCartUI();
  updateCartCount();
};

// UPDATE CART UI
const updateCartUI = () => {
  cartContainer.innerHTML = "";
  let grandTotal = 0;

  cartItems.forEach(food => {
    grandTotal += Number(food.price) * food.qty;

    const cartRow = document.createElement("div");
    cartRow.classList.add("cart-items");

    cartRow.innerHTML = `
      <div class="cart-images">
        <img src="${food.image}" alt="${food.name}" />
      </div>

      <div class="cart-info">
        <h4>${food.name}</h4>
        <h4 class="total-price">$${(food.price * food.qty).toFixed(2)}</h4>
      </div>

      <div class="cart-controls">
        <a class="minus"><i class="ri-indeterminate-circle-line"></i></a>
        <span class="quantity">${food.qty}</span>
        <a class="plus"><i class="ri-add-circle-line"></i></a>
      </div>
    `;

    // decrease qty
    cartRow.querySelector(".minus").addEventListener("click", () => {
      if (food.qty > 1) food.qty--;
      else cartItems = cartItems.filter(i => i.id !== food.id);
      updateCartUI();
      updateCartCount();
    });

    // increase qty
    cartRow.querySelector(".plus").addEventListener("click", () => {
      food.qty++;
      updateCartUI();
      updateCartCount();
    });

    cartContainer.appendChild(cartRow);
  });

  totalAmountEl.textContent = `$${grandTotal.toFixed(2)}`;
  modalTotal.textContent = `Total: $${grandTotal.toFixed(2)}`; // For modal
};

// OPEN / CLOSE CART PANEL
const openCartPanel = () => {
  cartPanel.classList.add("cart-open");
  cartOverlay.classList.add("active");
  document.body.classList.add("no-scroll");
};

const closeCartPanel = () => {
  cartPanel.classList.remove("cart-open");
  cartOverlay.classList.remove("active");
  document.body.classList.remove("no-scroll");
};

// Payment Modal Functions
const openPaymentModal = () => {
  if (cartItems.length === 0) {
    alert('Your cart is empty!');
    return;
  }
  paymentModal.style.display = 'block';
  document.body.classList.add("no-scroll");
};

const closePaymentModal = () => {
  paymentModal.style.display = 'none';
  document.body.classList.remove("no-scroll");
  paymentForm.reset();
  cardDetails.style.display = 'none';
};

// Checkout Button
checkoutBtn.addEventListener("click", openPaymentModal);

// Close Modal
modalClose.addEventListener("click", closePaymentModal);
window.addEventListener("click", (e) => {
  if (e.target === paymentModal) closePaymentModal();
});

// Payment Method Toggle
document.querySelectorAll('input[name="method"]').forEach(radio => {
  radio.addEventListener('change', (e) => {
    cardDetails.style.display = e.target.value === 'card' ? 'block' : 'none';
  });
});

// Handle Payment Submit
paymentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const method = document.querySelector('input[name="method"]:checked').value;
  let isValid = true;

  if (method === 'card') {
    const cardNum = document.querySelector('#cardDetails input[placeholder*="Card Number"]').value;
    const expiry = document.querySelector('#cardDetails input[placeholder*="Expiry"]').value;
    const cvv = document.querySelector('#cardDetails input[placeholder*="CVV"]').value;
    if (!cardNum || cardNum.length < 16 || !expiry || !cvv || cvv.length !== 3) {
      isValid = false;
      alert('Please enter valid card details.');
    }
  }

  if (isValid) {
    // Show Success Popup
    popup.innerHTML = "🎉 Payment Successful! Your order is on the way.";
    popup.classList.add("success", "show", "payment-success");
    setTimeout(() => popup.classList.remove("show"), 3000);

    // Clear Cart and Close Everything
    cartItems = [];
    updateCartUI();
    updateCartCount();
    closePaymentModal();
    closeCartPanel();
  }
});

// CLOSE EVENTS
cartCloseBtn.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

// FETCH MENU
const loadMenu = () => {
  fetch("product.json")
    .then(res => res.json())
    .then(data => {
      menuData = data;
      renderMenu();
    })
    .catch(err => console.error('Error loading menu:', err));
};

loadMenu();

// LAZY LOADING ANIMATIONS --

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Stop observing once visible for better performance
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Function to observe elements for lazy loading
function initLazyLoad() {
  // Observe service cards
  document.querySelectorAll('.service-cards').forEach(card => {
    card.classList.add('lazy-load');
    observer.observe(card);
  });

  // Observe menu items
  document.querySelectorAll('.order-menu').forEach(item => {
    item.classList.add('lazy-load');
    observer.observe(item);
  });

 
  document.querySelectorAll('.slide-card').forEach(slide => {
    slide.classList.add('lazy-load');
    observer.observe(slide);
  });

  // Observe footer boxes
  document.querySelectorAll('.footer-box').forEach(box => {
    box.classList.add('lazy-load');
    observer.observe(box);
  });

  // Observe app section
  const appContainer = document.querySelector('.app-container');
  if (appContainer) {
    appContainer.classList.add('lazy-load');
    observer.observe(appContainer);
  }

  // Observe subscribe section
  const subscribeWrapper = document.querySelector('.subscribe-wrapper');
  if (subscribeWrapper) {
    subscribeWrapper.classList.add('lazy-load');
    observer.observe(subscribeWrapper);
  }
}

// Initialize lazy loading after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initLazyLoad();
});


const originalRenderMenu = renderMenu;
renderMenu = function() {
  originalRenderMenu();

  setTimeout(() => {
    document.querySelectorAll('.order-menu').forEach(item => {
      item.classList.add('lazy-load');
      observer.observe(item);
    });
  }, 100);
};


// Make cart icon in hamburger menu functional
document.addEventListener('DOMContentLoaded', () => {
  // Get cart icon inside popup container (hamburger menu)
  const popupCart = document.querySelector('.popup-container .cart');
  
  if (popupCart) {
    popupCart.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      // Close hamburger menu first
      navList.classList.remove('active');
      
      // Open cart panel after a short delay to ensure smooth transition
      setTimeout(() => {
        openCart();
      }, 300);
    });
  }
});

// ============ PERFORMANCE OPTIMIZATIONS ============
// Debounce scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (scrollTimeout) {
    window.cancelAnimationFrame(scrollTimeout);
  }
  scrollTimeout = window.requestAnimationFrame(() => {
    // Scroll handling here if needed
  });
}, { passive: true });

// Optimize images with lazy loading attribute
document.addEventListener('DOMContentLoaded', () => {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    if (!img.hasAttribute('loading')) {
      img.setAttribute('loading', 'lazy');
    }
  });
});



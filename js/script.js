
(function () {
  'use strict';

  /* 
     1. Product Data (INR pricing, .png images)
      */
  const products = [
    { id: 1, name: 'Arduino Uno R3 Compatible Board', category: 'Microcontrollers', price: 579, badge: 'Most ordered', featured: true, image: 'images/products/arduino.png', description: 'Affordable ATmega328P board for robotics, sensors, and fast prototyping. USB cable included.' },
    { id: 2, name: 'ESP32 Dev Board (WiFi + Bluetooth)', category: 'Microcontrollers', price: 415, badge: 'Hot', image: 'images/products/esp32.png', description: 'Dual-core WiFi + BLE microcontroller with 30+ GPIO pins. Perfect for IoT and robotics.' },
    { id: 3, name: 'Raspberry Pi 4 Compatible Board (4GB)', category: 'Microcontrollers', price: 12000, badge: '', image: 'images/products/raspberrypi.png', description: 'Single-board computer for vision, automation, and edge computing projects.' },
    { id: 4, name: 'HC-SR04 Ultrasonic Sensor', category: 'Sensors', price: 149, badge: 'Under ₹200', image: 'images/products/ultrasonic.png', description: 'Distance sensor for obstacle avoidance and robotics navigation. Range: 2cm–400cm.' },
    { id: 5, name: 'MPU6050 IMU Module', category: 'Sensors', price: 249, badge: '', image: 'images/products/mpu6050.png', description: '6-axis accelerometer + gyroscope module for motion tracking and balancing robots.' },
    { id: 6, name: 'DHT11 Temperature & Humidity Sensor', category: 'Sensors', price: 125, badge: 'Under ₹200', image: 'images/products/dht11.png', description: 'Digital temperature and humidity sensor for environmental monitoring projects.' },
    { id: 7, name: 'SG90 Micro Servo Motor', category: 'Motors & Servos', price: 205, badge: 'Best Seller', image: 'images/products/servo.png', description: 'Lightweight 9g servo for robot arms, grippers, and small mechanisms.' },
    { id: 8, name: 'NEMA 17 Stepper Motor', category: 'Motors & Servos', price: 829, badge: '', image: 'images/products/stepper.png', description: 'High-torque stepper motor for 3D printers, CNC machines, and precision robotics.' },
    { id: 9, name: 'L298N Motor Driver Module', category: 'Motors & Servos', price: 289, badge: '', image: 'images/products/l298n.png', description: 'Dual H-bridge motor driver for controlling DC and stepper motors with microcontrollers.' },
    { id: 10, name: 'Line Follower Robot Kit', category: 'Robotics Kits', price: 1249, badge: 'Sale', image: 'images/products/line-follower.png', description: 'Complete beginner kit with chassis, sensors, motors, and guide. No soldering required.' },
    { id: 11, name: 'Obstacle Avoidance Car Kit', category: 'Robotics Kits', price: 1579, badge: '', image: 'images/products/obstacle-car.png', description: 'Smart car kit with ultrasonic sensor and microcontroller for autonomous navigation.' },
    { id: 12, name: 'Jumper Wire Set (120 pcs)', category: 'Cables & Connectors', price: 107, badge: 'Under ₹200', image: 'images/products/jumper.png', description: 'Dupont jumper wires in male-male, male-female, and female-female configurations.' },
    { id: 13, name: 'LM2596 Buck Converter Module', category: 'Power', price: 165, badge: 'Under ₹200', image: 'images/products/buck.png', description: 'Adjustable step-down voltage regulator for powering your robotics projects safely.' },
    { id: 14, name: 'Digital Multimeter', category: 'Tools', price: 749, badge: 'Best Seller', image: 'images/products/multimeter.png', description: 'Compact multimeter for voltage, current, and resistance testing in electronics work.' },
    { id: 15, name: 'Breadboard (830 Tie Points)', category: 'Tools', price: 99, badge: 'Under ₹200', image: 'images/products/breadboard.png', description: 'Solderless breadboard for rapid prototyping of circuits and microcontroller projects.' }
  ];

  /* 
     2. Blog Data — Trending Guides & Bench Fixes
        pillars: starter | iot | troubleshoot
     */
  const blogPosts = [
    { id: 1, title: 'Build Your First Obstacle-Avoiding Robot Car (2WD & 4WD Wiring Guide)', category: 'Robotics', skill: 'Beginner', pillar: 'starter', trendingRank: 1, buildTime: '45 min', partsCost: 1890, skuCount: 6, tags: ['Arduino Uno', 'L298N', 'HC-SR04', 'SG90'], image: 'images/blog/obstacle-car-guide.png', excerpt: 'Step-by-step assembly, servo-panning ultrasonic scan logic, and battery wiring for school exhibitions.', relatedProducts: [1, 9, 4, 7, 11, 12] },
    { id: 2, title: 'Arduino Uno First-Hour Lab: Breadboard Basics, LEDs, and Ultrasonic Radar', category: 'Starter', skill: 'Beginner', pillar: 'starter', trendingRank: null, buildTime: '30 min', partsCost: 820, skuCount: 4, tags: ['Arduino Uno', 'Breadboard', 'HC-SR04'], image: 'images/blog/arduino-first-hour.png', excerpt: 'Zero-soldering starter circuit combining a classic breadboard layout with an ultrasonic distance visualizer.', relatedProducts: [1, 15, 12, 4] },
    { id: 3, title: 'Reading Temperature & Humidity Safely with DHT11 on Arduino and ESP-32', category: 'Sensors', skill: 'Beginner', pillar: 'starter', trendingRank: null, buildTime: '20 min', partsCost: 700, skuCount: 5, tags: ['DHT11', 'Arduino Uno', 'ESP-32'], image: 'images/blog/dht11-guide.png', excerpt: 'Pull-up resistor wiring, library setup, and serial plotting for beginner environment monitors.', relatedProducts: [6, 1, 2, 15, 12] },
    { id: 4, title: 'Servo vs. Stepper 101: Picking the Right Actuator for Student Robotics', category: 'Actuators', skill: 'Beginner', pillar: 'starter', trendingRank: null, buildTime: '15 min read', partsCost: 1250, skuCount: 4, tags: ['SG90', 'Stepper', 'L298N'], image: 'images/blog/servo-vs-stepper.png', excerpt: 'Visual explanation of angle control (SG90) versus step precision and torque (stepper).', relatedProducts: [7, 8, 9, 1] },
    { id: 5, title: 'ESP-32 Gesture-Controlled Car Using ESP-NOW and MPU-6050', category: 'IoT', skill: 'Intermediate', pillar: 'iot', trendingRank: 2, buildTime: '90 min', partsCost: 2340, skuCount: 4, tags: ['ESP-32', 'MPU-6050', 'L298N'], image: 'images/blog/esp-now-car.png', excerpt: 'Low-latency peer-to-peer wireless control without a Wi-Fi router.', relatedProducts: [2, 5, 9, 11] },
    { id: 6, title: 'Smart Home Alert Node: Local Motion/Distance & Climate Telemetry via Home Assistant', category: 'IoT', skill: 'Intermediate', pillar: 'iot', trendingRank: 4, buildTime: '60 min', partsCost: 980, skuCount: 4, tags: ['ESP-32', 'DHT11', 'HC-SR04', 'LM2596'], image: 'images/blog/smart-home-node.png', excerpt: 'ESPHome/MQTT integration monitoring tank levels or room climate from a regulated 5V rail.', relatedProducts: [2, 6, 4, 13] },
    { id: 7, title: 'Raspberry Pi 4 Local Automation Hub & Offline Voice/Radio Assistant', category: 'Edge', skill: 'Intermediate', pillar: 'iot', trendingRank: null, buildTime: '120 min', partsCost: 12331, skuCount: 4, tags: ['Raspberry Pi 4', 'DHT11', 'Breadboard'], image: 'images/blog/pi4-hub.png', excerpt: 'Privacy-first local server integrating home sensors and offline voice commands.', relatedProducts: [3, 15, 12, 6] },
    { id: 8, title: 'Dual-Power Robotics Architecture: Isolating 5V Logic from 12V Motors', category: 'Power', skill: 'Intermediate', pillar: 'iot', trendingRank: null, buildTime: '40 min', partsCost: 1650, skuCount: 5, tags: ['LM2596', 'L298N', 'Arduino Uno'], image: 'images/blog/dual-power.png', excerpt: 'Eliminating brownout resets by powering motors and MCUs cleanly from a shared battery pack.', relatedProducts: [13, 9, 1, 2, 11] },
    { id: 9, title: 'Why Your L298N Overheats (and Drops 2V+ of Battery Voltage) — Plus When to Upgrade', category: 'Bench Fix', skill: 'Advanced', pillar: 'troubleshoot', trendingRank: 3, buildTime: '10 min', partsCost: 1040, skuCount: 3, tags: ['L298N', 'Multimeter', 'Robot Car'], image: 'images/blog/l298n-heat.png', excerpt: 'The L298N drops 1.8V–2.5V as waste heat. Measure it, then compare against modern DMOS FET drivers.', relatedProducts: [9, 11, 14] },
    { id: 10, title: 'Safe HC-SR04 Wiring for ESP-32: Why 5V ECHO Pins Destroy 3.3V GPIOs', category: 'Bench Fix', skill: 'Intermediate', pillar: 'troubleshoot', trendingRank: null, buildTime: '10 min', partsCost: 420, skuCount: 4, tags: ['HC-SR04', 'ESP-32', 'Breadboard'], image: 'images/blog/hc-sr04-esp32.png', excerpt: 'The mandatory 5V-to-3.3V divider on ECHO, the 15° acoustic cone, and native 3.3V ToF alternatives.', relatedProducts: [4, 2, 15, 12] },
    { id: 11, title: 'Calibrating an LM2596 Buck Converter Before Connecting Your ESP-32 or Pi 4', category: 'Bench Fix', skill: 'Intermediate', pillar: 'troubleshoot', trendingRank: null, buildTime: '15 min', partsCost: 12914, skuCount: 3, tags: ['LM2596', 'Multimeter', 'Raspberry Pi 4'], image: 'images/blog/lm2596-calibration.png', excerpt: 'Verify output voltage with a multimeter first — and learn why 150 kHz clones ripple more than 1.5 MHz modules.', relatedProducts: [13, 14, 3] },
    { id: 12, title: 'MPU-6050 Drift Fix & I2C Bus Debugging (Pull-Ups and Address Collisions)', category: 'Bench Fix', skill: 'Advanced', pillar: 'troubleshoot', trendingRank: null, buildTime: '20 min', partsCost: 580, skuCount: 4, tags: ['MPU-6050', 'ESP-32', 'I2C'], image: 'images/blog/mpu6050-drift.png', excerpt: 'Diagnosing stacked I2C pull-ups, resolving slave address conflicts, and calibrating gyro bias.', relatedProducts: [5, 2, 1, 12] }
  ];

  /*
     3. State
      */
  const state = {
    cart: [],
    activeFilter: 'all',
    searchQuery: '',
    blogFilter: 'all',
    blogBookmarks: [],
    activeBlogId: null,
    lastFocusedElement: null
  };

  let lastCartCount = 0;

  /* 
     4. Utility Helpers
      */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const formatPrice = (value) =>
    `₹${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  const getProductById = (id) => products.find((p) => p.id === id);

  const debounce = (fn, delay = 200) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');

  const placeholderSVG = (label = 'Image') => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1c2438"/>
            <stop offset="100%" stop-color="#151c2e"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#g)"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle"
              fill="#6b7891" font-family="Inter, sans-serif" font-size="18">
          ${label}
        </text>
      </svg>
    `.trim();
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  /* 
     5. DOM References
      */
  const els = {
    header: $('#siteHeader'),
    menuToggle: $('#menuToggle'),
    mainNav: $('#mainNav'),
    navLinks: $$('.nav-link'),
    searchToggle: $('#searchToggle'),
    searchBar: $('#searchBar'),
    searchInput: $('#searchInput'),
    searchSubmit: $('#searchSubmit'),
    cartToggle: $('#cartToggle'),
    cartDrawer: $('#cartDrawer'),
    cartClose: $('#cartClose'),
    cartOverlay: $('#cartOverlay'),
    cartCount: $('#cartCount'),
    cartItems: $('#cartItems'),
    cartEmpty: $('#cartEmpty'),
    cartTotal: $('#cartTotal'),
    cartContinue: $('#cartContinue'),
    checkoutBtn: $('#checkoutBtn'),
    productGrid: $('#productGrid'),
    emptyState: $('#emptyState'),
    filterButtons: $$('#filterBar .filter-btn'),
    categoryCards: $$('.category-card'),
    trendingViewAll: $('#trendingViewAll'),
    quickViewModal: $('#quickViewModal'),
    modalOverlay: $('#modalOverlay'),
    modalClose: $('#modalClose'),
    modalImage: $('#modalImage'),
    modalCategory: $('#modalCategory'),
    modalTitle: $('#modalTitle'),
    modalPrice: $('#modalPrice'),
    modalDescription: $('#modalDescription'),
    modalAddToCart: $('#modalAddToCart'),
    newsletterForm: $('#newsletterForm'),
    newsletterEmail: $('#newsletterEmail'),
    newsletterMessage: $('#newsletterMessage'),
    timerDays: $('#timerDays'),
    timerHours: $('#timerHours'),
    timerMinutes: $('#timerMinutes'),
    timerSeconds: $('#timerSeconds'),
    currentYear: $('#currentYear'),
    blogGrid: $('#blogGrid'),
    blogEmptyState: $('#blogEmptyState'),
    blogFilterButtons: $$('[data-blog-filter]'),
    blogModal: $('#blogModal'),
    blogModalOverlay: $('#blogModalOverlay'),
    blogModalClose: $('#blogModalClose'),
    blogModalMeta: $('#blogModalMeta'),
    blogModalTitle: $('#blogModalTitle'),
    blogModalDescription: $('#blogModalDescription'),
    blogBomList: $('#blogBomList'),
    blogAddAll: $('#blogAddAll')
  };

  /*
     6. Persistence
      */
  const STORAGE_KEYS = { cart: 'robodeal_cart', bookmarks: 'robodeal_bookmarks' };

  const safeParse = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveCart = () => {
    try { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart)); } catch {}
  };

  const saveBookmarks = () => {
    try { localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(state.blogBookmarks)); } catch {}
  };

  const loadPersistedState = () => {
    const cart = safeParse(STORAGE_KEYS.cart, []);
    if (Array.isArray(cart)) {
      state.cart = cart.filter((item) => item && getProductById(item.id) && item.qty > 0);
    }
    const bookmarks = safeParse(STORAGE_KEYS.bookmarks, []);
    if (Array.isArray(bookmarks)) {
      state.blogBookmarks = bookmarks.filter((id) => blogPosts.some((p) => p.id === id));
    }
  };

  /* 
     7. Image helpers
      */
  const wireImage = (img, fallbackLabel) => {
    if (!img) return;
    const markLoaded = () => img.classList.add('loaded');
    const handleError = () => {
      img.src = placeholderSVG(fallbackLabel);
      markLoaded();
    };

    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', handleError, { once: true });

    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    }
  };

  const loadModalImage = (img, src, alt, fallbackLabel) => {
    img.classList.remove('loaded');
    img.alt = alt;
    img.onload = () => img.classList.add('loaded');
    img.onerror = () => {
      img.src = placeholderSVG(fallbackLabel);
      img.classList.add('loaded');
    };
    img.src = src;
  };

  /* 
     8. Sticky Header
      */
  const initStickyHeader = () => {
    const onScroll = () => {
      els.header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  /* 
     9. Mobile Navigation
      */
  const initMobileNav = () => {
    const closeNav = () => {
      els.mainNav.classList.remove('open');
      els.menuToggle.setAttribute('aria-expanded', 'false');
    };

    const toggleNav = () => {
      const isOpen = els.mainNav.classList.toggle('open');
      els.menuToggle.setAttribute('aria-expanded', String(isOpen));
    };

    els.menuToggle.addEventListener('click', toggleNav);

    els.navLinks.forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('click', (e) => {
      if (!els.mainNav.classList.contains('open')) return;
      const isInsideNav = els.mainNav.contains(e.target);
      const isMenuToggle = els.menuToggle.contains(e.target);
      if (!isInsideNav && !isMenuToggle) closeNav();
    });

    window.addEventListener('resize', debounce(() => {
      if (window.innerWidth >= 900) closeNav();
    }, 150));
  };

  /* 
     10. Search
      */
  const initSearchToggle = () => {
    els.searchToggle.addEventListener('click', () => {
      const isHidden = els.searchBar.hasAttribute('hidden');
      if (isHidden) {
        els.searchBar.removeAttribute('hidden');
        els.searchToggle.setAttribute('aria-expanded', 'true');
        els.searchInput.focus();
      } else {
        els.searchBar.setAttribute('hidden', '');
        els.searchToggle.setAttribute('aria-expanded', 'false');
        if (state.searchQuery) {
          state.searchQuery = '';
          els.searchInput.value = '';
          renderProducts();
        }
      }
    });

    const handleSearch = () => {
      state.searchQuery = els.searchInput.value.trim();
      renderProducts();
      const productsSection = $('#products');
      if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    els.searchSubmit.addEventListener('click', handleSearch);

    els.searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSearch();
      }
    });

    els.searchInput.addEventListener('input', debounce(() => {
      state.searchQuery = els.searchInput.value.trim();
      renderProducts();
    }, 250));
  };

  /* 
     11. Products & Filtering
      */
  const getFilteredProducts = () => {
    const query = state.searchQuery.toLowerCase();
    return products.filter((product) => {
      const matchesFilter = state.activeFilter === 'all' || product.category === state.activeFilter;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesFilter && matchesSearch;
    });
  };

  const createProductCard = (product) => {
    const card = document.createElement('article');
    card.className = 'product-card' + (product.featured ? ' featured' : '');
    card.dataset.id = product.id;

    card.innerHTML = `
      <div class="product-media">
        ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ''}
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" width="400" height="300" />
      </div>
      <div class="product-body">
        <p class="product-category">${escapeHtml(product.category)}</p>
        <h3 class="product-name">${escapeHtml(product.name)}</h3>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <p class="product-price">${formatPrice(product.price)}</p>
        <div class="product-actions">
          <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
          <button class="btn btn-outline quick-view-btn" data-id="${product.id}">Quick View</button>
        </div>
      </div>
    `;

    wireImage(card.querySelector('img'), product.name);
    return card;
  };

  const renderProducts = () => {
    const filtered = getFilteredProducts();
    els.productGrid.innerHTML = '';

    if (filtered.length === 0) {
      els.emptyState.removeAttribute('hidden');
      return;
    }

    els.emptyState.setAttribute('hidden', '');

    const fragment = document.createDocumentFragment();
    filtered.forEach((product) => fragment.appendChild(createProductCard(product)));
    els.productGrid.appendChild(fragment);
  };

  const initFiltering = () => {
    els.filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        els.filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.activeFilter = btn.dataset.filter;
        renderProducts();
      });
    });
  };

  /* 
     12. Category Cards
     */
  const initCategoryCards = () => {
    els.categoryCards.forEach((card) => {
      card.addEventListener('click', (e) => {
        const category = card.dataset.category;
        if (!category) return;
        const matchingBtn = els.filterButtons.find((b) => b.dataset.filter === category);
        if (matchingBtn) {
          e.preventDefault();
          matchingBtn.click();
          const productsSection = $('#products');
          if (productsSection) {
            productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });
  };

  /* 
     13. Overlay / Focus / Scroll-lock helpers
     */
  const anyOverlayOpen = () =>
    els.cartDrawer.classList.contains('open') ||
    !els.quickViewModal.hasAttribute('hidden') ||
    !els.blogModal.hasAttribute('hidden');

  const syncScrollLock = () => {
    document.body.classList.toggle('no-scroll', anyOverlayOpen());
  };

  const restoreFocus = () => {
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  };

  /* 
     14. Cart Logic
     */
  const getCartItemCount = () => state.cart.reduce((sum, item) => sum + item.qty, 0);

  const getCartTotal = () =>
    state.cart.reduce((sum, item) => {
      const product = getProductById(item.id);
      return product ? sum + product.price * item.qty : sum;
    }, 0);

  const updateCartCount = () => {
    const count = getCartItemCount();
    els.cartCount.textContent = count;
    if (count !== lastCartCount) {
      els.cartCount.classList.remove('bump');
      void els.cartCount.offsetWidth;
      els.cartCount.classList.add('bump');
      lastCartCount = count;
    }
  };

  const addToCart = (id, qty = 1, { render = true } = {}) => {
    const product = getProductById(id);
    if (!product) return;
    const existing = state.cart.find((item) => item.id === id);
    if (existing) existing.qty += qty;
    else state.cart.push({ id, qty });
    if (render) {
      updateCartCount();
      renderCart();
      saveCart();
    }
  };

  const updateQty = (id, delta) => {
    const item = state.cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((i) => i.id !== id);
    updateCartCount();
    renderCart();
    saveCart();
  };

  const removeFromCart = (id) => {
    state.cart = state.cart.filter((i) => i.id !== id);
    updateCartCount();
    renderCart();
    saveCart();
  };

  const renderCart = () => {
    els.cartItems.innerHTML = '';

    if (state.cart.length === 0) {
      els.cartEmpty.removeAttribute('hidden');
      els.cartItems.setAttribute('hidden', '');
    } else {
      els.cartEmpty.setAttribute('hidden', '');
      els.cartItems.removeAttribute('hidden');

      const fragment = document.createDocumentFragment();

      state.cart.forEach((item) => {
        const product = getProductById(item.id);
        if (!product) return;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.dataset.id = item.id;

        row.innerHTML = `
          <img class="cart-item-img" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" width="64" height="64" />
          <div class="cart-item-info">
            <p class="cart-item-name">${escapeHtml(product.name)}</p>
            <p class="cart-item-price">${formatPrice(product.price)}</p>
            <div class="cart-item-controls">
              <button class="qty-btn qty-decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button class="qty-btn qty-increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="cart-item-remove" data-id="${item.id}">Remove</button>
        `;

        wireImage(row.querySelector('.cart-item-img'), product.name);
        fragment.appendChild(row);
      });

      els.cartItems.appendChild(fragment);
    }

    els.cartTotal.textContent = formatPrice(getCartTotal());
  };

  const openCart = () => {
    state.lastFocusedElement = document.activeElement;
    els.cartDrawer.classList.add('open');
    els.cartDrawer.setAttribute('aria-hidden', 'false');
    els.cartOverlay.removeAttribute('hidden');
    syncScrollLock();
    els.cartClose.focus();
  };

  const closeCart = (restoreFocusAfter = true) => {
    els.cartDrawer.classList.remove('open');
    els.cartDrawer.setAttribute('aria-hidden', 'true');
    els.cartOverlay.setAttribute('hidden', '');
    syncScrollLock();
    if (restoreFocusAfter) restoreFocus();
  };

  const initCart = () => {
    els.cartToggle.addEventListener('click', openCart);
    els.cartClose.addEventListener('click', () => closeCart(true));
    els.cartOverlay.addEventListener('click', () => closeCart(true));

    els.cartContinue.addEventListener('click', () => {
      closeCart(false);
    });

    els.cartItems.addEventListener('click', (e) => {
      const dec = e.target.closest('.qty-decrease');
      const inc = e.target.closest('.qty-increase');
      const rem = e.target.closest('.cart-item-remove');
      if (dec) updateQty(Number(dec.dataset.id), -1);
      else if (inc) updateQty(Number(inc.dataset.id), 1);
      else if (rem) removeFromCart(Number(rem.dataset.id));
    });

    els.checkoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const original = els.checkoutBtn.textContent;
      els.checkoutBtn.disabled = true;
      els.checkoutBtn.textContent = "Thanks! We'll email a payment link.";
      setTimeout(() => {
        els.checkoutBtn.textContent = original;
        els.checkoutBtn.disabled = false;
      }, 2400);
    });
  };

  /* 
     15. Quick View Modal
     */
  const openQuickView = (id) => {
    const product = getProductById(id);
    if (!product) return;

    state.lastFocusedElement = document.activeElement;

    els.modalCategory.textContent = product.category;
    els.modalTitle.textContent = product.name;
    els.modalPrice.textContent = formatPrice(product.price);
    els.modalDescription.textContent = product.description;
    els.modalAddToCart.dataset.id = product.id;

    loadModalImage(els.modalImage, product.image, product.name, product.name);

    els.quickViewModal.removeAttribute('hidden');
    els.modalOverlay.removeAttribute('hidden');
    syncScrollLock();
    els.modalClose.focus();
  };

  const closeQuickView = () => {
    els.quickViewModal.setAttribute('hidden', '');
    els.modalOverlay.setAttribute('hidden', '');
    syncScrollLock();
    restoreFocus();
  };

  const initQuickView = () => {
    els.modalClose.addEventListener('click', closeQuickView);
    els.modalOverlay.addEventListener('click', closeQuickView);

    els.modalAddToCart.addEventListener('click', () => {
      const id = Number(els.modalAddToCart.dataset.id);
      if (!id) return;
      addToCart(id, 1);
      const original = els.modalAddToCart.textContent;
      els.modalAddToCart.textContent = 'Added ✓';
      els.modalAddToCart.disabled = true;
      setTimeout(() => {
        els.modalAddToCart.textContent = original;
        els.modalAddToCart.disabled = false;
      }, 1200);
    });

    els.productGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.add-to-cart-btn');
      const viewBtn = e.target.closest('.quick-view-btn');
      if (addBtn) addToCart(Number(addBtn.dataset.id), 1);
      else if (viewBtn) openQuickView(Number(viewBtn.dataset.id));
    });
  };

  /* 
     16. Newsletter
      */
  const initNewsletter = () => {
    if (!els.newsletterForm) return;
    els.newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = els.newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      els.newsletterEmail.classList.toggle('invalid', !valid);
      els.newsletterMessage.classList.remove('success', 'error');
      if (!valid) {
        els.newsletterMessage.textContent = 'Please enter a valid email address.';
        els.newsletterMessage.classList.add('error');
        return;
      }
      els.newsletterMessage.textContent = "You're in! Check your inbox for deal alerts.";
      els.newsletterMessage.classList.add('success');
      els.newsletterEmail.value = '';
    });
  };

  /* 
     17. Countdown Timer (end of current month)
      */
  const initCountdown = () => {
    if (!els.timerDays) return;

    const now = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const update = () => {
      const diff = endOfMonth - new Date();
      if (diff <= 0) {
        els.timerDays.textContent = '00';
        els.timerHours.textContent = '00';
        els.timerMinutes.textContent = '00';
        els.timerSeconds.textContent = '00';
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      els.timerDays.textContent = String(days).padStart(2, '0');
      els.timerHours.textContent = String(hours).padStart(2, '0');
      els.timerMinutes.textContent = String(minutes).padStart(2, '0');
      els.timerSeconds.textContent = String(seconds).padStart(2, '0');
    };

    update();
    setInterval(update, 1000);
  };

  /* ---------------------------------------------------------
     18. Footer Year & Trending CTA
     --------------------------------------------------------- */
  const initFooterYear = () => {
    if (els.currentYear) els.currentYear.textContent = String(new Date().getFullYear());
  };

  const initTrendingViewAll = () => {
    if (!els.trendingViewAll) return;
    els.trendingViewAll.addEventListener('click', () => {
      const productsSection = $('#products');
      if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  /* 
     19. Static images (trending + hero) fallback wiring
      */
  const initStaticImages = () => {
    $$('.trending-card img').forEach((img) => wireImage(img, img.alt || 'Product'));
  };

  /* 
     20. Blog / Guides
    */
  const getFilteredBlogPosts = () => {
    const filter = state.blogFilter;
    return blogPosts.filter((post) => {
      if (filter === 'all') return true;
      if (filter === 'trending') return post.trendingRank !== null;
      return post.pillar === filter;
    });
  };

  const createBlogCard = (post) => {
    const card = document.createElement('article');
    card.className = 'blog-card';
    card.dataset.id = post.id;

    const isSaved = state.blogBookmarks.includes(post.id);
    const trendingBadge = post.trendingRank
      ? `<span class="blog-badge trending">🔥 #${post.trendingRank} Trending</span>`
      : '';
    const skillClass = `skill-${post.skill.toLowerCase()}`;

    card.innerHTML = `
      <div class="blog-media">
        <div class="blog-badges">
          ${trendingBadge}
          <span class="blog-badge ${skillClass}">${escapeHtml(post.skill)}</span>
        </div>
        <img src="${escapeHtml(post.image)}" alt="${escapeHtml(post.title)}" loading="lazy" decoding="async" width="400" height="225" />
      </div>
      <div class="blog-body">
        <p class="product-category">${escapeHtml(post.category)}</p>
        <h3 class="blog-title">${escapeHtml(post.title)}</h3>
        <div class="blog-specs">
          <span>⏱ ${escapeHtml(post.buildTime)}</span>
          <span>~${formatPrice(post.partsCost)}</span>
          <span>${post.skuCount} parts</span>
        </div>
        <p class="blog-excerpt">${escapeHtml(post.excerpt)}</p>
        <div class="blog-tags">
          ${post.tags.map((t) => `<span class="blog-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="blog-actions">
          <button class="btn btn-primary blog-read-btn" data-id="${post.id}">View BOM &amp; Build</button>
          <button class="blog-bookmark ${isSaved ? 'saved' : ''}" data-id="${post.id}" aria-label="Save guide" aria-pressed="${isSaved}">
            <svg class="icon" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 4h12v17l-6-4-6 4V4z"/></svg>
          </button>
        </div>
      </div>
    `;

    wireImage(card.querySelector('.blog-media img'), post.title);
    return card;
  };

  const renderBlog = () => {
    const filtered = getFilteredBlogPosts();
    els.blogGrid.innerHTML = '';

    if (filtered.length === 0) {
      els.blogEmptyState.removeAttribute('hidden');
      return;
    }
    els.blogEmptyState.setAttribute('hidden', '');

    const fragment = document.createDocumentFragment();
    filtered.forEach((post) => fragment.appendChild(createBlogCard(post)));
    els.blogGrid.appendChild(fragment);
  };

  const toggleBookmark = (id) => {
    const idx = state.blogBookmarks.indexOf(id);
    if (idx > -1) state.blogBookmarks.splice(idx, 1);
    else state.blogBookmarks.push(id);
    saveBookmarks();
    renderBlog();
  };

  const initBlog = () => {
    els.blogFilterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        els.blogFilterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.blogFilter = btn.dataset.blogFilter;
        renderBlog();
      });
    });

    els.blogGrid.addEventListener('click', (e) => {
      const readBtn = e.target.closest('.blog-read-btn');
      const bookmarkBtn = e.target.closest('.blog-bookmark');

      if (readBtn) {
        openBlogModal(Number(readBtn.dataset.id));
      } else if (bookmarkBtn) {
        toggleBookmark(Number(bookmarkBtn.dataset.id));
      }
    });
  };

  /* 
     21. Blog Modal — Bill of Materials
      */
  const openBlogModal = (id) => {
    const post = blogPosts.find((p) => p.id === id);
    if (!post) return;

    state.activeBlogId = id;
    state.lastFocusedElement = document.activeElement;

    els.blogModalTitle.textContent = post.title;
    els.blogModalDescription.textContent = post.excerpt;

    const skillClass = `skill-${post.skill.toLowerCase()}`;
    els.blogModalMeta.innerHTML = `
      <span class="blog-badge">${escapeHtml(post.category)}</span>
      <span class="blog-badge ${skillClass}">${escapeHtml(post.skill)}</span>
      <span class="blog-badge">⏱ ${escapeHtml(post.buildTime)}</span>
      <span class="blog-badge">~${formatPrice(post.partsCost)}</span>
    `;

    els.blogBomList.innerHTML = '';
    const fragment = document.createDocumentFragment();

    post.relatedProducts.forEach((productId) => {
      const product = getProductById(productId);
      if (!product) return;

      const li = document.createElement('li');
      li.className = 'blog-bom-item';
      li.innerHTML = `
        <img class="blog-bom-thumb" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" width="48" height="48" />
        <div class="blog-bom-info">
          <p class="blog-bom-name">${escapeHtml(product.name)}</p>
          <p class="blog-bom-price">${formatPrice(product.price)}</p>
        </div>
        <button class="btn btn-primary btn-sm blog-bom-add" data-id="${product.id}">Add</button>
      `;
      wireImage(li.querySelector('.blog-bom-thumb'), product.name);
      fragment.appendChild(li);
    });

    els.blogBomList.appendChild(fragment);

    const totalCost = post.relatedProducts.reduce((sum, pid) => {
      const p = getProductById(pid);
      return p ? sum + p.price : sum;
    }, 0);
    els.blogAddAll.textContent = `Add All (${formatPrice(totalCost)})`;
    els.blogAddAll.disabled = false;

    els.blogModal.removeAttribute('hidden');
    els.blogModalOverlay.removeAttribute('hidden');
    syncScrollLock();
    els.blogModalClose.focus();
  };

  const closeBlogModal = () => {
    els.blogModal.setAttribute('hidden', '');
    els.blogModalOverlay.setAttribute('hidden', '');
    state.activeBlogId = null;
    syncScrollLock();
    restoreFocus();
  };

  const initBlogModal = () => {
    els.blogModalClose.addEventListener('click', closeBlogModal);
    els.blogModalOverlay.addEventListener('click', closeBlogModal);

    els.blogBomList.addEventListener('click', (e) => {
      const addBtn = e.target.closest('.blog-bom-add');
      if (!addBtn) return;
      addToCart(Number(addBtn.dataset.id), 1);
      const original = addBtn.textContent;
      addBtn.textContent = 'Added ✓';
      addBtn.disabled = true;
      setTimeout(() => {
        addBtn.textContent = original;
        addBtn.disabled = false;
      }, 1500);
    });

    els.blogAddAll.addEventListener('click', () => {
      const post = blogPosts.find((p) => p.id === state.activeBlogId);
      if (!post) return;

      post.relatedProducts.forEach((pid) => addToCart(pid, 1, { render: false }));
      updateCartCount();
      renderCart();
      saveCart();

      const original = els.blogAddAll.textContent;
      els.blogAddAll.textContent = 'Added all ✓';
      els.blogAddAll.disabled = true;
      setTimeout(() => {
        els.blogAddAll.textContent = original;
        els.blogAddAll.disabled = false;
      }, 1800);
    });
  };

  /* 
     22. Global Escape handler
      */
  const initGlobalKeys = () => {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (els.mainNav.classList.contains('open')) {
        els.mainNav.classList.remove('open');
        els.menuToggle.setAttribute('aria-expanded', 'false');
      }
      if (els.cartDrawer.classList.contains('open')) closeCart(true);
      else if (!els.quickViewModal.hasAttribute('hidden')) closeQuickView();
      else if (!els.blogModal.hasAttribute('hidden')) closeBlogModal();
    });
  };

  /*
     23. Init
     */
  const init = () => {
    loadPersistedState();
    initStickyHeader();
    initMobileNav();
    initSearchToggle();
    initFiltering();
    initCategoryCards();
    initCart();
    initQuickView();
    initNewsletter();
    initCountdown();
    initFooterYear();
    initTrendingViewAll();
    initStaticImages();
    initBlog();
    initBlogModal();
    initGlobalKeys();

    renderProducts();
    updateCartCount();
    renderCart();
    renderBlog();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
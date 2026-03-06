// App State
let cart = [];
let currentCategory = "Todos";
let searchTerm = "";
let currentSort = "featured";
let currentCurrency = "PYG";
let rates = { USD: 7280, BRL: 1450 };

// DOM Elements
const featuredGrid = document.getElementById('featured-grid');
const catalogGrid = document.getElementById('catalog-grid');
const categoryFilters = document.getElementById('category-filters');
const productCount = document.getElementById('product-count');
const sortSelect = document.getElementById('sort-select');
const searchInput = document.getElementById('search-input');
const mobileSearchInput = document.getElementById('mobile-search-input');
const cartBadge = document.getElementById('cart-badge');
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

// Currency DOM Elements
const usdRateEl = document.getElementById('usd-rate');
const brlRateEl = document.getElementById('brl-rate');
const currencySelect = document.getElementById('currency-select');
const mobileCurrencySelect = document.getElementById('mobile-currency-select');

// Overlays and Modals DOM
const cartToggle = document.getElementById('cart-toggle');
const cartOverlay = document.getElementById('cart-overlay');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const checkoutBtn = document.getElementById('checkout-btn');

const productOverlay = document.getElementById('product-overlay');
const closeModalBtn = document.getElementById('close-modal');
const modalContent = document.getElementById('modal-content');

function init() {
    setupEventListeners();
    fetchExchangeRates();
    renderFeaturedProducts();
    renderFilters();
    renderCatalog();
    handleScroll();
}

// Exchange Rates Logic
async function fetchExchangeRates() {
    // We use fallback values but try to simulate a fetch or use a free API if reliable.
    // For this demo, we'll set realistic static values for the Paraguay market as an example,
    // since reliable open APIs for PYG can be rate-limited or require a key.

    // Simulate API delay
    setTimeout(() => {
        const usdRate = rates.USD;
        const brlRate = rates.BRL;

        if (usdRateEl) usdRateEl.textContent = usdRate.toLocaleString('es-PY');
        if (brlRateEl) brlRateEl.textContent = brlRate.toLocaleString('es-PY');
    }, 800);
}

// Currency Formatter Helper
function formatPrice(priceInPYG) {
    if (currentCurrency === "USD") {
        return `US$ ${(priceInPYG / rates.USD).toFixed(2)}`;
    } else if (currentCurrency === "BRL") {
        return `R$ ${(priceInPYG / rates.BRL).toFixed(2)}`;
    }
    // Default PYG
    return `Gs. ${priceInPYG.toLocaleString('es-PY')}`;
}

// Rendering Functions
function renderProductCard(product) {
    const hasDiscount = product.discount > 0;
    const finalPrice = hasDiscount ? product.price - product.discount : product.price;

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img" onclick="openProductDetail(${product.id})">
                ${hasDiscount ? `<span class="product-badge">Oferta -${formatPrice(product.discount)}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-brand">${product.brand}</span>
                <h3 class="product-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
                <div class="product-price-row">
                    <div class="price-container">
                        ${hasDiscount ? `<span class="price-original">${formatPrice(product.price)}</span>` : ''}
                        <span class="price">${formatPrice(finalPrice)}</span>
                    </div>
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, event)" aria-label="Agregar al carrito">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function renderFeaturedProducts() {
    if (!featuredGrid) return;
    const featured = products.filter(p => p.featured).slice(0, 8);
    featuredGrid.innerHTML = featured.map(renderProductCard).join('');
}

function renderFilters() {
    if (!categoryFilters) return;
    categoryFilters.innerHTML = categories.map(cat => `
        <li>
            <label>
                <input type="radio" name="category" value="${cat}" ${cat === currentCategory ? 'checked' : ''} onchange="setCategory('${cat}')">
                ${cat}
            </label>
        </li>
    `).join('');
}

function renderCatalog() {
    if (!catalogGrid) return;

    let filtered = products.filter(p => {
        const matchCategory = currentCategory === "Todos" || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCategory && matchSearch;
    });

    // Sorting
    switch (currentSort) {
        case 'price-asc':
            filtered.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
            break;
        case 'price-desc':
            filtered.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
            break;
        case 'name-asc':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
        default: // 'featured'
            filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    productCount.textContent = `${filtered.length} Producto${filtered.length !== 1 ? 's' : ''} Encontrado${filtered.length !== 1 ? 's' : ''}`;

    if (filtered.length === 0) {
        catalogGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; font-size: 1.1rem; color: var(--text-dim);">No se encontraron productos que coincidan con tu búsqueda.</div>`;
    } else {
        catalogGrid.innerHTML = filtered.map(renderProductCard).join('');
    }
}

function getFinalPrice(product) {
    return product.discount ? product.price - product.discount : product.price;
}

// Category & Logic implementations
function setCategory(cat) {
    currentCategory = cat;
    renderCatalog();
}

// Cart Logic
function addToCart(productId, event) {
    if (event) event.stopPropagation();

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    renderCartDrawer();
    showToast(`¡${product.name} agregado al carrito!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    renderCartDrawer();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            renderCartDrawer();
        }
    }
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;

    if (totalItems > 0) {
        cartBadge.style.display = 'flex';
    } else {
        cartBadge.style.display = 'none';
        cartBadge.textContent = '0';
    }

    // Animate badge
    cartBadge.style.transform = 'scale(1.5)';
    setTimeout(() => cartBadge.style.transform = 'scale(1)', 200);
}

function renderCartDrawer() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--text-dim);">Tu carrito está vacío.</div>`;
        cartSubtotalEl.textContent = formatPrice(0);
        return;
    }

    let subtotal = 0;
    cartItemsContainer.innerHTML = cart.map(item => {
        const itemPrice = getFinalPrice(item);
        subtotal += itemPrice * item.quantity;
        return `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <span class="cart-item-price">${formatPrice(itemPrice)}</span>
                    <div class="cart-qty-control">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)"><i class="fa-solid fa-minus" style="font-size:0.7rem;"></i></button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)"><i class="fa-solid fa-plus" style="font-size:0.7rem;"></i></button>
                        <button class="cart-item-remove" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    cartSubtotalEl.textContent = formatPrice(subtotal);
}

document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length > 0) {
        const text = cart.map(item => `${item.quantity}x ${item.name}`).join('%0A');
        window.open(`https://wa.me/message/J7LPZC3Z56PXA1?text=Hola,%20me%20gustar%C3%ADa%20ordenar:%0A${text}`, '_blank');
        cart = [];
        updateCartUI();
        renderCartDrawer();
        cartOverlay.classList.remove('active');
        showToast('Redirigiendo a WhatsApp para procesar la orden...');
    }
});

// Product Modal Logic
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const hasDiscount = product.discount > 0;
    const finalPrice = hasDiscount ? product.price - product.discount : product.price;
    const waText = encodeURIComponent(`Hola, estoy interesado en el ${product.name}`);

    modalContent.innerHTML = `
        <div class="modal-img-col">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="modal-info-col">
            <span class="modal-brand">${product.brand}</span>
            <h2 class="modal-title">${product.name}</h2>
            <div class="modal-price-wrap">
                ${hasDiscount ? `<span class="price-original" style="font-size: 1.3rem;">${formatPrice(product.price)}</span>` : ''}
                <span class="modal-price">${formatPrice(finalPrice)}</span>
            </div>
            <p class="modal-desc">${product.description}</p>
            
            <div class="modal-actions">
                <button class="btn-primary" onclick="addToCart(${product.id}, event)">
                    <i class="fa-solid fa-cart-shopping"></i> Agregar al Carrito
                </button>
                <a href="https://wa.me/message/J7LPZC3Z56PXA1?text=${waText}" target="_blank" class="btn-whatsapp">
                    <i class="fa-brands fa-whatsapp"></i> Comprar vía WhatsApp
                </a>
            </div>
        </div>
    `;

    productOverlay.classList.add('active');
}

// UI Helpers
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="fa-solid fa-check-circle" style="color: #4CAF50;"></i> ${message}`;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        background: var(--bg-elevated);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        box-shadow: var(--shadow-md);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        transform: translateY(100px);
        opacity: 0;
        transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.transform = 'translateY(0)';
        toast.style.opacity = '1';
    });

    setTimeout(() => {
        toast.style.transform = 'translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Event Listeners
function setupEventListeners() {
    window.addEventListener('scroll', handleScroll);

    // Currency Switcher Logic
    const handleCurrencyChange = (e) => {
        currentCurrency = e.target.value;
        // Sync both select elements if present
        if (currencySelect) currencySelect.value = currentCurrency;
        if (mobileCurrencySelect) mobileCurrencySelect.value = currentCurrency;

        // Re-render UI
        renderFeaturedProducts();
        renderCatalog();
        if (cartOverlay.classList.contains('active')) renderCartDrawer();

        // Re-render modal if open
        const openProductCard = document.querySelector('.product-modal .btn-primary');
        if (openProductCard && openProductCard.getAttribute('onclick')) {
            const match = openProductCard.getAttribute('onclick').match(/\d+/);
            if (match) openProductDetail(parseInt(match[0]));
        }
    };

    currencySelect?.addEventListener('change', handleCurrencyChange);
    mobileCurrencySelect?.addEventListener('change', handleCurrencyChange);

    sortSelect?.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCatalog();
    });

    const handleSearch = (e) => {
        searchTerm = e.target.value;
        renderCatalog();
        if (searchTerm.length > 0) {
            document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }
    };

    searchInput?.addEventListener('input', handleSearch);
    mobileSearchInput?.addEventListener('input', handleSearch);

    mobileMenuBtn?.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    document.querySelectorAll('.cat-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const cat = e.currentTarget.getAttribute('data-cat');
            if (cat) {
                const radios = document.querySelectorAll(`input[name="category"]`);
                radios.forEach(r => {
                    if (r.value === cat) r.checked = true;
                });
                setCategory(cat);
            }
        });
    });

    // Cart Overlay Triggers
    cartToggle?.addEventListener('click', () => {
        renderCartDrawer();
        cartOverlay.classList.add('active');
    });

    closeCartBtn?.addEventListener('click', () => {
        cartOverlay.classList.remove('active');
    });

    // Modal Close Triggers
    closeModalBtn?.addEventListener('click', () => {
        productOverlay.classList.remove('active');
    });

    // Close overlays on outside click
    document.querySelectorAll('.overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });
}

function handleScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// Boot the app
document.addEventListener('DOMContentLoaded', () => {
    init();
    updateCartUI();
});

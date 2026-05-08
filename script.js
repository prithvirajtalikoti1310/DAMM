// Product Data
const products = [
    {
        id: 1,
        title: "Philips Hue Smart Bulb",
        category: "Smart Home",
        price: 3999,
        image: "assets/product-1.jpg",
        time: "15 min"
    },
    {
        id: 2,
        title: "Aura Minimalist Table Lamp",
        category: "Decor",
        price: 9999,
        image: "assets/product-2.jpg",
        time: "12 min"
    },
    {
        id: 3,
        title: "Dyson V15 Detect Vacuum",
        category: "Cleaning",
        price: 54999,
        image: "assets/product-3.jpg",
        time: "20 min"
    },
    {
        id: 4,
        title: "Fellow Stagg EKG Kettle",
        category: "Kitchenware",
        price: 13999,
        image: "assets/product-4.jpg",
        time: "10 min"
    }
];

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartTotalValue = document.getElementById('cartTotalValue');

// Initialize Products
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-img-wrapper">
                <div class="time-badge"><i class="ri-timer-flash-line"></i> ${product.time}</div>
                <img src="${product.image}" alt="${product.title}" class="product-img">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.title}</h3>
                <div class="product-bottom">
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                    <div class="product-actions">
                        <button class="order-now-btn" onclick="orderNow(${product.id})">Order Now</button>
                        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                            <i class="ri-add-line"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    
    // Provide visual feedback (shake badge)
    cartBadge.style.transform = 'scale(1.5)';
    setTimeout(() => {
        cartBadge.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    
    // Update Badge styling
    if(totalItems > 0) {
        cartBadge.style.display = 'flex';
    }

    // Render Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message">Your cart is empty. Start shopping fast!</div>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <span class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
                    <div class="cart-item-actions">
                        <div class="qty-control">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">
                            <i class="ri-delete-bin-line"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalValue.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function orderNow(productId) {
    const product = products.find(p => p.id === productId);
    alert(`Order placed successfully for ${product.title}! ⚡ It will be delivered in ${product.time}.`);
}

// Sidebar Toggle Logic
function toggleCart() {
    cartSidebar.classList.toggle('open');
    cartOverlay.classList.toggle('active');
}

cartToggle.addEventListener('click', toggleCart);
closeCart.addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 12, 0.9)';
        navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.background = 'var(--glass-bg)';
        navbar.style.boxShadow = 'none';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

// Button Actions
document.getElementById('shopNowBtn').addEventListener('click', () => {
    document.querySelector('.products').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Order placed successfully! ⚡ Your items will be delivered in 15 minutes.");
    cart = [];
    updateCartUI();
    toggleCart();
});

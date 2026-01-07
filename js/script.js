// js/script.js - MinXu Main JavaScript

// ========== MOBILE MENU TOGGLE ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ========== LOAD POPULAR PRODUCTS ON HOME PAGE ==========
if (document.getElementById('popularProducts')) {
    loadPopularProducts();
}

async function loadPopularProducts() {
    try {
        const response = await fetch('php/get-menu.php?limit=3');
        const data = await response.json();
        
        const container = document.getElementById('popularProducts');
        
        if (data.success && data.products.length > 0) {
            container.innerHTML = data.products.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image_url}" alt="${product.product_name}" onerror="this.src='images/placeholder-product.png'">
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-name">${product.product_name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-footer">
                            <span class="product-price">RM ${parseFloat(product.price).toFixed(2)}</span>
                            <button class="add-to-cart" onclick="addToCart(${product.product_id}, '${product.product_name}', ${product.price})">
                                <i class="fas fa-shopping-cart"></i> Add
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<p style="text-align: center; color: #666;">No products available at the moment.</p>';
        }
    } catch (error) {
        console.error('Error loading products:', error);
        document.getElementById('popularProducts').innerHTML = '<p style="text-align: center; color: #666;">Unable to load products. Please try again later.</p>';
    }
}

// ========== LOAD ALL MENU ITEMS ==========
if (document.getElementById('menuGrid')) {
    loadAllMenu();
}

async function loadAllMenu() {
    try {
        const response = await fetch('php/get-menu.php');
        const data = await response.json();
        
        const container = document.getElementById('menuGrid');
        
        if (data.success && data.products.length > 0) {
            container.innerHTML = data.products.map(product => `
                <div class="product-card">
                    <div class="product-image">
                        <img src="${product.image_url}" alt="${product.product_name}" onerror="this.src='images/placeholder-product.png'">
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h3 class="product-name">${product.product_name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-footer">
                            <span class="product-price">RM ${parseFloat(product.price).toFixed(2)}</span>
                            <button class="add-to-cart" onclick="addToCart(${product.product_id}, '${product.product_name}', ${product.price})">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<p style="text-align: center; color: #666;">No products available.</p>';
        }
    } catch (error) {
        console.error('Error loading menu:', error);
    }
}

// ========== SHOPPING CART FUNCTIONALITY ==========
let cart = JSON.parse(localStorage.getItem('minxu_cart')) || [];

function addToCart(productId, productName, price) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: parseFloat(price),
            quantity: 1
        });
    }
    
    localStorage.setItem('minxu_cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Item added to cart!');
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadge = document.querySelector('.cart-count');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ========== LOAD STORES ==========
if (document.getElementById('storesContainer')) {
    loadStores();
}

async function loadStores() {
    try {
        const response = await fetch('php/get-stores.php');
        const data = await response.json();
        
        const container = document.getElementById('storesContainer');
        
        if (data.success && data.stores.length > 0) {
            container.innerHTML = data.stores.map(store => `
                <div class="store-card">
                    <h3><i class="fas fa-store"></i> ${store.store_name}</h3>
                    <p><i class="fas fa-map-marker-alt"></i> ${store.address}, ${store.city}</p>
                    <p><i class="fas fa-phone"></i> ${store.phone}</p>
                    <p><i class="fas fa-clock"></i> ${store.opening_hours}</p>
                    <button class="btn btn-primary" onclick="showOnMap(${store.latitude}, ${store.longitude})">View on Map</button>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading stores:', error);
    }
}

function showOnMap(lat, lng) {
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank');
}

// ========== LOAD REVIEWS ==========
if (document.getElementById('reviewsContainer')) {
    loadReviews();
}

if (document.getElementById('homeReviews')) {
    loadHomeReviews();
}

async function loadReviews() {
    try {
        const response = await fetch('php/get-reviews.php');
        const data = await response.json();
        
        const container = document.getElementById('reviewsContainer');
        
        if (data.success && data.reviews.length > 0) {
            container.innerHTML = data.reviews.map(review => createReviewCard(review)).join('');
        } else {
            container.innerHTML = '<p style="text-align: center; color: #666;">No reviews yet. Be the first to leave a review!</p>';
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

async function loadHomeReviews() {
    try {
        const response = await fetch('php/get-reviews.php?limit=3');
        const data = await response.json();
        
        const container = document.getElementById('homeReviews');
        
        if (data.success && data.reviews.length > 0) {
            container.innerHTML = data.reviews.map(review => createReviewCard(review)).join('');
        }
    } catch (error) {
        console.error('Error loading reviews:', error);
    }
}

function createReviewCard(review) {
    const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    return `
        <div class="testimonial-card">
            <div class="stars">${stars}</div>
            <p class="review-text">"${review.review_text}"</p>
            <div class="reviewer-name">${review.customer_name}</div>
            <div class="review-date">${new Date(review.review_date).toLocaleDateString()}</div>
        </div>
    `;
}

// ========== CONTACT FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch('php/submit-contact.php', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                showNotification('Message sent successfully!');
                contactForm.reset();
            } else {
                showNotification('Error: ' + data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Failed to send message. Please try again.');
        }
    });
}

// ========== REVIEW FORM SUBMISSION ==========
const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(reviewForm);
        
        try {
            const response = await fetch('php/submit-review.php', {
                method: 'POST',
                body: formData
            });
            
            const data = await response.json();
            
            if (data.success) {
                showNotification('Thank you for your review!');
                reviewForm.reset();
                loadReviews();
            } else {
                showNotification('Error: ' + data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            showNotification('Failed to submit review. Please try again.');
        }
    });
}

// Initialize cart count on page load
updateCartCount();
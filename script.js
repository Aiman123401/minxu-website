// ========================================
// MinXu Website - UPGRADED JAVASCRIPT
// Complete functionality for all features
// ========================================

// Global Variables
let currentSlide = 0;
let autoPlayInterval;
let cart = [];
let registeredUsers = [];
let currentUser = null;

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    loadStoredData();
    initializeNavigation();
    initializeBannerCarousel();
    initializeAuth();
    initializeCart();
    updateUIForUser();
    
    // Page-specific initializations
    if (window.location.pathname.includes('menu.html')) {
        initializeMenuPage();
    }
}

// ========================================
// DATA PERSISTENCE (LocalStorage)
// ========================================

function loadStoredData() {
    // Load registered users
    const storedUsers = localStorage.getItem('minxu_users');
    if (storedUsers) {
        registeredUsers = JSON.parse(storedUsers);
    }
    
    // Load current user
    const storedUser = localStorage.getItem('minxu_currentUser');
    if (storedUser) {
        currentUser = JSON.parse(storedUser);
    }
    
    // Load cart
    const storedCart = localStorage.getItem('minxu_cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
    }
}

function saveUsers() {
    localStorage.setItem('minxu_users', JSON.stringify(registeredUsers));
}

function saveCurrentUser() {
    if (currentUser) {
        localStorage.setItem('minxu_currentUser', JSON.stringify(currentUser));
    } else {
        localStorage.removeItem('minxu_currentUser');
    }
}

function saveCart() {
    localStorage.setItem('minxu_cart', JSON.stringify(cart));
}

// ========================================
// NAVIGATION
// ========================================

function initializeNavigation() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    
    if (mobileMenuBtn && mobileNav) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Close mobile menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('.mobile-nav-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileNav && mobileNav.classList.contains('active')) {
            if (!mobileNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileNav.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            }
        }
    });
}

// ========================================
// BANNER CAROUSEL
// ========================================

function initializeBannerCarousel() {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Auto-play
    startAutoPlay();
    
    // Pause on hover
    const carousel = document.querySelector('.banner-carousel');
    if (carousel) {
        carousel.addEventListener('mouseenter', stopAutoPlay);
        carousel.addEventListener('mouseleave', startAutoPlay);
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.banner-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    if (slides.length === 0) return;
    
    // Remove active class from all
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    if (indicators[currentSlide]) {
        indicators[currentSlide].classList.add('active');
    }
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
    resetAutoPlay();
}

function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 800);
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
    }
}

function resetAutoPlay() {
    startAutoPlay();
}

// ========================================
// AUTHENTICATION SYSTEM
// ========================================

function initializeAuth() {
    const loginBtn = document.getElementById('loginBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            if (currentUser) {
                showUserMenu();
            } else {
                openLoginModal();
            }
        });
    }
}

function openLoginModal() {
    const authModal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (authModal) {
        authModal.classList.add('active');
        if (loginForm) loginForm.style.display = 'block';
        if (registerForm) registerForm.style.display = 'none';
    }
}

function closeAuthModal() {
    const authModal = document.getElementById('authModal');
    if (authModal) {
        authModal.classList.remove('active');
    }
}

function switchToRegister() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) loginForm.style.display = 'none';
    if (registerForm) registerForm.style.display = 'block';
}

function switchToLogin() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) loginForm.style.display = 'block';
    if (registerForm) registerForm.style.display = 'none';
}

function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Check if email already exists
    const existingUser = registeredUsers.find(u => u.email === email);
    if (existingUser) {
        showNotification('Email already registered. Please login.', 'error');
        switchToLogin();
        return;
    }
    
    // Create new user with member benefits
    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        joinDate: new Date().toISOString(),
        isMember: true,
        memberTier: 'Standard',
        totalSpent: 0,
        points: 0,
        discountPercent: 10, // 10% discount for all new members
        orders: []
    };
    
    registeredUsers.push(newUser);
    saveUsers();
    
    showNotification(`Welcome ${name}! 🎉 Registration successful! You've received 100 welcome points + 10% member discount. Please login to start shopping!`, 'success');
    
    // Clear form and switch to login
    document.getElementById('registerName').value = '';
    document.getElementById('registerEmail').value = '';
    document.getElementById('registerPassword').value = '';
    document.getElementById('registerConfirmPassword').value = '';
    
    switchToLogin();
    
    // Pre-fill login email
    document.getElementById('loginEmail').value = email;
}

function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        showNotification('Please enter email and password', 'error');
        return;
    }
    
    // Find user
    const user = registeredUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
        showNotification('Invalid email or password. Please register if you don\'t have an account.', 'error');
        return;
    }
    
    // Login successful - ensure user has member benefits
    if (!user.isMember) {
        user.isMember = true;
        user.memberTier = 'Standard';
        user.discountPercent = 10;
        user.totalSpent = user.totalSpent || 0;
        user.points = user.points || 0;
    }
    
    currentUser = user;
    saveCurrentUser();
    saveUsers(); // Save updated user data
    
    const discountPercent = user.discountPercent || 10;
    showNotification(`Welcome back, ${user.name}! 🎉 Member Benefits: ${discountPercent}% discount on all items + ${user.points || 0} reward points!`, 'success');
    
    // Re-apply discounts to existing cart items
    if (cart.length > 0 && user.isMember && discountPercent > 0) {
        cart.forEach(item => {
            if (!item.discountedPrice || item.discountedPrice === item.price) {
                const discount = (item.originalPrice * discountPercent) / 100;
                item.discountedPrice = item.originalPrice - discount;
                item.discount = discountPercent;
            }
        });
        saveCart();
        updateCartUI();
        showNotification('Member discount applied to your cart items! 🎁', 'success');
    }
    
    closeAuthModal();
    updateUIForUser();
    
    // Clear login form
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function logout() {
    currentUser = null;
    saveCurrentUser();
    cart = [];
    saveCart();
    
    showNotification('Logged out successfully', 'success');
    updateUIForUser();
    
    // Reload page to reset UI
    setTimeout(() => {
        window.location.reload();
    }, 1000);
}

function updateUIForUser() {
    const loginBtn = document.getElementById('loginBtn');
    const promoBanner = document.getElementById('promoBanner');
    
    if (!loginBtn) return;
    
    if (currentUser) {
        // User is logged in
        const discountPercent = currentUser.discountPercent || 10;
        const points = currentUser.points || 0;
        
        loginBtn.innerHTML = `
            <span class="user-icon">👤</span>
            <span class="login-text">${currentUser.name}</span>
            ${currentUser.isMember ? `<span class="member-badge">👑</span>` : ''}
        `;
        loginBtn.classList.add('logged-in');
        loginBtn.title = `Member: ${discountPercent}% discount | ${points} points`;
        
        // Update promo banner for members
        if (promoBanner) {
            promoBanner.innerHTML = `
                <div class="promo-container">
                    <div class="promo-content-enhanced">
                        <div class="promo-icon">👑</div>
                        <h2>Welcome Back, ${currentUser.name}!</h2>
                        <p>Enjoy exclusive member benefits: <strong style="color: var(--luxury-gold-light);">${discountPercent}% OFF</strong> on all items + <strong style="color: var(--luxury-gold-light);">${points} Reward Points</strong>!</p>
                        <div class="member-benefits-banner" style="margin-top: 20px;">
                            <div class="member-benefits-left">
                                <div class="member-benefits-icon">🎁</div>
                                <div class="member-benefits-text">
                                    <h3>Active Member Benefits</h3>
                                    <p>Your ${discountPercent}% discount is automatically applied to all cart items!</p>
                                </div>
                            </div>
                            <div class="member-benefits-badges">
                                <div class="member-benefit-badge">
                                    <span>💰</span>
                                    <span>${discountPercent}% OFF</span>
                                </div>
                                <div class="member-benefit-badge">
                                    <span>🏆</span>
                                    <span>${points} Points</span>
                                </div>
                                <div class="member-benefit-badge">
                                    <span>⭐</span>
                                    <span>${currentUser.memberTier || 'Standard'} Tier</span>
                                </div>
                            </div>
                        </div>
                        <a href="menu.html" class="promo-cta-btn" style="text-decoration: none; color: inherit; margin-top: 25px;">Shop Now with Discount</a>
                    </div>
                    <div class="promo-benefits">
                        <div class="benefit-item">
                            <span class="benefit-icon">💰</span>
                            <span>${discountPercent}% Discount</span>
                        </div>
                        <div class="benefit-item">
                            <span class="benefit-icon">🏆</span>
                            <span>${points} Points</span>
                        </div>
                        <div class="benefit-item">
                            <span class="benefit-icon">🎁</span>
                            <span>Exclusive Offers</span>
                        </div>
                        <div class="benefit-item">
                            <span class="benefit-icon">🎂</span>
                            <span>Birthday Rewards</span>
                        </div>
                    </div>
                </div>
            `;
        }
    } else {
        // User is logged out
        loginBtn.innerHTML = `
            <span class="user-icon">👤</span>
            <span class="login-text">Login</span>
        `;
        loginBtn.classList.remove('logged-in');
    }
    
    updateCartUI();
}

function showUserMenu() {
    const discountPercent = currentUser.discountPercent || 10;
    const points = currentUser.points || 0;
    const totalSpent = currentUser.totalSpent || 0;
    
    const menu = confirm(`Hello ${currentUser.name}!\n\n👑 Member Benefits:\n• ${discountPercent}% discount on all items\n• ${points} Reward Points\n• Total Spent: RM ${totalSpent.toFixed(2)}\n\nWould you like to logout?`);
    if (menu) {
        logout();
    }
}

// ========================================
// SHOPPING CART (TikTok Shop Style)
// ========================================

function initializeCart() {
    updateCartCount();
    
    // Close cart when clicking outside
    document.addEventListener('click', function(e) {
        const cartSidebar = document.getElementById('cartSidebar');
        const cartBtn = document.getElementById('cartBtn');
        
        if (cartSidebar && cartSidebar.classList.contains('active')) {
            if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target)) {
                closeCart();
            }
        }
    });
}

function addToCart(name, price, category) {
    // Allow adding to cart even if not logged in, but show benefits notification
    if (!currentUser) {
        showNotification('Login to get 10% member discount on all items! 🎁', 'info');
        openLoginModal();
        // Still add to cart without discount
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: Date.now(),
                name: name,
                price: price,
                discountedPrice: price, // No discount for non-members
                originalPrice: price,
                category: category,
                quantity: 1,
                discount: 0
            });
        }
        saveCart();
        updateCartUI();
        return;
    }
    
    // Apply member discount for logged-in users
    let finalPrice = price;
    const discountPercent = currentUser.discountPercent || (currentUser.isMember ? 10 : 0);
    
    if (currentUser.isMember && discountPercent > 0) {
        const discount = (price * discountPercent) / 100;
        finalPrice = price - discount;
    }
    
    // Check if item already exists
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
        // Re-apply discount if user just logged in
        if (currentUser.isMember && discountPercent > 0) {
            const discount = (existingItem.originalPrice * discountPercent) / 100;
            existingItem.discountedPrice = existingItem.originalPrice - discount;
            existingItem.discount = discountPercent;
        }
    } else {
        cart.push({
            id: Date.now(),
            name: name,
            price: price,
            discountedPrice: finalPrice,
            originalPrice: price,
            category: category,
            quantity: 1,
            discount: discountPercent
        });
    }
    
    saveCart();
    updateCartUI();
    const discountMsg = currentUser.isMember && discountPercent > 0 ? ` 🎁 ${discountPercent}% member discount applied!` : '';
    showNotification(`${name} added to cart! 🛒${discountMsg}`, 'success');
    
    // Optional: Open cart sidebar
    openCart();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
    showNotification('Item removed from cart', 'success');
}

function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        item.quantity += change;
        
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            // Re-apply discount if user is logged in
            if (currentUser && currentUser.isMember && currentUser.discountPercent && !item.discountedPrice) {
                const discount = (item.price * currentUser.discountPercent) / 100;
                item.discountedPrice = item.price - discount;
                item.originalPrice = item.price;
                item.discount = currentUser.discountPercent;
            }
            
            saveCart();
            updateCartUI();
        }
    }
}

function updateCartUI() {
    updateCartCount();
    updateCartItems();
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function updateCartItems() {
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTax = document.getElementById('cartTax');
    const cartDiscount = document.getElementById('cartDiscount');
    const cartTotal = document.getElementById('cartTotal');
    
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <p style="font-size: 14px; color: #999; margin: 10px 0;">Add items from our menu!</p>
                <a href="menu.html" class="shop-now-btn">Browse Menu</a>
            </div>
        `;
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        let html = '';
        let subtotal = 0;
        let totalDiscount = 0;
        
        cart.forEach(item => {
            const itemPrice = item.discountedPrice || item.price;
            const itemTotal = itemPrice * item.quantity;
            const originalTotal = item.originalPrice * item.quantity;
            const itemDiscount = originalTotal - itemTotal;
            subtotal += itemTotal;
            totalDiscount += itemDiscount;
            
            html += `
                <div class="cart-item">
                    <div class="cart-item-image">
                        ${getCategoryEmoji(item.category)}
                    </div>
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        ${item.discount > 0 ? `
                            <div class="cart-item-price">
                                <span style="text-decoration: line-through; color: #999; font-size: 13px;">RM ${item.originalPrice.toFixed(2)}</span>
                                <span style="color: #2ECC71; font-weight: 700; margin-left: 8px;">RM ${itemPrice.toFixed(2)}</span>
                                <span style="background: #2ECC71; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 8px;">-${item.discount}%</span>
                            </div>
                        ` : `<div class="cart-item-price">RM ${itemPrice.toFixed(2)}</div>`}
                        <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">×</button>
                </div>
            `;
        });
        
        cartItems.innerHTML = html;
        
        const tax = subtotal * 0.06; // 6% tax
        const finalTotal = subtotal + tax;
        
        if (cartFooter) cartFooter.style.display = 'block';
        if (cartSubtotal) cartSubtotal.textContent = `RM ${subtotal.toFixed(2)}`;
        if (cartTax) cartTax.textContent = `RM ${tax.toFixed(2)}`;
        if (cartDiscount && totalDiscount > 0) {
            cartDiscount.textContent = `-RM ${totalDiscount.toFixed(2)}`;
            cartDiscount.parentElement.style.display = 'flex';
        } else if (cartDiscount) {
            cartDiscount.parentElement.style.display = 'none';
        }
        if (cartTotal) cartTotal.textContent = `RM ${finalTotal.toFixed(2)}`;
    }
}

function getCategoryEmoji(category) {
    const emojis = {
        'ice-cream': '🍦',
        'milk-tea': '🧋',
        'ai-scream': '🍨',
        'fruit-tea': '🍓',
        'coffee': '☕'
    };
    return emojis[category] || '🍦';
}

function openCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.add('active');
    }
}

function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    if (cartSidebar) {
        cartSidebar.classList.remove('active');
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    if (!currentUser) {
        showNotification('Please login to checkout', 'error');
        openLoginModal();
        return;
    }
    
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => {
        const itemPrice = item.discountedPrice || item.price;
        return sum + (itemPrice * item.quantity);
    }, 0);
    const tax = subtotal * 0.06;
    const total = subtotal + tax;
    
    // Open checkout modal
    openCheckoutModal(subtotal, tax, total);
}

function openCheckoutModal(subtotal, tax, total) {
    const checkoutModal = document.getElementById('checkoutModal');
    if (!checkoutModal) {
        // Create checkout modal if it doesn't exist
        createCheckoutModal();
    }
    
    // Update totals
    const modalSubtotal = document.getElementById('checkoutSubtotal');
    const modalTax = document.getElementById('checkoutTax');
    const modalTotal = document.getElementById('checkoutTotal');
    const modalDiscount = document.getElementById('checkoutDiscount');
    
    if (modalSubtotal) modalSubtotal.textContent = `RM ${subtotal.toFixed(2)}`;
    if (modalTax) modalTax.textContent = `RM ${tax.toFixed(2)}`;
    if (modalTotal) modalTotal.textContent = `RM ${total.toFixed(2)}`;
    
    // Calculate and show discount
    const originalTotal = cart.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);
    const totalDiscount = originalTotal - subtotal;
    if (modalDiscount && totalDiscount > 0) {
        modalDiscount.textContent = `-RM ${totalDiscount.toFixed(2)}`;
        modalDiscount.parentElement.style.display = 'flex';
    } else if (modalDiscount) {
        modalDiscount.parentElement.style.display = 'none';
    }
    
    // Show modal
    document.getElementById('checkoutModal').classList.add('active');
}

function createCheckoutModal() {
    const modalHTML = `
        <div class="checkout-modal" id="checkoutModal">
            <div class="checkout-modal-content">
                <button class="close-checkout" onclick="closeCheckoutModal()">✕</button>
                <div class="checkout-header">
                    <h2>🛒 Checkout</h2>
                    <p>Complete your purchase</p>
                </div>
                
                <div class="checkout-body">
                    <div class="order-summary-section">
                        <h3>Order Summary</h3>
                        <div class="checkout-items-list" id="checkoutItemsList"></div>
                        <div class="checkout-summary">
                            <div class="summary-row">
                                <span>Subtotal:</span>
                                <span id="checkoutSubtotal">RM 0.00</span>
                            </div>
                            <div class="summary-row discount-row" style="display: none;">
                                <span>Member Discount:</span>
                                <span id="checkoutDiscount" style="color: #2ECC71; font-weight: 700;">-RM 0.00</span>
                            </div>
                            <div class="summary-row">
                                <span>Tax (6%):</span>
                                <span id="checkoutTax">RM 0.00</span>
                            </div>
                            <div class="summary-row total-row">
                                <span>Total:</span>
                                <span id="checkoutTotal">RM 0.00</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="payment-section">
                        <h3>Payment Method</h3>
                        <div class="payment-methods">
                            <label class="payment-method-option">
                                <input type="radio" name="paymentMethod" value="cash" checked>
                                <div class="payment-method-card">
                                    <span class="payment-icon">💵</span>
                                    <span>Cash</span>
                                </div>
                            </label>
                            <label class="payment-method-option">
                                <input type="radio" name="paymentMethod" value="card">
                                <div class="payment-method-card">
                                    <span class="payment-icon">💳</span>
                                    <span>Credit/Debit Card</span>
                                </div>
                            </label>
                            <label class="payment-method-option">
                                <input type="radio" name="paymentMethod" value="ewallet">
                                <div class="payment-method-card">
                                    <span class="payment-icon">📱</span>
                                    <span>E-Wallet (GrabPay, TnG, Boost)</span>
                                </div>
                            </label>
                            <label class="payment-method-option">
                                <input type="radio" name="paymentMethod" value="qr">
                                <div class="payment-method-card">
                                    <span class="payment-icon">📲</span>
                                    <span>QR Code Payment</span>
                                </div>
                            </label>
                        </div>
                        
                        <div class="payment-details" id="paymentDetails">
                            <div class="payment-info active" id="cashPaymentInfo">
                                <p><strong>💵 Cash Payment</strong></p>
                                <p style="margin-top: 8px; font-size: 14px;">Please prepare exact amount or change. Payment will be processed when you collect your order at the store counter.</p>
                            </div>
                            <div class="payment-info" id="cardPaymentInfo" style="display: none;">
                                <div class="card-payment-form">
                                    <p style="margin-bottom: 20px; font-weight: 700; color: var(--luxury-charcoal);">💳 Card Information</p>
                                    <div class="payment-form-group">
                                        <label>Card Number *</label>
                                        <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" maxlength="19" pattern="[0-9\s]{13,19}" required>
                                        <div class="card-type-icons">
                                            <span class="card-icon visa">VISA</span>
                                            <span class="card-icon mastercard">MC</span>
                                            <span class="card-icon amex">AMEX</span>
                                        </div>
                                    </div>
                                    <div class="payment-form-row">
                                        <div class="payment-form-group">
                                            <label>Expiry Date *</label>
                                            <input type="text" id="cardExpiry" placeholder="MM/YY" maxlength="5" pattern="[0-9]{2}/[0-9]{2}" required>
                                        </div>
                                        <div class="payment-form-group">
                                            <label>CVV *</label>
                                            <input type="text" id="cardCVV" placeholder="123" maxlength="4" pattern="[0-9]{3,4}" required>
                                        </div>
                                    </div>
                                    <div class="payment-form-group">
                                        <label>Cardholder Name *</label>
                                        <input type="text" id="cardName" placeholder="John Doe" required>
                                    </div>
                                    <div class="payment-security-note">
                                        <span>🔒</span>
                                        <span>Your card information is secure and encrypted. We don't store your card details.</span>
                                    </div>
                                </div>
                            </div>
                            <div class="payment-info" id="ewalletPaymentInfo" style="display: none;">
                                <div class="ewallet-payment-interface">
                                    <p style="margin-bottom: 20px; font-weight: 700; color: var(--luxury-charcoal);">📱 Select E-Wallet Provider</p>
                                    <div class="ewallet-options">
                                        <div class="ewallet-option" data-provider="grabpay" onclick="return selectEWallet('grabpay', event);">
                                            <div class="ewallet-icon grabpay">G</div>
                                            <span>GrabPay</span>
                                        </div>
                                        <div class="ewallet-option" data-provider="tng" onclick="return selectEWallet('tng', event);">
                                            <div class="ewallet-icon tng">TnG</div>
                                            <span>Touch 'n Go</span>
                                        </div>
                                        <div class="ewallet-option" data-provider="boost" onclick="return selectEWallet('boost', event);">
                                            <div class="ewallet-icon boost">B</div>
                                            <span>Boost</span>
                                        </div>
                                    </div>
                                    <div class="ewallet-qr-container" id="ewalletQRContainer" style="display: none;">
                                        <p class="ewallet-instruction">Scan this QR code with your e-wallet app</p>
                                        <div class="qr-code-display" id="ewalletQRCode">
                                            <div class="qr-code-placeholder">
                                                <div class="qr-grid">
                                                    ${generateQRPlaceholder()}
                                                </div>
                                                <div class="qr-amount">RM <span id="qrAmount">0.00</span></div>
                                            </div>
                                        </div>
                                        <p class="qr-note">Or present your e-wallet app at the store counter</p>
                                    </div>
                                </div>
                            </div>
                            <div class="payment-info" id="qrPaymentInfo" style="display: none;">
                                <div class="qr-payment-interface">
                                    <p style="margin-bottom: 20px; font-weight: 700; color: var(--luxury-charcoal);">📲 Scan QR Code to Pay</p>
                                    <p style="margin-bottom: 20px; font-size: 14px; color: #666;">Scan with your banking app (Maybank, CIMB, Public Bank, etc.) or e-wallet app</p>
                                    <div class="qr-code-display" id="bankQRCode">
                                        <div class="qr-code-placeholder bank-qr">
                                            <div class="qr-grid">
                                                ${generateQRPlaceholder()}
                                            </div>
                                            <div class="qr-details">
                                                <div class="qr-amount">Amount: RM <span id="bankQRAmount">0.00</span></div>
                                                <div class="qr-merchant">Merchant: MinXu Cafe</div>
                                                <div class="qr-order-id">Order ID: <span id="qrOrderId">MX${Date.now()}</span></div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="qr-payment-instructions">
                                        <h4>How to Pay:</h4>
                                        <ol>
                                            <li>Open your banking or e-wallet app</li>
                                            <li>Tap "Scan QR" or "Pay with QR"</li>
                                            <li>Scan the QR code above</li>
                                            <li>Confirm payment amount</li>
                                            <li>Complete transaction</li>
                                        </ol>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        ${currentUser && currentUser.isMember ? `
                        <div class="member-checkout-badge" style="margin-top: 20px; background: rgba(46, 204, 113, 0.1); padding: 15px 20px; border-radius: 12px; border-left: 4px solid #2ECC71;">
                            <p style="margin: 0; color: #2ECC71; font-weight: 700; display: flex; align-items: center; gap: 10px; font-size: 14px;">
                                <span>✅</span>
                                <span>Member Discount (${currentUser.discountPercent || 10}%) is already applied to your order!</span>
                            </p>
                        </div>
                        ` : ''}
                    </div>
                </div>
                
                <div class="checkout-footer">
                    <button class="cancel-checkout-btn" onclick="closeCheckoutModal()">Cancel</button>
                    <button class="confirm-payment-btn" onclick="processPayment()">💳 Confirm Payment</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    updateCheckoutItems();
    
    // Add event listeners for payment method selection
    setTimeout(() => {
        const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
        paymentMethods.forEach(method => {
            method.addEventListener('change', function() {
                // Hide all payment info
                document.getElementById('cashPaymentInfo').style.display = 'none';
                document.getElementById('cardPaymentInfo').style.display = 'none';
                document.getElementById('ewalletPaymentInfo').style.display = 'none';
                document.getElementById('qrPaymentInfo').style.display = 'none';
                
                // Show selected payment info
                const selectedMethod = this.value;
                if (selectedMethod === 'cash') {
                    document.getElementById('cashPaymentInfo').style.display = 'block';
                } else if (selectedMethod === 'card') {
                    document.getElementById('cardPaymentInfo').style.display = 'block';
                    // Add card input formatters
                    setupCardInputs();
                } else if (selectedMethod === 'ewallet') {
                    document.getElementById('ewalletPaymentInfo').style.display = 'block';
                } else if (selectedMethod === 'qr') {
                    document.getElementById('qrPaymentInfo').style.display = 'block';
                    // Update QR with total amount
                    updateQRCode();
                }
            });
        });
    }, 100);
}

// Setup card input formatting
function setupCardInputs() {
    setTimeout(() => {
        const cardNumberInput = document.getElementById('cardNumber');
        const cardExpiryInput = document.getElementById('cardExpiry');
        const cardCVVInput = document.getElementById('cardCVV');
        
        if (cardNumberInput) {
            cardNumberInput.addEventListener('input', function() {
                formatCardNumber(this);
            });
        }
        
        if (cardExpiryInput) {
            cardExpiryInput.addEventListener('input', function() {
                formatExpiryDate(this);
            });
        }
        
        if (cardCVVInput) {
            cardCVVInput.addEventListener('input', function() {
                this.value = this.value.replace(/\D/g, '').substring(0, 4);
            });
        }
    }, 150);
}

// Update QR code with total amount
function updateQRCode() {
    setTimeout(() => {
        const subtotal = cart.reduce((sum, item) => {
            const itemPrice = item.discountedPrice || item.price;
            return sum + (itemPrice * item.quantity);
        }, 0);
        const tax = subtotal * 0.06;
        const total = subtotal + tax;
        
        const qrAmountElements = document.querySelectorAll('#bankQRAmount, #qrAmount');
        qrAmountElements.forEach(el => {
            if (el) el.textContent = total.toFixed(2);
        });
        
        const qrOrderId = document.getElementById('qrOrderId');
        if (qrOrderId) {
            qrOrderId.textContent = 'MX' + Date.now();
        }
    }, 150);
}

function updateCheckoutItems() {
    const checkoutItemsList = document.getElementById('checkoutItemsList');
    if (!checkoutItemsList) return;
    
    let html = '';
    cart.forEach(item => {
        const itemPrice = item.discountedPrice || item.price;
        const itemTotal = itemPrice * item.quantity;
        const originalTotal = (item.originalPrice || item.price) * item.quantity;
        const hasDiscount = item.discount > 0 && itemPrice < item.originalPrice;
        
        html += `
            <div class="checkout-item">
                <div class="checkout-item-info">
                    <span class="checkout-item-emoji">${getCategoryEmoji(item.category)}</span>
                    <div>
                        <div class="checkout-item-name">${item.name}</div>
                        <div class="checkout-item-qty">Qty: ${item.quantity} ${hasDiscount ? `<span style="background: #2ECC71; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 8px;">-${item.discount}% OFF</span>` : ''}</div>
                        ${hasDiscount ? `<div style="font-size: 12px; color: #999; text-decoration: line-through;">Original: RM ${originalTotal.toFixed(2)}</div>` : ''}
                    </div>
                </div>
                <div class="checkout-item-price">RM ${itemTotal.toFixed(2)}</div>
            </div>
        `;
    });
    
    checkoutItemsList.innerHTML = html;
}

function closeCheckoutModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.remove('active');
    }
}

// Generate QR Code Placeholder (visual representation) - UNIFIED
function generateQRPlaceholder() {
    let qrHTML = '';
    const size = 21;
    for (let i = 0; i < size; i++) {
        for (let j = 0; j < size; j++) {
            // Create QR pattern (corners are always dark, random pattern in middle)
            const isCorner = (i < 7 && j < 7) || (i < 7 && j >= size - 7) || (i >= size - 7 && j < 7);
            const isDark = isCorner || Math.random() > 0.45;
            qrHTML += `<div class="qr-cell ${isDark ? 'dark' : ''}" style="background: ${isDark ? '#000' : '#fff'};"></div>`;
        }
    }
    return qrHTML;
}

// Select E-Wallet provider - Enhanced with proper event handling
function selectEWallet(provider, evt) {
    const event = evt || window.event;
    if (event) {
        if (event.preventDefault) event.preventDefault();
        if (event.stopPropagation) event.stopPropagation();
    }
    
    const qrContainer = document.getElementById('ewalletQRContainer');
    const totalElement = document.getElementById('qrAmount');
    const selectedMethod = document.querySelector('input[name="paymentMethod"]:checked');
    
    if (!selectedMethod || selectedMethod.value !== 'ewallet') {
        showNotification('Please select E-Wallet payment method first', 'error');
        return false;
    }
    
    if (qrContainer) {
        qrContainer.style.display = 'block';
        
        // Remove active class from all options
        document.querySelectorAll('.ewallet-option').forEach(opt => opt.classList.remove('active'));
        
        // Add active class to clicked option - try multiple methods
        let clickedElement = null;
        if (event) {
            clickedElement = event.currentTarget || event.target?.closest('.ewallet-option');
        }
        // Fallback: find by provider data attribute
        if (!clickedElement) {
            clickedElement = document.querySelector(`.ewallet-option[data-provider="${provider}"]`);
        }
        // Last resort: find by onclick attribute match
        if (!clickedElement) {
            document.querySelectorAll('.ewallet-option').forEach(opt => {
                if (opt.getAttribute('onclick') && opt.getAttribute('onclick').includes(provider)) {
                    clickedElement = opt;
                }
            });
        }
        
        if (clickedElement) {
            clickedElement.classList.add('active');
        }
        
        // Calculate total for QR
        const subtotal = cart.reduce((sum, item) => {
            const itemPrice = item.discountedPrice || item.price;
            return sum + (itemPrice * item.quantity);
        }, 0);
        const tax = subtotal * 0.06;
        const total = subtotal + tax;
        
        if (totalElement) {
            totalElement.textContent = total.toFixed(2);
        }
        
        // Update QR with provider info
        const qrDisplay = document.getElementById('ewalletQRCode');
        if (qrDisplay) {
            // Remove previous provider classes
            qrDisplay.className = 'qr-code-placeholder';
            qrDisplay.classList.add(provider);
            
            // Update QR grid if empty
            const qrGrid = qrDisplay.querySelector('.qr-grid');
            if (qrGrid && (!qrGrid.innerHTML || qrGrid.innerHTML.trim() === '')) {
                qrGrid.innerHTML = generateQRPlaceholder();
            }
        }
    }
    return false;
}

// Format card number input
function formatCardNumber(input) {
    let value = input.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    if (formattedValue.length > 19) formattedValue = formattedValue.substr(0, 19);
    input.value = formattedValue;
    
    // Detect card type
    const cardNumber = value.replace(/\s/g, '');
    const cardIcons = document.querySelectorAll('.card-icon');
    cardIcons.forEach(icon => icon.classList.remove('active'));
    
    if (cardNumber.startsWith('4')) {
        document.querySelector('.card-icon.visa')?.classList.add('active');
    } else if (cardNumber.startsWith('5') || cardNumber.startsWith('2')) {
        document.querySelector('.card-icon.mastercard')?.classList.add('active');
    } else if (cardNumber.startsWith('3')) {
        document.querySelector('.card-icon.amex')?.classList.add('active');
    }
}

// Format expiry date
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Validate and process card payment
function validateCardPayment() {
    const cardNumber = document.getElementById('cardNumber')?.value.replace(/\s/g, '');
    const cardExpiry = document.getElementById('cardExpiry')?.value;
    const cardCVV = document.getElementById('cardCVV')?.value;
    const cardName = document.getElementById('cardName')?.value;
    
    if (!cardNumber || cardNumber.length < 13 || cardNumber.length > 19) {
        showNotification('Please enter a valid card number', 'error');
        return false;
    }
    
    if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        showNotification('Please enter a valid expiry date (MM/YY)', 'error');
        return false;
    }
    
    const [month, year] = cardExpiry.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    if (parseInt(month) < 1 || parseInt(month) > 12) {
        showNotification('Please enter a valid month', 'error');
        return false;
    }
    
    if (parseInt(year) < currentYear || (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
        showNotification('Card has expired', 'error');
        return false;
    }
    
    if (!cardCVV || cardCVV.length < 3 || cardCVV.length > 4) {
        showNotification('Please enter a valid CVV', 'error');
        return false;
    }
    
    if (!cardName || cardName.length < 3) {
        showNotification('Please enter cardholder name', 'error');
        return false;
    }
    
    return true;
}

function processPayment() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }
    
    const paymentMethodInput = document.querySelector('input[name="paymentMethod"]:checked');
    if (!paymentMethodInput) {
        showNotification('Please select a payment method', 'error');
        return;
    }
    
    const paymentMethod = paymentMethodInput.value;
    
    // Validate card payment if selected
    if (paymentMethod === 'card') {
        if (!validateCardPayment()) {
            return;
        }
    }
    
    // For QR/e-wallet, check if QR is displayed
    if ((paymentMethod === 'qr' || paymentMethod === 'ewallet')) {
        const qrContainer = document.getElementById('ewalletQRContainer') || document.getElementById('bankQRCode');
        if (!qrContainer || qrContainer.style.display === 'none') {
            if (paymentMethod === 'ewallet') {
                showNotification('Please select an e-wallet provider first', 'error');
                return;
            }
        }
    }
    
    // Show loading state
    const confirmBtn = document.querySelector('.confirm-payment-btn');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Processing Payment...';
    }
    
    // Simulate payment processing
    setTimeout(() => {
        const subtotal = cart.reduce((sum, item) => {
            const itemPrice = item.discountedPrice || item.price;
            return sum + (itemPrice * item.quantity);
        }, 0);
        const tax = subtotal * 0.06;
        const total = subtotal + tax;
        
        // Generate receipt
        const receipt = generateReceipt(paymentMethod, subtotal, tax, total);
        
        // Save order to user history
        if (currentUser) {
            if (!currentUser.orders) currentUser.orders = [];
            const orderId = receipt.orderId;
            currentUser.orders.push({
                orderId: orderId,
                date: new Date().toISOString(),
                items: [...cart],
                subtotal: subtotal,
                tax: tax,
                total: total,
                paymentMethod: paymentMethod,
                receipt: receipt
            });
            
            // Update user total spent and points
            currentUser.totalSpent += total;
            currentUser.points += Math.floor(total); // 1 point per RM spent
            
            // Upgrade tier if spent enough
            if (currentUser.totalSpent >= 500 && currentUser.memberTier === 'Standard') {
                currentUser.memberTier = 'Gold';
                currentUser.discountPercent = 15;
                showNotification('🎉 Congratulations! You\'ve been upgraded to Gold Member! 15% discount unlocked!', 'success');
            } else if (currentUser.totalSpent >= 1000 && currentUser.memberTier === 'Gold') {
                currentUser.memberTier = 'Platinum';
                currentUser.discountPercent = 20;
                showNotification('👑 Congratulations! You\'ve been upgraded to Platinum Member! 20% discount unlocked!', 'success');
            }
            
            saveCurrentUser();
            saveUsers();
        }
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();
        
        // Close checkout modal
        closeCheckoutModal();
        
        // Show success notification
        showNotification(`Payment successful! Order ${receipt.orderId} has been confirmed. 🎉`, 'success');
        
        // Show receipt after short delay
        setTimeout(() => {
            showReceipt(receipt);
        }, 500);
    }, 1500);
}

function generateReceipt(paymentMethod, subtotal, tax, total) {
    const orderId = 'MX' + Date.now();
    const date = new Date();
    
    // Calculate original total and discount
    const originalSubtotal = cart.reduce((sum, item) => {
        return sum + ((item.originalPrice || item.price) * item.quantity);
    }, 0);
    const totalDiscount = originalSubtotal - subtotal;
    
    const receipt = {
        orderId: orderId,
        date: date.toLocaleString('en-MY', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        }),
        items: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            originalPrice: item.originalPrice || item.price,
            price: item.discountedPrice || item.price,
            total: (item.discountedPrice || item.price) * item.quantity,
            discount: item.discount || 0
        })),
        originalSubtotal: originalSubtotal,
        subtotal: subtotal,
        discount: totalDiscount,
        tax: tax,
        total: total,
        paymentMethod: paymentMethod,
        customerName: currentUser ? currentUser.name : 'Guest',
        customerEmail: currentUser ? currentUser.email : '',
        memberDiscount: currentUser && currentUser.isMember ? (currentUser.discountPercent || 10) : 0,
        pointsEarned: Math.floor(total),
        storeLocation: 'MinXu KLCC'
    };
    
    return receipt;
}

function showReceipt(receipt) {
    const memberDiscountDisplay = receipt.discount > 0 ? `
        <div class="receipt-row receipt-discount">
            <span>Member Discount (${receipt.memberDiscount}%):</span>
            <span style="color: #2ECC71; font-weight: 700;">-RM ${receipt.discount.toFixed(2)}</span>
        </div>
        <div class="receipt-row">
            <span>Subtotal (After Discount):</span>
            <span>RM ${receipt.subtotal.toFixed(2)}</span>
        </div>
    ` : `
        <div class="receipt-row">
            <span>Subtotal:</span>
            <span>RM ${receipt.subtotal.toFixed(2)}</span>
        </div>
    `;
    
    const receiptHTML = `
        <div class="receipt-modal" id="receiptModal">
            <div class="receipt-content">
                <button class="close-receipt" onclick="closeReceipt()">✕</button>
                <div class="receipt-header">
                    <div class="receipt-logo">🍦 MinXu</div>
                    <div class="receipt-title">Payment Receipt</div>
                    <div class="receipt-status">✅ Payment Successful</div>
                </div>
                
                <div class="receipt-body">
                    <div class="receipt-info">
                        <div class="receipt-row">
                            <span><strong>Order ID:</strong></span>
                            <span><strong>${receipt.orderId}</strong></span>
                        </div>
                        <div class="receipt-row">
                            <span>Date & Time:</span>
                            <span>${receipt.date}</span>
                        </div>
                        <div class="receipt-row">
                            <span>Store Location:</span>
                            <span>${receipt.storeLocation}</span>
                        </div>
                        <div class="receipt-row">
                            <span>Customer:</span>
                            <span>${receipt.customerName}</span>
                        </div>
                        ${receipt.customerEmail ? `<div class="receipt-row"><span>Email:</span><span>${receipt.customerEmail}</span></div>` : ''}
                    </div>
                    
                    <div class="receipt-items">
                        <div class="receipt-section-title">Ordered Items:</div>
                        ${receipt.items.map(item => `
                            <div class="receipt-item">
                                <div class="receipt-item-details">
                                    <div class="receipt-item-name">${item.name} × ${item.quantity}</div>
                                    ${item.discount > 0 ? `
                                        <div class="receipt-item-discount-info">
                                            <span style="text-decoration: line-through; color: #999; font-size: 12px;">RM ${item.originalPrice.toFixed(2)}</span>
                                            <span style="color: #2ECC71; font-size: 12px; margin-left: 8px;">-${item.discount}% OFF</span>
                                        </div>
                                    ` : ''}
                                </div>
                                <div class="receipt-item-price">RM ${item.total.toFixed(2)}</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="receipt-totals">
                        ${receipt.originalSubtotal > receipt.subtotal ? `
                            <div class="receipt-row">
                                <span>Original Subtotal:</span>
                                <span style="text-decoration: line-through; color: #999;">RM ${receipt.originalSubtotal.toFixed(2)}</span>
                            </div>
                        ` : ''}
                        ${memberDiscountDisplay}
                        <div class="receipt-row">
                            <span>Service Tax (6%):</span>
                            <span>RM ${receipt.tax.toFixed(2)}</span>
                        </div>
                        <div class="receipt-row receipt-total">
                            <span><strong>Total Amount:</strong></span>
                            <span><strong>RM ${receipt.total.toFixed(2)}</strong></span>
                        </div>
                        <div class="receipt-row receipt-payment-method">
                            <span>Payment Method:</span>
                            <span><strong>${getPaymentMethodName(receipt.paymentMethod)}</strong></span>
                        </div>
                    </div>
                    
                    ${receipt.pointsEarned > 0 ? `
                        <div class="receipt-points-section">
                            <div class="receipt-points-badge">
                                <span>🏆</span>
                                <div>
                                    <div class="receipt-points-earned">+${receipt.pointsEarned} Points Earned!</div>
                                    ${currentUser ? `<div class="receipt-points-total">Total Points: ${currentUser.points}</div>` : ''}
                                </div>
                            </div>
                        </div>
                    ` : ''}
                    
                    <div class="receipt-footer">
                        <p class="receipt-thankyou">Thank you for your purchase! 🙏</p>
                        <p class="receipt-note">📋 Please present this receipt at the store counter to collect your order</p>
                        <p class="receipt-support">For any inquiries, contact us at: minxuhq@gmail.com</p>
                        <div class="receipt-qr-placeholder">
                            <div style="width: 120px; height: 120px; background: #f0f0f0; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 20px auto; border: 2px dashed #999;">
                                <div style="text-align: center; color: #999; font-size: 12px;">
                                    QR Code<br>${receipt.orderId}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="receipt-actions">
                    <button class="print-receipt-btn" onclick="printReceipt()">🖨️ Print Receipt</button>
                    <button class="download-receipt-btn" onclick="downloadReceipt()">💾 Download PDF</button>
                    <button class="close-receipt-btn" onclick="closeReceipt()">Close</button>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing receipt modal if any
    const existingReceipt = document.getElementById('receiptModal');
    if (existingReceipt) existingReceipt.remove();
    
    document.body.insertAdjacentHTML('beforeend', receiptHTML);
    document.getElementById('receiptModal').classList.add('active');
}

function getPaymentMethodName(method) {
    const methods = {
        'cash': 'Cash',
        'card': 'Credit/Debit Card',
        'ewallet': 'E-Wallet',
        'qr': 'QR Code Payment'
    };
    return methods[method] || method;
}

function closeReceipt() {
    const receiptModal = document.getElementById('receiptModal');
    if (receiptModal) {
        receiptModal.classList.remove('active');
        setTimeout(() => receiptModal.remove(), 300);
    }
    showNotification('Order placed successfully! 🎉', 'success');
}

function printReceipt() {
    const receiptContent = document.querySelector('.receipt-content');
    if (receiptContent) {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
                <head>
                    <title>Receipt - MinXu</title>
                    <style>
                        * { margin: 0; padding: 0; box-sizing: border-box; }
                        body { 
                            font-family: 'Arial', sans-serif; 
                            padding: 20px; 
                            background: white;
                        }
                        .receipt-content { 
                            max-width: 400px; 
                            margin: 0 auto;
                            background: white;
                            padding: 30px;
                            border: 2px solid #ddd;
                        }
                        .receipt-header {
                            text-align: center;
                            border-bottom: 2px solid #000;
                            padding-bottom: 15px;
                            margin-bottom: 20px;
                        }
                        .receipt-logo {
                            font-size: 28px;
                            font-weight: bold;
                            margin-bottom: 10px;
                        }
                        .receipt-row {
                            display: flex;
                            justify-content: space-between;
                            padding: 5px 0;
                            border-bottom: 1px dashed #ddd;
                        }
                        .receipt-item {
                            display: flex;
                            justify-content: space-between;
                            padding: 8px 0;
                            border-bottom: 1px dashed #ddd;
                        }
                        .receipt-total {
                            border-top: 2px solid #000;
                            margin-top: 10px;
                            padding-top: 10px;
                            font-weight: bold;
                            font-size: 18px;
                        }
                        @media print {
                            body { padding: 0; }
                            .receipt-content { border: none; }
                            .receipt-actions { display: none; }
                        }
                    </style>
                </head>
                <body>
                    ${receiptContent.innerHTML.replace(/<button[^>]*>.*?<\/button>/gi, '')}
                </body>
            </html>
        `);
        printWindow.document.close();
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
}

function downloadReceipt() {
    const receiptContent = document.querySelector('.receipt-content');
    if (!receiptContent) return;
    
    // Create a print-friendly version
    const printContent = receiptContent.cloneNode(true);
    const buttons = printContent.querySelectorAll('.receipt-actions, button');
    buttons.forEach(btn => btn.remove());
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
            <head>
                <title>Receipt - MinXu</title>
                <style>
                    * { margin: 0; padding: 0; box-sizing: border-box; }
                    body { font-family: Arial, sans-serif; padding: 20px; background: white; }
                    .receipt-content { max-width: 400px; margin: 0 auto; }
                </style>
            </head>
            <body>
                ${printContent.innerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    
    showNotification('Receipt ready for download/printing!', 'success');
}

// ========================================
// MENU PAGE - Horizontal Category Slider
// ========================================

function initializeMenuPage() {
    // Initialize category slider if exists
    const categorySlider = document.getElementById('categorySlider');
    if (categorySlider) {
        // Slider is ready
        console.log('Menu page initialized');
    }
}

// Horizontal scroll functions for menu categories
function scrollCategoriesLeft() {
    const wrapper = document.getElementById('categoryScrollWrapper');
    if (wrapper) {
        wrapper.scrollBy({
            left: -350,
            behavior: 'smooth'
        });
    }
}

function scrollCategoriesRight() {
    const wrapper = document.getElementById('categoryScrollWrapper');
    if (wrapper) {
        wrapper.scrollBy({
            left: 350,
            behavior: 'smooth'
        });
    }
}

function scrollCategories(direction) {
    const slider = document.querySelector('.category-slider-track');
    if (!slider) return;
    
    const scrollAmount = 300;
    if (direction === 'left') {
        slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
        slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
}

function showMenuCategory(categoryId) {
    const menuItemsDisplay = document.getElementById('menuItemsDisplay');
    const categorySliderSection = document.querySelector('.category-slider-section');
    const categorySectionEnhanced = document.querySelector('.category-section-enhanced');
    
    if (!menuItemsDisplay) return;
    
    // Show menu items display, hide category selector
    menuItemsDisplay.style.display = 'block';
    if (categorySliderSection) categorySliderSection.style.display = 'none';
    if (categorySectionEnhanced) categorySectionEnhanced.style.display = 'none';
    
    // Hide all category menus
    const allMenus = document.querySelectorAll('.menu-category-items');
    allMenus.forEach(menu => menu.style.display = 'none');
    
    // Show selected category
    const selectedMenu = document.getElementById(categoryId + '-menu');
    if (selectedMenu) {
        selectedMenu.style.display = 'block';
    }
    
    // Update title
    const titles = {
        'ice-cream': 'Ice Cream Collection',
        'milk-tea': 'Milk Tea Selection',
        'ai-scream': 'Ai-Scream Specials',
        'fruit-tea': 'Fruit Tea Fresh Selection',
        'coffee': 'Premium Coffee Collection'
    };
    
    const descriptions = {
        'ice-cream': 'Choose from our delicious ice cream flavors - 8 amazing options!',
        'milk-tea': 'Fresh brewed milk teas made with premium ingredients - 8 varieties!',
        'ai-scream': 'Special sundaes and premium desserts - 8 indulgent treats!',
        'fruit-tea': 'Refreshing fruit teas with real fruit pieces - 8 fruity flavors!',
        'coffee': 'Premium coffee beverages for coffee lovers - 8 specialty drinks!'
    };
    
    const categoryTitle = document.getElementById('currentCategoryTitle');
    const categoryDesc = document.getElementById('currentCategoryDesc');
    
    if (categoryTitle) {
        categoryTitle.textContent = titles[categoryId] || 'Menu Items';
    }
    
    if (categoryDesc) {
        categoryDesc.textContent = descriptions[categoryId] || '';
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToCategories() {
    const menuItemsDisplay = document.getElementById('menuItemsDisplay');
    const categorySliderSection = document.querySelector('.category-slider-section');
    const categorySectionEnhanced = document.querySelector('.category-section-enhanced');
    
    if (menuItemsDisplay) menuItemsDisplay.style.display = 'none';
    if (categorySliderSection) categorySliderSection.style.display = 'block';
    if (categorySectionEnhanced) categorySectionEnhanced.style.display = 'block';
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========================================
// NOTIFICATIONS
// ========================================

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    const bgColor = type === 'success' 
        ? 'linear-gradient(135deg, #4CAF50, #45a049)' 
        : 'linear-gradient(135deg, #E63946, #FF6B9D)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 4000;
        animation: slideInRight 0.5s ease;
        max-width: 350px;
        font-weight: 600;
    `;
    
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 3000);
}

// Add CSS animations if not already added
if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ========================================
// CONTACT FORM
// ========================================

function handleContactForm(event) {
    if (event) event.preventDefault();
    
    const name = document.getElementById('contactName')?.value;
    const email = document.getElementById('contactEmail')?.value;
    const subject = document.getElementById('contactSubject')?.value;
    const message = document.getElementById('contactMessage')?.value;
    
    if (name && email && subject && message) {
        showNotification(`Thank you, ${name}! We'll contact you at ${email} soon. 📧`, 'success');
        if (event) event.target.reset();
    } else {
        showNotification('Please fill in all required fields', 'error');
    }
}

// ========================================
// FIND US PAGE - Google Maps
// ========================================

function getDirections(storeName) {
    // Open Google Maps with directions
    const address = encodeURIComponent('Suria KLCC, Kuala Lumpur City Centre, 50088 Kuala Lumpur, Malaysia');
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
}

function searchStores() {
    const searchInput = document.getElementById('storeSearch');
    if (searchInput) {
        const query = searchInput.value;
        if (query) {
            showNotification(`Searching for stores near "${query}"...`, 'success');
            // In a real implementation, this would filter stores
        }
    }
}

// ========================================
// PAYMENT METHOD HELPERS - Functions already defined above, no duplicates needed
// ========================================

// ========================================
// REVIEW PAGE FUNCTIONS
// ========================================

function openReviewForm() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.style.display = 'flex';
    }
}

function closeReviewForm() {
    const modal = document.getElementById('reviewModal');
    if (modal) {
        modal.style.display = 'none';
    }
}

function filterReviews(rating) {
    const reviewCards = document.querySelectorAll('.review-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active filter button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    // Filter reviews with animation
    reviewCards.forEach((card, index) => {
        if (rating === 'all' || card.dataset.rating === rating) {
            setTimeout(() => {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease-out';
            }, index * 50);
        } else {
            card.style.display = 'none';
        }
    });
}

function markHelpful(button) {
    if (button.classList.contains('active')) {
        return; // Already marked
    }
    
    button.classList.add('active');
    const currentText = button.innerHTML;
    const match = currentText.match(/\((\d+)\)/);
    if (match) {
        const count = parseInt(match[1]) + 1;
        button.innerHTML = `<span>👍</span> Helpful (${count})`;
    }
    
    showNotification('Thank you for your feedback!', 'success');
}

function loadMoreReviews() {
    showNotification('Loading more reviews...', 'success');
    // In a real implementation, this would load more reviews from a server
    setTimeout(() => {
        showNotification('No more reviews to load', 'error');
    }, 1000);
}

// Animate rating bars on page load
function animateRatingBars() {
    const ratingBars = document.querySelectorAll('.rating-bar');
    ratingBars.forEach((bar, index) => {
        setTimeout(() => {
            const percent = bar.dataset.percent || 0;
            const fill = bar.querySelector('.fill');
            if (fill) {
                fill.style.width = percent + '%';
            }
        }, index * 200);
    });
}

// Star rating input
document.addEventListener('DOMContentLoaded', function() {
    const stars = document.querySelectorAll('.star');
    const ratingInput = document.getElementById('ratingValue');
    
    if (stars.length > 0) {
        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                const rating = index + 1;
                if (ratingInput) ratingInput.value = rating;
                
                // Update star display
                stars.forEach((s, i) => {
                    if (i < rating) {
                        s.textContent = '⭐';
                        s.style.transform = 'scale(1.2)';
                        setTimeout(() => {
                            s.style.transform = 'scale(1)';
                        }, 200);
                    } else {
                        s.textContent = '☆';
                    }
                });
            });
            
            // Hover effect
            star.addEventListener('mouseenter', function() {
                const hoverRating = index + 1;
                stars.forEach((s, i) => {
                    if (i < hoverRating) {
                        s.style.opacity = '1';
                    } else {
                        s.style.opacity = '0.5';
                    }
                });
            });
        });
        
        // Reset on mouse leave
        const starContainer = document.querySelector('.star-rating-input');
        if (starContainer) {
            starContainer.addEventListener('mouseleave', function() {
                const currentRating = ratingInput?.value || 0;
                stars.forEach((s, i) => {
                    if (i < currentRating) {
                        s.style.opacity = '1';
                    } else {
                        s.style.opacity = '1';
                    }
                });
            });
        }
    }
    
    // Review form submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const rating = document.getElementById('ratingValue')?.value;
            if (!rating || rating === '0') {
                showNotification('Please select a rating', 'error');
                return;
            }
            showNotification('Thank you for your review! It will be published after moderation.', 'success');
            closeReviewForm();
            reviewForm.reset();
            // Reset stars
            stars.forEach(s => {
                s.textContent = '☆';
            });
            if (ratingInput) ratingInput.value = '0';
        });
    }
    
    // Close modal when clicking outside
    const reviewModal = document.getElementById('reviewModal');
    if (reviewModal) {
        reviewModal.addEventListener('click', function(e) {
            if (e.target === reviewModal) {
                closeReviewForm();
            }
        });
    }
    
    // Animate rating bars
    animateRatingBars();
});

// ========================================
// FAQ ACCORDION FUNCTION
// ========================================

function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ========================================
// NEWSLETTER FUNCTION
// ========================================

function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    if (email) {
        showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
        event.target.reset();
    }
}

// ========================================
// FORM SUBMISSIONS - Event Listeners
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm(e);
        });
    }
    
    // Auto-update footer year
    updateFooterYear();
    
    // Initialize page-specific functions
    initializePage();
});

// Auto-update footer year - UNIFIED VERSION  
// Horizontal Banner Scrolling
let currentBannerIndex = 0;
const totalBanners = 4;

function scrollBanners(direction) {
    const container = document.getElementById('bannersContainer');
    if (!container) return;
    
    currentBannerIndex += direction;
    
    // Clamp index between 0 and totalBanners - 1
    if (currentBannerIndex < 0) {
        currentBannerIndex = 0;
    } else if (currentBannerIndex >= totalBanners) {
        currentBannerIndex = totalBanners - 1;
    }
    
    // Calculate translateX percentage (each banner is 25% of container width)
    const translateX = -(currentBannerIndex * 25);
    container.style.transform = `translateX(${translateX}%)`;
}

function updateFooterYear() {
    const currentYear = new Date().getFullYear().toString();
    const yearElements = document.querySelectorAll('#currentYear');
    yearElements.forEach(el => {
        if (el) el.textContent = currentYear;
    });
    
    // Also update any hardcoded years in copyright text
    const copyrightTexts = document.querySelectorAll('.copyright-text');
    copyrightTexts.forEach(el => {
        if (el && el.textContent) {
            // Update if contains 2025 or any 4-digit year in copyright
            const yearPattern = /\d{4}/;
            if (el.textContent.match(yearPattern)) {
                el.innerHTML = el.innerHTML.replace(yearPattern, currentYear);
            }
        }
    });
}

// Initialize page-specific functions - UNIFIED
function initializePage() {
    // Rating bars animation on review page
    animateRatingBars();
    
    // Initialize other page-specific features
    if (document.querySelector('.review-page-hero')) {
        // Review page specific initialization
    }
}

function filterReviews(rating) {
    // 1. Get all review cards and all filter buttons
    const reviews = document.querySelectorAll('.review-card-aesthetic');
    const buttons = document.querySelectorAll('.filter-btn');

    // 2. Update button active states (UI feedback)
    buttons.forEach(btn => {
        btn.classList.remove('active');
        // If the button's onclick contains the current rating, make it active
        if (btn.getAttribute('onclick').includes(`'${rating}'`)) {
            btn.classList.add('active');
        }
    });

    // 3. Filter the reviews
    reviews.forEach(card => {
        const cardRating = card.getAttribute('data-rating');

        if (rating === 'all') {
            // Show everything
            card.style.display = 'block';
        } else if (cardRating === rating) {
            // Show only matching stars
            card.style.display = 'block';
        } else {
            // Hide the rest
            card.style.display = 'none';
        }
    });
}


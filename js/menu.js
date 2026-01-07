// js/menu.js - Menu page filtering functionality

// Filter menu items by category
const filterButtons = document.querySelectorAll('.filter-btn');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get category
            const category = this.getAttribute('data-category');
            
            // Load filtered products
            loadFilteredMenu(category);
        });
    });
}

async function loadFilteredMenu(category) {
    try {
        let url = 'php/get-menu.php';
        if (category && category !== 'all') {
            url += `?category=${encodeURIComponent(category)}`;
        }
        
        const response = await fetch(url);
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
            container.innerHTML = '<p style="text-align: center; color: #666; grid-column: 1/-1;">No products found in this category.</p>';
        }
    } catch (error) {
        console.error('Error loading filtered menu:', error);
    }
}

// View cart function
function viewCart() {
    const cart = JSON.parse(localStorage.getItem('minxu_cart')) || [];
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    let cartHTML = '<div style="padding: 20px;"><h2>Your Cart</h2><div style="margin: 20px 0;">';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        cartHTML += `
            <div style="display: flex; justify-content: space-between; margin: 10px 0; padding: 10px; background: #f5f5f5; border-radius: 5px;">
                <span>${item.name} x ${item.quantity}</span>
                <span>RM ${itemTotal.toFixed(2)}</span>
            </div>
        `;
    });
    
    cartHTML += `</div><div style="border-top: 2px solid #333; padding-top: 10px; font-weight: bold; font-size: 1.2rem;">Total: RM ${total.toFixed(2)}</div>`;
    cartHTML += '<button onclick="clearCart()" style="margin-top: 20px; padding: 10px 20px; background: #f44336; color: white; border: none; border-radius: 5px; cursor: pointer;">Clear Cart</button></div>';
    
    // Create modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        border-radius: 15px;
        position: relative;
    `;
    
    modalContent.innerHTML = cartHTML;
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = `
        position: absolute;
        top: 10px;
        right: 10px;
        background: none;
        border: none;
        font-size: 2rem;
        cursor: pointer;
        color: #666;
    `;
    closeBtn.onclick = () => modal.remove();
    
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
}

function clearCart() {
    if (confirm('Are you sure you want to clear your cart?')) {
        localStorage.removeItem('minxu_cart');
        updateCartCount();
        location.reload();
    }
}
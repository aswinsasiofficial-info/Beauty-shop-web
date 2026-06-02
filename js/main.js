// Cart functionality using LocalStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Cart functions
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    updateCartCount();
    showToast('Item added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    loadCart(); // Refresh cart display
}

function updateCartCount() {
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
    });
    
    // Hide/show checkout button based on cart
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.style.display = cart.length > 0 ? 'block' : 'none';
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartCount();
}

// UI Functions
function loadFeaturedProducts() {
    const featuredProducts = getFeaturedProducts();
    const container = document.getElementById('featured-products');
    
    if (!container) return;
    
    container.innerHTML = featuredProducts.map(product => `
        <div class="col-md-3 col-6 mb-4">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.category}</p>
                    <div class="mt-auto">
                        <div class="price mb-2">$${product.price.toFixed(2)}</div>
                        <button class="btn btn-primary btn-sm w-100 mb-2" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart me-1"></i>Add to Cart
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-outline-secondary btn-sm w-100">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadProducts() {
    const container = document.getElementById('products-grid');
    const resultsCount = document.getElementById('results-count');
    
    if (!container) return;
    
    // Get selected category
    const selectedCategory = document.querySelector('input[name="categoryFilter"]:checked')?.value || 'all';
    
    // Add event listener to filter buttons
    document.querySelectorAll('input[name="categoryFilter"]').forEach(radio => {
        radio.addEventListener('change', loadProducts);
    });
    
    const filteredProducts = getProductsByCategory(selectedCategory);
    
    if (resultsCount) {
        resultsCount.textContent = filteredProducts.length;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="col-md-4 col-6 mb-4">
            <div class="card product-card h-100">
                <img src="${product.image}" class="card-img-top" alt="${product.name}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.category}</p>
                    <div class="mt-auto">
                        <div class="price mb-2">$${product.price.toFixed(2)}</div>
                        <button class="btn btn-primary btn-sm w-100 mb-2" onclick="addToCart(${product.id})">
                            <i class="fas fa-shopping-cart me-1"></i>Add to Cart
                        </button>
                        <a href="product-detail.html?id=${product.id}" class="btn btn-outline-secondary btn-sm w-100">
                            View Details
                        </a>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function loadProductDetail(productId) {
    const product = getProductById(productId);
    const container = document.getElementById('product-detail-container');
    
    if (!container || !product) {
        window.location.href = 'products.html';
        return;
    }
    
    container.innerHTML = `
        <div class="col-md-6">
            <img src="${product.image}" class="img-fluid rounded" alt="${product.name}">
        </div>
        <div class="col-md-6">
            <h1>${product.name}</h1>
            <p class="text-muted">${product.category}</p>
            <div class="price display-4 mb-3">$${product.price.toFixed(2)}</div>
            <p class="lead">${product.description}</p>
            <div class="mt-4">
                <button class="btn btn-primary btn-lg me-3" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart me-2"></i>Add to Cart
                </button>
                <a href="products.html" class="btn btn-outline-secondary btn-lg">
                    <i class="fas fa-arrow-left me-2"></i>Back to Products
                </a>
            </div>
        </div>
    `;
}

function loadCart() {
    const container = document.getElementById('cart-items');
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-shopping-cart fa-3x mb-3 text-muted"></i>
                <h4>Your cart is empty</h4>
                <p class="text-muted">Add some products to your cart to get started.</p>
                <a href="products.html" class="btn btn-primary">Shop Now</a>
            </div>
        `;
        if (subtotalElement) subtotalElement.textContent = '$0.00';
        if (totalElement) totalElement.textContent = '$0.00';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="row align-items-center mb-3 pb-3 border-bottom">
            <div class="col-3">
                <img src="${item.image}" class="img-fluid rounded" alt="${item.name}">
            </div>
            <div class="col-5">
                <h5>${item.name}</h5>
                <p class="text-muted mb-0">Price: $${item.price.toFixed(2)}</p>
            </div>
            <div class="col-2">
                <div class="quantity-controls">
                    <span class="fw-bold">Qty: ${item.quantity}</span>
                </div>
            </div>
            <div class="col-2 text-end">
                <div class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="btn btn-sm btn-outline-danger mt-2" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `).join('');
    
    const total = getCartTotal();
    if (subtotalElement) subtotalElement.textContent = `$${total.toFixed(2)}`;
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

function loadCheckout() {
    const container = document.getElementById('order-summary');
    const totalElement = document.getElementById('order-total');
    
    if (!container) return;
    
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="row mb-2">
            <div class="col-2">
                <img src="${item.image}" class="img-fluid rounded" alt="${item.name}">
            </div>
            <div class="col-6">
                <h6>${item.name}</h6>
                <small class="text-muted">Qty: ${item.quantity}</small>
            </div>
            <div class="col-4 text-end">
                $${(item.price * item.quantity).toFixed(2)}
            </div>
        </div>
    `).join('');
    
    const total = getCartTotal();
    if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
}

function placeOrder() {
    if (cart.length === 0) return;
    
    // Generate order ID
    const orderId = 'ORD-' + Date.now();
    
    // Show success modal
    document.getElementById('order-id').textContent = orderId;
    const modal = new bootstrap.Modal(document.getElementById('orderSuccessModal'));
    modal.show();
    
    // Clear cart after successful order
    clearCart();
    
    // Update UI
    updateCartCount();
    
    // Reset form
    document.getElementById('checkout-form').reset();
}

function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast align-items-center text-white bg-success border-0 position-fixed bottom-0 end-0 m-3';
    toast.role = 'alert';
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // Initialize and show toast
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast after it's hidden
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
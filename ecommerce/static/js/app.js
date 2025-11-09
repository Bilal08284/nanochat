const API_BASE = '/api';
let currentUser = null;
let authToken = null;

function getAuthHeaders() {
    if (authToken) {
        return {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
        };
    }
    return {
        'Content-Type': 'application/json'
    };
}

async function checkAuth() {
    const token = localStorage.getItem('authToken');
    if (token) {
        authToken = token;
        try {
            const response = await fetch(`${API_BASE}/auth/me`, {
                headers: getAuthHeaders()
            });
            if (response.ok) {
                currentUser = await response.json();
                updateAuthUI();
                return true;
            } else {
                localStorage.removeItem('authToken');
                authToken = null;
            }
        } catch (error) {
            console.error('Auth check failed:', error);
        }
    }
    return false;
}

function updateAuthUI() {
    const authLinks = document.getElementById('authLinks');
    if (currentUser) {
        authLinks.innerHTML = `
            <span>Welcome, ${currentUser.username}!</span>
            <a href="#" onclick="logout()">Logout</a>
        `;
    } else {
        authLinks.innerHTML = `
            <a href="#" onclick="showLoginModal()">Login</a>
            <a href="#" onclick="showRegisterModal()">Register</a>
        `;
    }
}

function showLoginModal() {
    const modal = document.getElementById('authModal');
    const modalTitle = document.getElementById('modalTitle');
    const authForm = document.getElementById('authForm');
    
    modalTitle.textContent = 'Login';
    authForm.innerHTML = `
        <div class="form-group">
            <label>Username</label>
            <input type="text" id="username" required>
        </div>
        <div class="form-group">
            <label>Password</label>
            <input type="password" id="password" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">Login</button>
        <p style="text-align: center; margin-top: 1rem;">
            Don't have an account? <a href="#" onclick="showRegisterModal()">Register</a>
        </p>
    `;
    
    authForm.onsubmit = handleLogin;
    modal.classList.add('active');
}

function showRegisterModal() {
    const modal = document.getElementById('authModal');
    const modalTitle = document.getElementById('modalTitle');
    const authForm = document.getElementById('authForm');
    
    modalTitle.textContent = 'Register';
    authForm.innerHTML = `
        <div class="form-group">
            <label>Email</label>
            <input type="email" id="email" required>
        </div>
        <div class="form-group">
            <label>Username</label>
            <input type="text" id="username" required>
        </div>
        <div class="form-group">
            <label>Password</label>
            <input type="password" id="password" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width: 100%;">Register</button>
        <p style="text-align: center; margin-top: 1rem;">
            Already have an account? <a href="#" onclick="showLoginModal()">Login</a>
        </p>
    `;
    
    authForm.onsubmit = handleRegister;
    modal.classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

async function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
        if (response.ok) {
            const data = await response.json();
            authToken = data.access_token;
            localStorage.setItem('authToken', authToken);
            await checkAuth();
            closeModal('authModal');
            showAlert('Login successful!', 'success');
            if (window.location.pathname === '/cart' || window.location.pathname === '/checkout') {
                location.reload();
            }
        } else {
            const error = await response.json();
            showAlert(error.detail || 'Login failed', 'error');
        }
    } catch (error) {
        showAlert('Login failed. Please try again.', 'error');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const response = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, username, password })
        });
        
        if (response.ok) {
            showAlert('Registration successful! Please login.', 'success');
            showLoginModal();
        } else {
            const error = await response.json();
            showAlert(error.detail || 'Registration failed', 'error');
        }
    } catch (error) {
        showAlert('Registration failed. Please try again.', 'error');
    }
}

function logout() {
    localStorage.removeItem('authToken');
    authToken = null;
    currentUser = null;
    updateAuthUI();
    showAlert('Logged out successfully', 'success');
    if (window.location.pathname !== '/') {
        window.location.href = '/';
    }
}

async function loadProducts(category = null, search = null) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '<div class="loading"><div class="spinner"></div></div>';
    
    try {
        let url = `${API_BASE}/products?limit=50`;
        if (category) url += `&category=${category}`;
        if (search) url += `&search=${search}`;
        
        const response = await fetch(url);
        const products = await response.json();
        
        if (products.length === 0) {
            productsGrid.innerHTML = `
                <div class="empty-state">
                    <h2>No products found</h2>
                    <p>Try adjusting your filters or search terms</p>
                </div>
            `;
            return;
        }
        
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card" onclick="viewProduct(${product.id})">
                <img src="${product.image_url}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">$${product.price.toFixed(2)}</span>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (error) {
        productsGrid.innerHTML = '<div class="empty-state"><h2>Error loading products</h2></div>';
    }
}

function viewProduct(productId) {
    window.location.href = `/product/${productId}`;
}

async function addToCart(productId, quantity = 1) {
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE}/cart/add`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ product_id: productId, quantity })
        });
        
        if (response.ok) {
            showAlert('Added to cart!', 'success');
            updateCartCount();
        } else {
            showAlert('Failed to add to cart', 'error');
        }
    } catch (error) {
        showAlert('Failed to add to cart', 'error');
    }
}

async function updateCartCount() {
    if (!currentUser) return;
    
    try {
        const response = await fetch(`${API_BASE}/cart`, {
            headers: getAuthHeaders()
        });
        
        if (response.ok) {
            const cart = await response.json();
            const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
            const cartCount = document.getElementById('cartCount');
            if (cartCount) {
                cartCount.textContent = count;
                cartCount.style.display = count > 0 ? 'flex' : 'none';
            }
        }
    } catch (error) {
        console.error('Failed to update cart count:', error);
    }
}

function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '20px';
    alertDiv.style.right = '20px';
    alertDiv.style.zIndex = '10000';
    alertDiv.style.minWidth = '250px';
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.dataset.category;
            loadProducts(category === 'all' ? null : category);
        });
    });
}

function setupSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');
    
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const search = searchInput.value.trim();
            loadProducts(null, search || null);
        });
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const search = searchInput.value.trim();
                loadProducts(null, search || null);
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    await checkAuth();
    updateCartCount();
    
    if (document.getElementById('productsGrid')) {
        loadProducts();
        setupFilters();
        setupSearch();
    }
});

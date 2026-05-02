// Application State
class EasyShoping {
    constructor() {
        this.products = [];
        this.isAuthenticated = false;
        this.currentPage = 'home';
        this.cart = [];
        this.wishlist = [];
        this.init();
    }

    init() {
        this.loadProducts();
        this.loadCart();
        this.loadWishlist();
        this.bindEvents();
        this.showPage('home');
        this.renderProducts();
        this.initModal();
        this.createBubbles();
        this.updateCartCount();
    }

    // Create floating bubbles
    createBubbles() {
        const bubblesContainer = document.getElementById('bubbles');
        if (!bubblesContainer) return;

        // Clear existing bubbles
        bubblesContainer.innerHTML = '';

        // Create multiple bubbles
        for (let i = 0; i < 15; i++) {
            const bubble = document.createElement('div');
            bubble.className = 'bubble';
            
            // Random properties
            const size = Math.random() * 60 + 20; // 20-80px
            const left = Math.random() * 100; // 0-100%
            const delay = Math.random() * 15; // 0-15s delay
            const duration = Math.random() * 10 + 15; // 15-25s duration
            
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${left}%`;
            bubble.style.animationDelay = `${delay}s`;
            bubble.style.animationDuration = `${duration}s`;
            
            // Random gradient colors
            const colors = [
                'rgba(255, 107, 107, 0.1)',
                'rgba(78, 205, 196, 0.1)',
                'rgba(69, 183, 209, 0.1)',
                'rgba(150, 206, 180, 0.1)',
                'rgba(255, 234, 167, 0.1)'
            ];
            bubble.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            bubblesContainer.appendChild(bubble);
        }
    }

    // Cart Management
    loadCart() {
        const stored = localStorage.getItem('easyShopingCart');
        if (stored) {
            try {
                this.cart = JSON.parse(stored);
            } catch (e) {
                this.cart = [];
            }
        }
    }

    saveCart() {
        localStorage.setItem('easyShopingCart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    // Wishlist Management
    loadWishlist() {
        const stored = localStorage.getItem('easyShopingWishlist');
        if (stored) {
            try {
                this.wishlist = JSON.parse(stored);
            } catch (e) {
                this.wishlist = [];
            }
        }
    }

    saveWishlist() {
        localStorage.setItem('easyShopingWishlist', JSON.stringify(this.wishlist));
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = this.cart.length;
        }
    }

    // Storage Management
    loadProducts() {
        const stored = localStorage.getItem('easyShopingProducts');
        if (stored) {
            try {
                this.products = JSON.parse(stored);
            } catch (e) {
                this.products = [];
            }
        }
    }

    saveProducts() {
        localStorage.setItem('easyShopingProducts', JSON.stringify(this.products));
    }

    // Page Management
    showPage(pageName) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageName + 'Page');
        if (targetPage) {
            targetPage.classList.add('active');
        }

        this.currentPage = pageName;

        // Page-specific actions
        if (pageName === 'dashboard') {
            this.renderManagerProducts();
        }
    }

    // Event Binding
    bindEvents() {
        // Cart button
        document.getElementById('cartBtn').addEventListener('click', () => {
            this.openCart();
        });

        // Close cart
        document.getElementById('closeCart').addEventListener('click', () => {
            this.closeCart();
        });

        // Manager button
        document.getElementById('managerBtn').addEventListener('click', () => {
            this.showPage('login');
        });

        // Login form
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Back to home from login
        const backToHome = document.getElementById('backToHome');
        if (backToHome) {
            backToHome.addEventListener('click', () => {
                this.showPage('home');
            });
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.handleLogout();
            });
        }

        // Add product form
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddProduct();
            });
        }

        // Image upload preview
        const productImage = document.getElementById('productImage');
        if (productImage) {
            productImage.addEventListener('change', (e) => {
                this.handleImagePreview(e);
            });
        }

        // Search functionality (if elements exist)
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.toggleSearch();
            });
        }

        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }

        const clearSearch = document.getElementById('clearSearch');
        if (clearSearch) {
            clearSearch.addEventListener('click', () => {
                this.clearSearch();
            });
        }

        // Share functionality (if elements exist)
        const shareBtn = document.getElementById('shareBtn');
        if (shareBtn) {
            shareBtn.addEventListener('click', () => {
                this.openShareModal();
            });
        }

        const closeShare = document.getElementById('closeShare');
        if (closeShare) {
            closeShare.addEventListener('click', () => {
                this.closeShareModal();
            });
        }
    }

    // Cart Functions
    openCart() {
        document.getElementById('cartModal').classList.add('show');
        this.renderCart();
    }

    closeCart() {
        document.getElementById('cartModal').classList.remove('show');
    }

    addToCart(product) {
        const existingItem = this.cart.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1,
                price: Math.floor(Math.random() * 10000) + 1000 // Random price for demo
            });
        }
        this.saveCart();
        this.showSuccess('Product added to cart!');
        this.renderCart();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCart();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
            this.renderCart();
        }
    }

    renderCart() {
        const cartItems = document.querySelector('.cart-items');
        const cartTotal = document.getElementById('cartTotal');
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">🛒</div>
                    <h3>Your cart is empty</h3>
                    <p>Add items to cart to see them here</p>
                </div>
            `;
            cartTotal.textContent = '0';
            return;
        }

        let total = 0;
        let cartHTML = '';
        
        this.cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            cartHTML += `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <div class="cart-item-quantity">
                            <button onclick="app.updateCartQuantity('${item.id}', ${item.quantity - 1})" ${item.quantity <= 1 ? 'disabled' : ''}>-</button>
                            <span>${item.quantity}</span>
                            <button onclick="app.updateCartQuantity('${item.id}', ${item.quantity + 1})">+</button>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <button onclick="app.removeFromCart('${item.id}')" class="remove-item">✕</button>
                    </div>
                </div>
            `;
        });
        
        cartItems.innerHTML = cartHTML;
        cartTotal.textContent = `${this.cart.length} items`;
    }

        toggleSearch() {
        const searchBar = document.getElementById('searchBar');
        const searchInput = document.getElementById('searchInput');
        
        if (searchBar.style.display === 'none') {
            searchBar.style.display = 'flex';
            searchInput.focus();
        } else {
            searchBar.style.display = 'none';
            searchInput.value = '';
            this.renderProducts();
        }
    }

    handleSearch(query) {
        const filteredProducts = this.products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
        this.renderFilteredProducts(filteredProducts);
    }

    renderFilteredProducts(products) {
        const grid = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');
        
        grid.innerHTML = '';
        
        if (products.length === 0) {
            emptyState.style.display = 'block';
            emptyState.innerHTML = `
                <div class="empty-icon">🔍</div>
                <h3>No Products Found</h3>
                <p>Try searching with different keywords</p>
            `;
            return;
        }
        
        emptyState.style.display = 'none';
        products.forEach((product, index) => {
            const card = this.createProductCard(product, index);
            grid.appendChild(card);
        });
    }

    clearSearch() {
        document.getElementById('searchInput').value = '';
        this.renderProducts();
    }

    // Share functionality
    openShareModal() {
        document.getElementById('shareModal').classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    closeShareModal() {
        document.getElementById('shareModal').classList.remove('show');
        document.body.style.overflow = '';
    }
    initModal() {
        const modal = document.getElementById('imageModal');
        const closeBtn = document.querySelector('.modal-close');
        
        // Close modal when clicking close button
        closeBtn.addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal when clicking outside the modal content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal();
            }
        });

        // Close modal with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                this.closeModal();
            }
        });
    }

    // Modal functions
    openModal(product) {
        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');
        const modalName = document.getElementById('modalProductName');
        const modalDescription = document.getElementById('modalProductDescription');

        modalImage.src = product.image;
        modalName.textContent = product.name;
        modalDescription.textContent = product.description;

        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    closeModal() {
        const modal = document.getElementById('imageModal');
        modal.classList.remove('show');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Authentication
    handleLogin() {
        const passwordInput = document.getElementById('passwordInput');
        if (!passwordInput) {
            this.showError('Password input field not found');
            return;
        }
        
        const password = passwordInput.value;
        const correctPassword = 'abisheck7439';

        if (password === correctPassword) {
            this.isAuthenticated = true;
            passwordInput.value = '';
            this.showPage('dashboard');
            this.showSuccess('Login successful! Welcome to Manager Dashboard');
        } else {
            this.showError('Incorrect password. Please try again.');
            passwordInput.value = '';
            passwordInput.focus();
        }
    }

    handleLogout() {
        this.isAuthenticated = false;
        this.showPage('home');
        this.showSuccess('Logged out successfully!');
    }

    // Product Management
    async handleAddProduct() {
        const form = document.getElementById('addProductForm');
        if (!form) {
            this.showError('Add product form not found');
            return;
        }

        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) {
            this.showError('Submit button not found');
            return;
        }

        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');

        // Show loading state
        if (btnText) btnText.style.display = 'none';
        if (btnLoading) btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;

        try {
            const imageFile = document.getElementById('productImage')?.files[0];
            const productName = document.getElementById('productName')?.value?.trim();
            const description = document.getElementById('productDescription')?.value?.trim();
            const link = document.getElementById('productLink')?.value?.trim();

            // Validation
            if (!imageFile || !productName || !description || !link) {
                throw new Error('Please fill in all fields and select an image');
            }

            // Convert image to base64
            const imageData = await this.fileToBase64(imageFile);

            // Create product object
            const product = {
                id: Date.now().toString(),
                name: productName,
                description: description,
                image: imageData,
                link: link,
                createdAt: new Date().toISOString()
            };

            // Add to products array
            this.products.unshift(product);
            this.saveProducts();

            // Reset form
            form.reset();
            const imagePreview = document.getElementById('imagePreview');
            if (imagePreview) {
                imagePreview.innerHTML = '';
            }

            // Update displays
            this.renderProducts();
            this.renderManagerProducts();

            // Show success message
            this.showSuccess('Product added successfully!');

        } catch (error) {
            console.error('Add product error:', error);
            this.showError(error.message || 'Failed to add product');
        } finally {
            // Hide loading state
            if (btnText) btnText.style.display = 'inline';
            if (btnLoading) btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        }
    }

    // Image handling
    handleImagePreview(event) {
        const file = event.target.files[0];
        const preview = document.getElementById('imagePreview');

        if (!preview) {
            console.error('Image preview element not found');
            return;
        }

        if (file) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 100%; max-height: 200px; border-radius: 8px;">`;
                };
                reader.onerror = () => {
                    preview.innerHTML = '<span style="color: #ff6b6b;">Error loading image</span>';
                };
                reader.readAsDataURL(file);
            } else {
                preview.innerHTML = '<span style="color: #ff6b6b;">Please select an image file</span>';
                event.target.value = '';
            }
        } else {
            preview.innerHTML = '';
        }
    }

    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // Rendering
    renderProducts() {
        const grid = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');
        const loadingSpinner = document.getElementById('loadingSpinner');

        if (!grid) {
            console.error('Products grid not found');
            return;
        }

        // Show loading briefly for better UX
        if (loadingSpinner) {
            loadingSpinner.style.display = 'flex';
        }

        setTimeout(() => {
            grid.innerHTML = '';
            
            if (this.products.length === 0) {
                if (emptyState) {
                    emptyState.style.display = 'block';
                }
                if (loadingSpinner) {
                    loadingSpinner.style.display = 'none';
                }
                return;
            }
            
            if (emptyState) {
                emptyState.style.display = 'none';
            }
            if (loadingSpinner) {
                loadingSpinner.style.display = 'none';
            }

            this.products.forEach((product, index) => {
                const card = this.createProductCard(product, index);
                grid.appendChild(card);
            });
            
            // Update wishlist buttons after rendering
            this.updateWishlistButtons();
        }, 300);
    }

    createProductCard(product, index) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image" 
                 onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2Y4ZjlmYSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSIjNjY2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+SW1hZ2UgVW5hdmFpbGFibGU8L3RleHQ+PC9zdmc+'">
            <div class="product-content">
                <h3 class="product-name">${this.escapeHtml(product.name)}</h3>
                <p class="product-description">${this.escapeHtml(product.description)}</p>
                <div class="product-actions">
                    <button class="buy-btn" onclick="app.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})">Add to Cart</button>
                </div>
                <div class="buying-options">
                    <h4 class="options-title">🛒 Buying Options</h4>
                    <div class="product-link">
                        <span class="link-label">🔗</span>
                        <a href="${product.link}" target="_blank" class="buy-link" onclick="trackProductClick('${this.escapeHtml(product.name)}')">
                            ${product.link}
                        </a>
                    </div>
                </div>
            </div>
        `;

        // Add click event to image for modal
        const image = card.querySelector('.product-image');
        image.addEventListener('click', () => {
            this.openModal(product);
        });

        return card;
    }

    renderManagerProducts() {
        const list = document.getElementById('managerProductsList');
        if (!list) {
            console.error('Manager products list not found');
            return;
        }
        
        list.innerHTML = '';

        if (this.products.length === 0) {
            list.innerHTML = '<p style="text-align: center; color: rgba(255, 255, 255, 0.7); padding: 2rem;">No products added yet</p>';
            return;
        }

        this.products.forEach(product => {
            const item = document.createElement('div');
            item.className = 'manager-product-item';
            item.innerHTML = `
                <img src="${product.image}" alt="${product.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                <div class="manager-product-info">
                    <h4>${this.escapeHtml(product.name)}</h4>
                    <p>${this.escapeHtml(product.description)}</p>
                    <small>Added: ${new Date(product.createdAt).toLocaleDateString()}</small>
                </div>
                <button class="delete-product-btn" onclick="app.deleteProduct('${product.id}')">
                    <span>🗑️</span> Delete
                </button>
            `;
            list.appendChild(item);
        });
    }

    deleteProduct(productId) {
        if (confirm('Are you sure you want to delete this product?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveProducts();
            this.renderProducts();
            this.renderManagerProducts();
            this.showSuccess('Product deleted successfully!');
        }
    }

    // Utility Functions
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showMessage(message, type = 'success') {
        const messageEl = document.getElementById('successMessage');
        if (!messageEl) {
            console.error('Message element not found');
            return;
        }
        
        const messageText = messageEl.querySelector('.message-text');
        const messageIcon = messageEl.querySelector('.message-icon');

        if (messageText) messageText.textContent = message;
        if (messageIcon) messageIcon.textContent = type === 'success' ? '✅' : '❌';

        messageEl.classList.add('show');

        setTimeout(() => {
            messageEl.classList.remove('show');
        }, 3000);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EasyShoping();
    
    // Add sample products if no products exist
    if (window.app.products.length === 0) {
        addSampleProducts();
    }
});

// Add some sample products for demonstration
function addSampleProducts() {
    const sampleProducts = [
        {
            id: '1',
            name: 'Wireless Headphones',
            description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and superior sound quality.',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzI4YTc0NSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPldpcmVsZXNzIEhlYWRwaG9uZXM8L3RleHQ+PC9zdmc+',
            link: 'https://example.com/headphones',
            createdAt: new Date().toISOString()
        },
        {
            id: '2',
            name: 'Smart Watch',
            description: 'Advanced fitness tracking, heart rate monitoring, and smartphone integration in a sleek design.',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzIwYzk5NyIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPlNtYXJ0IFdhdGNoPC90ZXh0Pjwvc3ZnPg==',
            link: 'https://example.com/watch',
            createdAt: new Date().toISOString()
        },
        {
            id: '3',
            name: 'Laptop Pro',
            description: 'High-performance laptop with advanced graphics, long battery life, and premium build quality.',
            image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iIzQ0NDQ0NCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LXNpemU9IjE4IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPkxhcHRvcCBQcm88L3RleHQ+PC9zdmc+',
            link: 'https://example.com/laptop',
            createdAt: new Date().toISOString()
        }
    ];

    window.app.products = sampleProducts;
    window.app.saveProducts();
    window.app.renderProducts();
}

// Global functions for social sharing
function shareOnGoogle() {
    const url = window.location.href;
    const title = 'Easy Shoping - Your Online Shopping Destination';
    window.open(`https://www.google.com/search?q=${encodeURIComponent(title + ' ' + url)}`, '_blank');
}

function shareOnFacebook() {
    const url = window.location.href;
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
}

function shareOnTwitter() {
    const url = window.location.href;
    const text = 'Check out Easy Shoping - Amazing products and great deals!';
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
}

function shareOnWhatsApp() {
    const url = window.location.href;
    const text = 'Check out Easy Shoping - Amazing products and great deals!';
    window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
}

function copyLink() {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
        const app = new EasyShoping();
        app.showSuccess('Link copied to clipboard!');
    });
}

function trackProductClick(productName) {
    // Google Analytics event tracking
    if (typeof gtag !== 'undefined') {
        gtag('event', 'product_click', {
            'product_name': productName,
            'event_category': 'engagement'
        });
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.app = new EasyShoping();
    window.app.updateWishlistButtons();
});

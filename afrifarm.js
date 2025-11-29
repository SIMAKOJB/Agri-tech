// Main Application Script
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

function initApp() {
    // Initialize navigation
    initNavigation();
    
    // Initialize modals
    initModals();
    
    // Initialize forms
    initForms();
    
    // Load initial data
    loadMarketplaceData();
    loadMarketPrices();
    loadAdvisoryContent();
    loadCooperativeData();
    
    // Check if user is logged in
    checkAuthStatus();
}

// Navigation Functions
function initNavigation() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Page navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('data-page')) {
                e.preventDefault();
                
                // Update active nav link
                navLinks.forEach(item => item.classList.remove('active'));
                this.classList.add('active');
                
                // Show the selected page
                const pageId = this.getAttribute('data-page');
                pages.forEach(page => {
                    page.classList.remove('active');
                    if (page.id === pageId) {
                        page.classList.add('active');
                    }
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
                
                // Scroll to top
                window.scrollTo(0, 0);
            }
        });
    });
    
    // Auth links
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const dashboardLink = document.getElementById('dashboard-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (loginLink) {
        loginLink.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('login-modal');
        });
    }
    
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('register-modal');
        });
    }
    
    if (logoutLink) {
        logoutLink.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    // Register buttons on home page
    const registerFarmer = document.getElementById('register-farmer');
    const registerBuyer = document.getElementById('register-buyer');
    
    if (registerFarmer) {
        registerFarmer.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('register-modal');
            // You could pre-select farmer role here
        });
    }
    
    if (registerBuyer) {
        registerBuyer.addEventListener('click', function(e) {
            e.preventDefault();
            showModal('register-modal');
            // You could pre-select buyer role here
        });
    }
}

// Modal Functions
function initModals() {
    // Get all modals
    const modals = document.querySelectorAll('.modal');
    
    // Get close buttons
    const closeButtons = document.querySelectorAll('.close');
    
    // Close modals when clicking on X
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            hideModal(modal.id);
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        modals.forEach(modal => {
            if (e.target === modal) {
                hideModal(modal.id);
            }
        });
    });
    
    // Switch between login and register modals
    const showLogin = document.getElementById('show-login');
    const showRegister = document.getElementById('show-register');
    
    if (showLogin) {
        showLogin.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal('register-modal');
            showModal('login-modal');
        });
    }
    
    if (showRegister) {
        showRegister.addEventListener('click', function(e) {
            e.preventDefault();
            hideModal('login-modal');
            showModal('register-modal');
        });
    }
    
    // Dashboard tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabContainer = this.closest('.dashboard');
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab button
            tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show selected tab content
            tabContainer.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            tabContainer.querySelector(`#${tabName}`).classList.add('active');
        });
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
}

// Form Handling
function initForms() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegistration();
        });
    }
    
    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactForm();
        });
    }
    
    // Cooperative form
    const coopForm = document.getElementById('coop-form');
    if (coopForm) {
        coopForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleCoopCreation();
        });
    }
    
    // Add crop form (in farmer dashboard)
    const addCropForm = document.getElementById('add-crop-form');
    if (addCropForm) {
        addCropForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleAddCrop();
        });
    }
    
    // Marketplace filters
    const searchCrops = document.getElementById('search-crops');
    const filterCategory = document.getElementById('filter-category');
    const filterLocation = document.getElementById('filter-location');
    const priceRange = document.getElementById('price-range');
    const priceValue = document.getElementById('price-value');
    
    if (priceRange && priceValue) {
        priceRange.addEventListener('input', function() {
            priceValue.textContent = this.value;
            filterMarketplace();
        });
    }
    
    if (searchCrops) {
        searchCrops.addEventListener('input', filterMarketplace);
    }
    
    if (filterCategory) {
        filterCategory.addEventListener('change', filterMarketplace);
    }
    
    if (filterLocation) {
        filterLocation.addEventListener('change', filterMarketplace);
    }
    
    // Market prices search
    const searchPrices = document.getElementById('search-prices');
    if (searchPrices) {
        searchPrices.addEventListener('input', filterMarketPrices);
    }
    
    // Advisory categories
    const categoryButtons = document.querySelectorAll('.category-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterAdvisoryContent(category);
            
            // Update active button
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Authentication Functions
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Basic validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/auth/login', { email, password })
        .then(response => {
            if (response.success) {
                // Store user data (in a real app, you'd use more secure methods)
                localStorage.setItem('afrifarm_user', JSON.stringify(response.user));
                updateAuthUI(response.user);
                hideModal('login-modal');
                showNotification('Login successful!', 'success');
            } else {
                showNotification(response.message, 'error');
            }
        })
        .catch(error => {
            showNotification('Login failed. Please try again.', 'error');
        });
}

function handleRegistration() {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const role = document.getElementById('register-role').value;
    const location = document.getElementById('register-location').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm').value;
    
    // Basic validation
    if (!name || !email || !role || !location || !password || !confirmPassword) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/auth/register', {
        name, email, role, location, phone, password
    })
    .then(response => {
        if (response.success) {
            // Store user data
            localStorage.setItem('afrifarm_user', JSON.stringify(response.user));
            updateAuthUI(response.user);
            hideModal('register-modal');
            showNotification('Registration successful!', 'success');
        } else {
            showNotification(response.message, 'error');
        }
    })
    .catch(error => {
        showNotification('Registration failed. Please try again.', 'error');
    });
}

function logout() {
    localStorage.removeItem('afrifarm_user');
    updateAuthUI(null);
    showNotification('Logged out successfully', 'success');
}

function checkAuthStatus() {
    const userData = localStorage.getItem('afrifarm_user');
    if (userData) {
        const user = JSON.parse(userData);
        updateAuthUI(user);
    }
}

function updateAuthUI(user) {
    const loginLink = document.getElementById('login-link');
    const registerLink = document.getElementById('register-link');
    const dashboardLink = document.getElementById('dashboard-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (user) {
        // User is logged in
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (dashboardLink) {
            dashboardLink.style.display = 'block';
            dashboardLink.textContent = `${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Dashboard`;
            dashboardLink.onclick = (e) => {
                e.preventDefault();
                showModal(`${user.role}-dashboard`);
            };
        }
        if (logoutLink) logoutLink.style.display = 'block';
    } else {
        // User is not logged in
        if (loginLink) loginLink.style.display = 'block';
        if (registerLink) registerLink.style.display = 'block';
        if (dashboardLink) dashboardLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'none';
    }
}

// Data Loading Functions
function loadMarketplaceData() {
    // Simulate API call to get crops
    simulateAPICall('GET', '/api/crops')
        .then(response => {
            if (response.success) {
                displayCrops(response.crops);
            } else {
                console.error('Failed to load crops:', response.message);
            }
        })
        .catch(error => {
            console.error('Error loading crops:', error);
            // Fallback to sample data
            displayCrops(getSampleCrops());
        });
}

function loadMarketPrices() {
    // Simulate API call to get market prices
    simulateAPICall('GET', '/api/market/prices')
        .then(response => {
            if (response.success) {
                displayMarketPrices(response.prices);
            } else {
                console.error('Failed to load market prices:', response.message);
                // Fallback to sample data
                displayMarketPrices(getSampleMarketPrices());
            }
        })
        .catch(error => {
            console.error('Error loading market prices:', error);
            // Fallback to sample data
            displayMarketPrices(getSampleMarketPrices());
        });
}

function loadAdvisoryContent() {
    // Simulate API call to get advisory content
    simulateAPICall('GET', '/api/advisory')
        .then(response => {
            if (response.success) {
                displayAdvisoryContent(response.content);
            } else {
                console.error('Failed to load advisory content:', response.message);
                // Fallback to sample data
                displayAdvisoryContent(getSampleAdvisoryContent());
            }
        })
        .catch(error => {
            console.error('Error loading advisory content:', error);
            // Fallback to sample data
            displayAdvisoryContent(getSampleAdvisoryContent());
        });
}

function loadCooperativeData() {
    // Simulate API call to get cooperative data
    simulateAPICall('GET', '/api/cooperative')
        .then(response => {
            if (response.success) {
                displayCooperativeGroups(response.groups);
            } else {
                console.error('Failed to load cooperative data:', response.message);
                // Fallback to sample data
                displayCooperativeGroups(getSampleCooperativeGroups());
            }
        })
        .catch(error => {
            console.error('Error loading cooperative data:', error);
            // Fallback to sample data
            displayCooperativeGroups(getSampleCooperativeGroups());
        });
}

// Display Functions
function displayCrops(crops) {
    const container = document.getElementById('crops-container');
    if (!container) return;
    
    if (crops.length === 0) {
        container.innerHTML = '<p class="no-results">No crops found matching your criteria.</p>';
        return;
    }
    
    container.innerHTML = crops.map(crop => `
        <div class="card crop-card">
            <h3>${crop.name}</h3>
            <p class="crop-category">${crop.category}</p>
            <p class="crop-description">${crop.description || 'No description available'}</p>
            <p class="crop-price">$${crop.price} / kg</p>
            <div class="crop-meta">
                <span class="crop-quantity">${crop.quantity} kg available</span>
                <span class="crop-location">${crop.location}</span>
            </div>
            <button class="btn btn-accent contact-farmer" data-crop-id="${crop.id}">Contact Farmer</button>
        </div>
    `).join('');
    
    // Add event listeners to contact buttons
    const contactButtons = container.querySelectorAll('.contact-farmer');
    contactButtons.forEach(button => {
        button.addEventListener('click', function() {
            const cropId = this.getAttribute('data-crop-id');
            contactFarmer(cropId);
        });
    });
}

function displayMarketPrices(prices) {
    const container = document.getElementById('prices-table-body');
    if (!container) return;
    
    if (prices.length === 0) {
        container.innerHTML = '<tr><td colspan="5" class="no-results">No market price data available.</td></tr>';
        return;
    }
    
    container.innerHTML = prices.map(price => `
        <tr>
            <td>${price.crop}</td>
            <td>$${price.price}</td>
            <td class="${getTrendClass(price.trend)}">${getTrendIcon(price.trend)} ${price.trend}</td>
            <td>${price.location}</td>
            <td>${formatDate(price.updated)}</td>
        </tr>
    `).join('');
}

function displayAdvisoryContent(content) {
    const container = document.querySelector('.advisory-cards');
    if (!container) return;
    
    if (content.length === 0) {
        container.innerHTML = '<p class="no-results">No advisory content available.</p>';
        return;
    }
    
    container.innerHTML = content.map(item => `
        <div class="card advisory-card" data-category="${item.category}">
            <h3>${item.title}</h3>
            <p>${item.content}</p>
            <div class="advisory-meta">
                <span class="advisory-category">${item.category}</span>
                <span class="advisory-date">${formatDate(item.date)}</span>
            </div>
        </div>
    `).join('');
}

function displayCooperativeGroups(groups) {
    const container = document.getElementById('coop-container');
    if (!container) return;
    
    if (groups.length === 0) {
        container.innerHTML = '<p class="no-results">No cooperative groups available at the moment.</p>';
        return;
    }
    
    container.innerHTML = groups.map(group => `
        <div class="card coop-group">
            <h3>${group.name}</h3>
            <p><strong>Crop:</strong> ${group.crop}</p>
            <p><strong>Target:</strong> ${group.target} kg</p>
            <p><strong>Current:</strong> ${group.current} kg (${Math.round((group.current / group.target) * 100)}%)</p>
            <p><strong>Price:</strong> $${group.price} / kg</p>
            <p><strong>Location:</strong> ${group.location}</p>
            
            <div class="progress-container">
                <div class="progress-bar" style="width: ${Math.min((group.current / group.target) * 100, 100)}%"></div>
            </div>
            
            <button class="btn join-coop" data-group-id="${group.id}">Join This Cooperative</button>
        </div>
    `).join('');
    
    // Add event listeners to join buttons
    const joinButtons = container.querySelectorAll('.join-coop');
    joinButtons.forEach(button => {
        button.addEventListener('click', function() {
            const groupId = this.getAttribute('data-group-id');
            joinCooperative(groupId);
        });
    });
}

// Filter Functions
function filterMarketplace() {
    const searchText = document.getElementById('search-crops').value.toLowerCase();
    const category = document.getElementById('filter-category').value;
    const location = document.getElementById('filter-location').value;
    const maxPrice = parseFloat(document.getElementById('price-range').value);
    
    // In a real app, this would be an API call with filters
    simulateAPICall('GET', `/api/crops?search=${searchText}&category=${category}&location=${location}&maxPrice=${maxPrice}`)
        .then(response => {
            if (response.success) {
                displayCrops(response.crops);
            } else {
                console.error('Failed to filter crops:', response.message);
            }
        })
        .catch(error => {
            console.error('Error filtering crops:', error);
        });
}

function filterMarketPrices() {
    const searchText = document.getElementById('search-prices').value.toLowerCase();
    
    // In a real app, this would be an API call with search parameter
    simulateAPICall('GET', `/api/market/prices?search=${searchText}`)
        .then(response => {
            if (response.success) {
                displayMarketPrices(response.prices);
            } else {
                console.error('Failed to filter market prices:', response.message);
            }
        })
        .catch(error => {
            console.error('Error filtering market prices:', error);
        });
}

function filterAdvisoryContent(category) {
    const advisoryCards = document.querySelectorAll('.advisory-card');
    
    advisoryCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Form Handlers
function handleContactForm() {
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    
    // Basic validation
    if (!name || !email || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/contact', { name, email, message })
        .then(response => {
            if (response.success) {
                document.getElementById('contact-form').reset();
                showNotification('Message sent successfully!', 'success');
            } else {
                showNotification('Failed to send message. Please try again.', 'error');
            }
        })
        .catch(error => {
            showNotification('Error sending message. Please try again.', 'error');
        });
}

function handleCoopCreation() {
    const name = document.getElementById('coop-name').value;
    const crop = document.getElementById('coop-crop').value;
    const target = document.getElementById('coop-target').value;
    const price = document.getElementById('coop-price').value;
    const location = document.getElementById('coop-location').value;
    
    // Basic validation
    if (!name || !crop || !target || !price || !location) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/cooperative', { name, crop, target, price, location })
        .then(response => {
            if (response.success) {
                document.getElementById('coop-form').reset();
                showNotification('Cooperative group created successfully!', 'success');
                loadCooperativeData(); // Refresh the list
            } else {
                showNotification('Failed to create cooperative. Please try again.', 'error');
            }
        })
        .catch(error => {
            showNotification('Error creating cooperative. Please try again.', 'error');
        });
}

function handleAddCrop() {
    const name = document.getElementById('crop-name').value;
    const category = document.getElementById('crop-category').value;
    const quantity = document.getElementById('crop-quantity').value;
    const price = document.getElementById('crop-price').value;
    const location = document.getElementById('crop-location').value;
    const description = document.getElementById('crop-description').value;
    
    // Basic validation
    if (!name || !category || !quantity || !price || !location) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/crops', { name, category, quantity, price, location, description })
        .then(response => {
            if (response.success) {
                document.getElementById('add-crop-form').reset();
                showNotification('Crop added successfully!', 'success');
                // In a real app, you would refresh the farmer's crop list
            } else {
                showNotification('Failed to add crop. Please try again.', 'error');
            }
        })
        .catch(error => {
            showNotification('Error adding crop. Please try again.', 'error');
        });
}

function contactFarmer(cropId) {
    // Check if user is logged in
    const userData = localStorage.getItem('afrifarm_user');
    if (!userData) {
        showNotification('Please log in to contact farmers', 'error');
        showModal('login-modal');
        return;
    }
    
    const user = JSON.parse(userData);
    if (user.role !== 'buyer') {
        showNotification('Only buyers can contact farmers', 'error');
        return;
    }
    
    // In a real app, this would open a message dialog
    showNotification('Message feature will be implemented soon!', 'info');
}

function joinCooperative(groupId) {
    // Check if user is logged in
    const userData = localStorage.getItem('afrifarm_user');
    if (!userData) {
        showNotification('Please log in to join cooperatives', 'error');
        showModal('login-modal');
        return;
    }
    
    const user = JSON.parse(userData);
    if (user.role !== 'farmer') {
        showNotification('Only farmers can join cooperatives', 'error');
        return;
    }
    
    // Prompt for contribution amount
    const contribution = prompt('How many kg would you like to contribute?');
    if (!contribution || isNaN(contribution) || contribution <= 0) {
        showNotification('Please enter a valid contribution amount', 'error');
        return;
    }
    
    // Simulate API call
    simulateAPICall('POST', '/api/cooperative/join', { groupId, contribution })
        .then(response => {
            if (response.success) {
                showNotification(`Successfully contributed ${contribution} kg to the cooperative!`, 'success');
                loadCooperativeData(); // Refresh the list
            } else {
                showNotification('Failed to join cooperative. Please try again.', 'error');
            }
        })
        .catch(error => {
            showNotification('Error joining cooperative. Please try again.', 'error');
        });
}

// Utility Functions
function simulateAPICall(method, endpoint, data = null) {
    // Simulate network delay
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // This is a simulation - in a real app, you would use fetch or axios
            let response;
            
            // Auth endpoints
            if (endpoint === '/api/auth/login') {
                if (data.email === 'cleo@afrifarm.com' && data.password === 'password') {
                    response = {
                        success: true,
                        user: {
                            id: 1,
                            name: 'cleo',
                            email: data.email,
                            role: 'farmer',
                            location: 'Nairobi, Kenya'
                        }
                    };
                } else {
                    response = {
                        success: false,
                        message: 'Invalid email or password'
                    };
                }
            } else if (endpoint === '/api/auth/register') {
                response = {
                    success: true,
                    user: {
                        id: Math.floor(Math.random() * 1000),
                        name: data.name,
                        email: data.email,
                        role: data.role,
                        location: data.location
                    }
                };
            } 
            // Other endpoints would be handled here...
            else {
                // Default response for other endpoints
                response = { success: true, message: 'Operation successful' };
            }
            
            resolve(response);
        }, 500); // Simulate 500ms network delay
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 4px;
                color: white;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: space-between;
                min-width: 300px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                transform: translateX(100%);
                transition: transform 0.3s ease;
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification-success { background-color: var(--success-color); }
            .notification-error { background-color: var(--danger-color); }
            .notification-warning { background-color: var(--warning-color); color: #333; }
            .notification-info { background-color: #2196F3; }
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                font-size: 20px;
                cursor: pointer;
                margin-left: 15px;
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Set up close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getTrendClass(trend) {
    switch (trend) {
        case 'up': return 'price-up';
        case 'down': return 'price-down';
        default: return '';
    }
}

function getTrendIcon(trend) {
    switch (trend) {
        case 'up': return '↑';
        case 'down': return '↓';
        default: return '→';
    }
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

// Sample Data Functions (for demo purposes)
function getSampleCrops() {
    return [
        {
            id: 1,
            name: 'Maize',
            category: 'grains',
            price: 1.2,
            quantity: 200,
            location: 'Nairobi',
            description: 'High quality maize from local farms'
        },
        {
            id: 2,
            name: 'Beans',
            category: 'grains',
            price: 2.5,
            quantity: 150,
            location: 'Kampala',
            description: 'Organic beans, freshly harvested'
        },
        {
            id: 3,
            name: 'Tomatoes',
            category: 'vegetables',
            price: 1.8,
            quantity: 100,
            location: 'Nairobi',
            description: 'Fresh ripe tomatoes, perfect for cooking'
        },
        {
            id: 4,
            name: 'Bananas',
            category: 'fruits',
            price: 0.8,
            quantity: 300,
            location: 'Arusha',
            description: 'Sweet bananas from the highlands'
        },
        {
            id: 5,
            name: 'Potatoes',
            category: 'tubers',
            price: 1.0,
            quantity: 250,
            location: 'Nakuru',
            description: 'Fresh potatoes, great for various dishes'
        },
        {
            id: 6,
            name: 'Avocado',
            category: 'fruits',
            price: 2.2,
            quantity: 120,
            location: 'Nairobi',
            description: 'Creamy Hass avocados, perfect for guacamole'
        }
    ];
}

function getSampleMarketPrices() {
    return [
        {
            crop: 'Maize',
            price: 1.2,
            trend: 'up',
            location: 'Nairobi',
            updated: new Date().toISOString()
        },
        {
            crop: 'Beans',
            price: 2.5,
            trend: 'down',
            location: 'Kampala',
            updated: new Date().toISOString()
        },
        {
            crop: 'Tomatoes',
            price: 1.8,
            trend: 'up',
            location: 'Nairobi',
            updated: new Date().toISOString()
        },
        {
            crop: 'Bananas',
            price: 0.8,
            trend: 'stable',
            location: 'Arusha',
            updated: new Date().toISOString()
        },
        {
            crop: 'Potatoes',
            price: 1.0,
            trend: 'up',
            location: 'Nakuru',
            updated: new Date().toISOString()
        },
        {
            crop: 'Avocado',
            price: 2.2,
            trend: 'down',
            location: 'Nairobi',
            updated: new Date().toISOString()
        },
        {
            crop: 'Wheat',
            price: 1.5,
            trend: 'stable',
            location: 'Addis Ababa',
            updated: new Date().toISOString()
        },
        {
            crop: 'Rice',
            price: 1.8,
            trend: 'up',
            location: 'Dar es Salaam',
            updated: new Date().toISOString()
        }
    ];
}

function getSampleAdvisoryContent() {
    return [
        {
            title: 'Pest Control Strategies',
            content: 'Learn about organic and sustainable pest control methods that protect your crops without harming the environment.',
            category: 'pest-control',
            date: new Date().toISOString()
        },
        {
            title: 'Weather Alert: Rain Expected',
            content: 'Heavy rains are expected in the region next week. Prepare your fields accordingly to prevent soil erosion.',
            category: 'weather',
            date: new Date().toISOString()
        },
        {
            title: 'Soil Management Techniques',
            content: 'Discover techniques to improve soil health and fertility for better crop yields and sustainable farming.',
            category: 'soil',
            date: new Date().toISOString()
        },
        {
            title: 'Efficient Irrigation Methods',
            content: 'Explore water-efficient irrigation techniques that can help conserve water while ensuring your crops get enough moisture.',
            category: 'irrigation',
            date: new Date().toISOString()
        },
        {
            title: 'Composting Best Practices',
            content: 'Learn how to create high-quality compost from farm waste to improve soil fertility naturally.',
            category: 'soil',
            date: new Date().toISOString()
        },
        {
            title: 'Crop Rotation Guide',
            content: 'Understand the benefits of crop rotation and how to implement it effectively on your farm.',
            category: 'general',
            date: new Date().toISOString()
        }
    ];
}

function getSampleCooperativeGroups() {
    return [
        {
            id: 1,
            name: 'Maize Farmers Cooperative',
            crop: 'Maize',
            target: 1000,
            current: 350,
            price: 1.2,
            location: 'Nairobi Region'
        },
        {
            id: 2,
            name: 'Organic Beans Collective',
            crop: 'Beans',
            target: 500,
            current: 220,
            price: 2.8,
            location: 'Central Kenya'
        },
        {
            id: 3,
            name: 'Tomato Growers Association',
            crop: 'Tomatoes',
            target: 800,
            current: 600,
            price: 1.9,
            location: 'Rift Valley'
        }
    ];
}
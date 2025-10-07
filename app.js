// Cart functionality
let cart = [];
let cartTotal = 0;

// DOM elements
const cartBtn = document.querySelector('.cart-btn');
const cartModal = document.getElementById('cartModal');
const customOrderModal = document.getElementById('customOrderModal');
const addToCartBtns = document.querySelectorAll('.add-to-cart');
const customOrderBtns = document.querySelectorAll('.custom-order-btn');
const closeBtns = document.querySelectorAll('.close-modal');
const cartItems = document.getElementById('cartItems');
const cartTotalElement = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const newsletterForm = document.querySelector('.newsletter-form');
const customOrderForm = document.querySelector('.custom-order-form');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    updateCartDisplay();
});

function initializeEventListeners() {
    // Cart functionality
    cartBtn.addEventListener('click', showCartModal);
    checkoutBtn.addEventListener('click', proceedToCheckout);
    
    // Add to cart buttons
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const product = this.getAttribute('data-product');
            const price = parseFloat(this.getAttribute('data-price'));
            addToCart(product, price);
        });
    });
    
    // Custom order buttons
    customOrderBtns.forEach(btn => {
        btn.addEventListener('click', showCustomOrderModal);
    });
    
    // Modal close buttons
    closeBtns.forEach(btn => {
        btn.addEventListener('click', closeModals);
    });
    
    // Close modals when clicking outside
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModals();
        }
    });
    
    // Mobile menu toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    
    // Form submissions
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleNewsletterSubmit);
    }
    
    if (customOrderForm) {
        customOrderForm.addEventListener('submit', handleCustomOrderSubmit);
    }
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navLinks.classList.remove('mobile-open');
            }
        });
    });
    
    // Hero buttons functionality
    const shopNowBtns = document.querySelectorAll('.btn:contains("Shop Now")');
    shopNowBtns.forEach(btn => {
        if (btn.textContent.includes('Shop Now')) {
            btn.addEventListener('click', function() {
                document.getElementById('products').scrollIntoView({
                    behavior: 'smooth'
                });
            });
        }
    });
    
    // Add some interactive feedback
    addHoverEffects();
}

function addToCart(productName, price) {
    // Check if item already exists in cart
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: price,
            quantity: 1
        });
    }
    
    updateCartDisplay();
    showAddToCartFeedback();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
    renderCartItems();
}

function updateQuantity(index, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(index);
    } else {
        cart[index].quantity = newQuantity;
        updateCartDisplay();
        renderCartItems();
    }
}

function updateCartDisplay() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartBtn.textContent = `🛒 Cart (${totalItems})`;
    if (cartTotalElement) {
        cartTotalElement.textContent = cartTotal.toFixed(2);
    }
}

function renderCartItems() {
    if (!cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: var(--color-text-secondary);">Your cart is empty</p>';
        return;
    }
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-12) 0; border-bottom: 1px solid var(--color-border);">
            <div>
                <h4 style="margin: 0; font-size: var(--font-size-base);">${item.name}</h4>
                <p style="margin: 0; color: var(--color-text-secondary);">$${item.price} each</p>
            </div>
            <div style="display: flex; align-items: center; gap: var(--space-8);">
                <button class="btn btn--sm btn--outline" onclick="updateQuantity(${index}, ${item.quantity - 1})">-</button>
                <span style="min-width: 20px; text-align: center;">${item.quantity}</span>
                <button class="btn btn--sm btn--outline" onclick="updateQuantity(${index}, ${item.quantity + 1})">+</button>
                <button class="btn btn--sm btn--secondary" onclick="removeFromCart(${index})" style="margin-left: var(--space-8);">Remove</button>
            </div>
        </div>
    `).join('');
}

function showCartModal() {
    renderCartItems();
    cartModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function showCustomOrderModal() {
    customOrderModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeModals() {
    cartModal.classList.add('hidden');
    customOrderModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Simulate Shopify integration
    const orderSummary = cart.map(item => `${item.quantity}x ${item.name} - $${(item.price * item.quantity).toFixed(2)}`).join('\n');
    const message = `Thank you for your order! 🎉\n\nOrder Summary:\n${orderSummary}\n\nTotal: $${cartTotal.toFixed(2)}\n\nYou would now be redirected to Shopify for secure checkout.\n\nFor this demo, you can contact us via:\n📸 Instagram: @QUBobcatBaskets\n👻 Snapchat\n📱 Kanu app`;
    
    alert(message);
    
    // Clear cart after "checkout"
    cart = [];
    updateCartDisplay();
    closeModals();
}

function toggleMobileMenu() {
    navLinks.classList.toggle('mobile-open');
}

function handleNewsletterSubmit(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        // Simulate newsletter signup
        showNotification('🎉 Thanks for subscribing! You\'ll be the first to know about new products and trends!', 'success');
        e.target.reset();
    }
}

function handleCustomOrderSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const orderData = Object.fromEntries(formData);
    
    // Simulate form submission
    const message = `Custom Order Submitted! 🎨\n\nWe'll contact you at ${orderData.email} within 24 hours to discuss:\n• Budget: $${orderData.budget}\n• Occasion: ${orderData.occasion}\n• Special requests: ${orderData.requests || 'None'}\n\nKeep an eye on your DMs! 📱`;
    
    alert(message);
    e.target.reset();
    closeModals();
}

function showAddToCartFeedback() {
    // Create and show a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--qu-gold);
        color: var(--qu-navy);
        padding: var(--space-12) var(--space-20);
        border-radius: var(--radius-base);
        font-weight: var(--font-weight-semibold);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = '✅ Added to cart!';
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    const bgColor = type === 'success' ? 'var(--qu-light-blue)' : 'var(--qu-gold)';
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: var(--space-16);
        border-radius: var(--radius-base);
        max-width: 300px;
        font-weight: var(--font-weight-medium);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
        box-shadow: var(--shadow-lg);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function addHoverEffects() {
    // Add subtle interactions for better UX
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add click effect to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // Only if not clicking on a button
            if (!e.target.classList.contains('btn') && !e.target.closest('.btn')) {
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 100);
            }
        });
    });
}

// Social media integration simulation
function openSocialMedia(platform) {
    const urls = {
        instagram: 'https://instagram.com/qubobcatbaskets',
        tiktok: 'https://tiktok.com/@qubobcatbaskets',
        snapchat: 'https://snapchat.com/add/qubobcatbaskets'
    };
    
    if (urls[platform]) {
        window.open(urls[platform], '_blank');
    }
}

// FAQ toggle functionality
document.addEventListener('click', function(e) {
    if (e.target.closest('.faq-item h4')) {
        const faqItem = e.target.closest('.faq-item');
        const content = faqItem.querySelector('p');
        
        if (content.style.display === 'none') {
            content.style.display = 'block';
        } else {
            content.style.display = 'none';
        }
    }
});

// Add some Easter eggs for engagement
let clickCount = 0;
document.querySelector('.nav-brand h2').addEventListener('click', function() {
    clickCount++;
    if (clickCount === 5) {
        showNotification('🎉 You found the secret! Use code BOBCAT10 for 10% off your first order!', 'success');
        clickCount = 0;
    }
});

// Add CSS for mobile menu
const mobileMenuStyles = `
    @media (max-width: 768px) {
        .nav-links.mobile-open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--qu-navy);
            padding: var(--space-20);
            box-shadow: var(--shadow-lg);
            gap: var(--space-16);
        }
    }
`;

// Inject mobile menu styles
if (!document.querySelector('#mobile-menu-styles')) {
    const style = document.createElement('style');
    style.id = 'mobile-menu-styles';
    style.textContent = mobileMenuStyles;
    document.head.appendChild(style);
}

// Scroll animations for elements coming into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.product-card, .step, .testimonial, .supplier-category');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Add loading states for better UX
function showLoading(element) {
    const originalText = element.textContent;
    element.textContent = 'Loading...';
    element.disabled = true;
    
    return function hideLoading() {
        element.textContent = originalText;
        element.disabled = false;
    };
}

// Utility function to format prices
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// Export functions for global access
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.openSocialMedia = openSocialMedia;
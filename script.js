// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = element.offsetTop - 80; // Account for fixed navbar
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function setHeroHeight() {
    const hero = document.querySelector('.hero');
    hero.style.height = window.innerHeight + 'px';
}

// Run on load and resize
window.addEventListener('load', setHeroHeight);
window.addEventListener('resize', setHeroHeight);

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Navigation link click handlers
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Product image lightbox functionality
function initializeLightbox() {
    const productImages = document.querySelectorAll('.product-image img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeLightbox = document.querySelector('.close-lightbox');

    productImages.forEach(img => {
        img.addEventListener('click', function() {
            lightbox.style.display = 'block';
            lightboxImg.src = this.src;
            lightboxImg.alt = this.alt;
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox when clicking the close button
    closeLightbox.addEventListener('click', function() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.style.display === 'block') {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Product data - Updated to match current HTML images
const products = {
    'going-coconuts': {
        name: 'Going Coconuts Body Scrub',
        image: 'AbiGail/528298945_1771112307104692_1547221778645792560_n.jpg',
        price: '$24.99',
        description: 'Exfoliate and nourish your skin with our luxurious coconut body scrub. Made with organic coconut oil and natural sea salt for the ultimate spa experience at home.',
        ingredients: ['Organic Coconut Oil', 'Sea Salt', 'Vitamin E', 'Essential Oils', 'Natural Glycerin'],
        benefits: ['Removes dead skin cells', 'Deeply moisturizes', 'Improves circulation', 'Leaves skin silky smooth and glowing']
    },
    'peach-perfect': {
        name: 'Peach Perfect Body Butter',
        image: 'AbiGail/525864090_1060380882821497_5759607484829006627_n.jpg',
        price: '$22.99',
        description: 'Rich and creamy body butter infused with peach extract that deeply moisturizes and protects your skin with a delightful peachy scent.',
        ingredients: ['Peach Extract', 'Shea Butter', 'Cocoa Butter', 'Sweet Almond Oil', 'Vitamin E'],
        benefits: ['Deep moisturization', 'Long-lasting hydration', 'Repairs dry skin', 'Antioxidant protection', 'Delicious peach fragrance']
    },
    'citrus-blend': {
        name: 'Citrus Blend Body Butter',
        image: 'AbiGail/526780598_3644467762524215_7976164791040676033_n.jpg',
        price: '$22.99',
        description: 'Energizing body butter with a refreshing citrus blend that nourishes your skin while awakening your senses with vibrant citrus oils.',
        ingredients: ['Citrus Essential Oils', 'Shea Butter', 'Mango Butter', 'Jojoba Oil', 'Vitamin C'],
        benefits: ['Intense hydration', 'Energizing aromatherapy', 'Brightens skin tone', 'Improves skin texture', 'Uplifting citrus scent']
    }
}

// Product page navigation
function openProduct(productId) {
    const product = products[productId];
    if (product) {
        showProductModal(product);
    }
}

function showProductModal(product) {
    // Create modal overlay
    const modalOverlay = document.createElement('div');
    modalOverlay.className = 'product-modal-overlay';
    modalOverlay.innerHTML = `
        <div class="product-modal">
            <button class="modal-close" onclick="closeProductModal()">&times;</button>
            <div class="modal-content">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}" class="product-image-large">
                </div>
                <div class="modal-details">
                    <h1 class="product-title">${product.name}</h1>
                    <div class="product-price-large">${product.price}</div>
                    <p class="product-description">${product.description}</p>
                    <button class="add-to-cart" onclick="addToCart('${product.name}')">
                        Add to Cart
                    </button>
                    
                    <div class="product-info">
                        <h3>Key Ingredients:</h3>
                        <ul class="ingredients-list">
                            ${product.ingredients.map(ingredient => `<li>• ${ingredient}</li>`).join('')}
                        </ul>
                        
                        <h3>Benefits:</h3>
                        <ul class="benefits-list">
                            ${product.benefits.map(benefit => `<li>• ${benefit}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modalOverlay);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Close modal when clicking overlay
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            closeProductModal();
        }
    });
}

function closeProductModal() {
    const modal = document.querySelector('.product-modal-overlay');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
}

// Keyboard support for modal
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeProductModal();
    }
});

// Newsletter form submission
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            if (name && email) {
                alert(`Thank you ${name}! You've been subscribed to our newsletter at ${email}. This is a demo website.`);
                this.reset();
            }
        });
    }
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll('.product-card, .review-card, .about-text');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Hamburger menu functionality
function initializeHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Update product onclick handlers in HTML to match new product IDs
function updateProductButtons() {
    const productCards = document.querySelectorAll('.product-card');
    const productIds = ['going-coconuts', 'peach-perfect', 'citrus-blend'];
    
    productCards.forEach((card, index) => {
        const button = card.querySelector('.btn');
        if (button && index < productIds.length) {
            button.setAttribute('onclick', `openProduct('${productIds[index]}')`);
        }
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeLightbox();
    initializeNewsletter();
    initializeScrollAnimations();
    initializeHamburgerMenu();
    updateProductButtons();
    
    // Add smooth scrolling to footer links
    const footerLinks = document.querySelectorAll('.footer a[href^="#"]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// Add some interactive hover effects
document.addEventListener('DOMContentLoaded', function() {
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        }
    });
    
    // Add floating animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Add to cart functionality (demo)
function addToCart(productName) {
    alert(`Thank you for your interest in ${productName}! This is a demo website. In a real store, this would add the item to your cart.`);
}

// Contact form handling (if added later)
function handleContactForm(event) {
    event.preventDefault();
    alert('Thank you for your message! This is a demo website. In a real site, your message would be sent.');
    event.target.reset();
}

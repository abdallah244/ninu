// LG Store - Premium Interactions

// 1. Initialize Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Navbar & Scroll Progress
const navbar = document.getElementById('main-nav');
const progressBar = document.getElementById('progress-bar');

window.addEventListener('scroll', () => {
    // Navbar transform
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Progress bar logic
    const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = scrollPercent + "%";
});

// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');

mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    // Prevent scrolling when menu is open
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
});

// Active Link Management
const allLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');
allLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Only if it's a dummy link
        if (link.getAttribute('href') === '#') {
            e.preventDefault();
        }
        
        // Remove active class from all
        allLinks.forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link (and its counterpart if exists)
        const linkText = link.innerText;
        allLinks.forEach(l => {
            if (l.innerText === linkText) l.classList.add('active');
        });

        // Close mobile menu if open
        if (mobileMenu.classList.contains('active')) {
            mobileToggle.click();
        }
    });
});

// 3. Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

document.documentElement.setAttribute('data-theme', currentTheme);

themeToggle.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    let newTheme = theme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Smooth transition feedback
    gsap.fromTo('body', { opacity: 0.5 }, { opacity: 1, duration: 0.8, ease: 'power2.out' });
});

// 4. Language Toggle Logic
const langToggle = document.getElementById('lang-toggle');
let currentLang = 'en';

const translations = {
    en: {
        langBtn: 'العربية',
        nav: ['Home', 'Products', 'Innovation', 'Bento', 'Support'],
        collection: {
            title: 'Premium <span>Collection</span>',
            subtitle: 'Curated innovations for every corner of your home.',
            btn: 'Explore Now'
        },
        footer: {
            brand: 'Innovation for a Better Life. We provide cutting-edge technology that enhances your daily experiences.',
            products: 'Products',
            support: 'Support',
            about: 'About LG'
        }
    },
    ar: {
        langBtn: 'English',
        nav: ['الرئيسية', 'المنتجات', 'الابتكار', 'بينتو', 'الدعم'],
        collection: {
            title: 'المجموعة <span>المميزة</span>',
            subtitle: 'ابتكارات مختارة لكل ركن في منزلك.',
            btn: 'استكشف الآن'
        },
        footer: {
            brand: 'ابتكار من أجل حياة أفضل. نحن نقدم تقنيات متطورة تعزز تجاربك اليومية.',
            products: 'المنتجات',
            support: 'الدعم',
            about: 'عن LG'
        }
    }
};

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    
    langToggle.innerText = translations[currentLang].langBtn;
    
    const navLinks = document.querySelectorAll('.nav-links a');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    navLinks.forEach((link, index) => {
        if (translations[currentLang].nav[index]) link.innerText = translations[currentLang].nav[index];
    });

    mobileLinks.forEach((link, index) => {
        if (translations[currentLang].nav[index]) link.innerText = translations[currentLang].nav[index];
    });

    // Collection Translation (Index Page)
    const collectionHeader = document.querySelector('.collection-header h2');
    const collectionSub = document.querySelector('.collection-header p');
    if (collectionHeader && collectionSub) {
        collectionHeader.innerHTML = translations[currentLang].collection.title;
        collectionSub.innerText = translations[currentLang].collection.subtitle;
    }

    // Products Page Translation
    const pageTitle = document.querySelector('.page-title');
    const pageSub = document.querySelector('.products-hero p');
    if (pageTitle && pageSub) {
        pageTitle.innerHTML = currentLang === 'en' ? 'All <span>Products</span>' : 'كل <span>المنتجات</span>';
        pageSub.innerText = currentLang === 'en' ? 'Explore our complete range of innovative solutions designed for you.' : 'استكشف مجموعتنا الكاملة من الحلول المبتكرة المصممة من أجلك.';
    }

    document.querySelectorAll('.item-link, .product-item-card .lg-btn-primary').forEach(btn => {
        btn.innerText = translations[currentLang].collection.btn;
    });

    const footerTitles = document.querySelectorAll('.footer-col h4');
    if (footerTitles.length >= 3) {
        footerTitles[0].innerText = translations[currentLang].footer.products;
        footerTitles[1].innerText = translations[currentLang].footer.support;
        footerTitles[2].innerText = translations[currentLang].footer.about;
    }

    const brandDesc = document.querySelector('.brand-col p');
    if (brandDesc) brandDesc.innerText = translations[currentLang].footer.brand;

    // Advanced stagger reveal on language change
    gsap.fromTo('.nav-links a, .mobile-nav-links a, .logo-text', 
        { y: 20, opacity: 0 },
        { 
            y: 0, 
            opacity: 1, 
            stagger: 0.05, 
            duration: 0.6, 
            ease: 'expo.out',
            clearProps: "all"
        }
    );
});

// 5. Shopping System Logic
let cart = [];
let currentProduct = null;
let currentQty = 1;

// Elements
const productModal = document.getElementById('product-modal');
const cartModal = document.getElementById('cart-modal');
const floatingCartBtn = document.getElementById('open-cart-btn');
const cartCount = document.querySelector('.cart-count');

// Open Product Details
document.querySelectorAll('.view-details-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const card = e.target.closest('.product-item-card');
        currentProduct = {
            id: card.dataset.id,
            title: card.dataset.title,
            price: parseFloat(card.dataset.price),
            img: card.dataset.img
        };
        currentQty = 1;
        updateModalUI();
        if (productModal) openModal(productModal);
    });
});

function updateModalUI() {
    const mImg = document.getElementById('modal-img');
    const mTitle = document.getElementById('modal-title');
    const mPrice = document.getElementById('modal-price');
    const mQty = document.getElementById('qty-value');

    if (mImg) mImg.src = currentProduct.img;
    if (mTitle) mTitle.innerText = currentProduct.title;
    if (mPrice) mPrice.innerText = `$${currentProduct.price.toLocaleString()}`;
    if (mQty) mQty.innerText = currentQty;
}

// Quantity Logic
const qtyPlus = document.getElementById('qty-plus');
const qtyMinus = document.getElementById('qty-minus');

if (qtyPlus) {
    qtyPlus.addEventListener('click', () => {
        currentQty++;
        const mQty = document.getElementById('qty-value');
        if (mQty) mQty.innerText = currentQty;
    });
}

if (qtyMinus) {
    qtyMinus.addEventListener('click', () => {
        if (currentQty > 1) {
            currentQty--;
            const mQty = document.getElementById('qty-value');
            if (mQty) mQty.innerText = currentQty;
        }
    });
}

// Add to Cart
const addToCartBtn = document.getElementById('add-to-cart-btn');
if (addToCartBtn) {
    addToCartBtn.addEventListener('click', () => {
        const existing = cart.find(item => item.id === currentProduct.id);
        if (existing) {
            existing.qty += currentQty;
        } else {
            cart.push({ ...currentProduct, qty: currentQty });
        }
        updateCartUI();
        if (productModal) closeModal(productModal);
        
        // Show floating button with animation
        if (floatingCartBtn) {
            gsap.set(floatingCartBtn, { display: 'flex' });
            gsap.fromTo(floatingCartBtn, { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(1.7)' });
        }
    });
}

function updateCartUI() {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    if (cartCount) cartCount.innerText = count;
    
    const list = document.getElementById('cart-items-list');
    if (list) {
        list.innerHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            total += item.price * item.qty;
            list.innerHTML += `
                <div class="cart-item">
                    <div>
                        <h4>${item.title}</h4>
                        <p>${item.qty} x $${item.price}</p>
                    </div>
                    <span>$${(item.price * item.qty).toLocaleString()}</span>
                </div>
            `;
        });
        
        const cartTotal = document.getElementById('cart-total');
        const cartFinalTotal = document.getElementById('cart-final-total');
        if (cartTotal) cartTotal.innerText = `$${total.toLocaleString()}`;
        if (cartFinalTotal) cartFinalTotal.innerText = `$${total.toLocaleString()}`;
    }
}

// Modal Animation Helpers
function openModal(modal) {
    if (!modal) return;
    gsap.set(modal, { display: 'flex' });
    gsap.fromTo(modal.querySelector('.modal-content'), 
        { scale: 0.8, opacity: 0, y: 50 },
        { scale: 1, opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' }
    );
}

function closeModal(modal) {
    if (!modal) return;
    gsap.to(modal.querySelector('.modal-content'), {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: 0.4,
        ease: 'expo.in',
        onComplete: () => {
            gsap.set(modal, { display: 'none' });
        }
    });
}

// Close Buttons
document.querySelectorAll('.close-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
        closeModal(e.target.closest('.modal-overlay'));
    });
});

// Open Cart
if (floatingCartBtn) {
    floatingCartBtn.addEventListener('click', () => openModal(cartModal));
}

// Checkout Logic
const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('cust-name').value;
        
        // Simulate Motion Graphics Success
        const modalContent = cartModal.querySelector('.modal-content');
        gsap.to(modalContent, {
            rotationY: 360,
            scale: 0,
            opacity: 0,
            duration: 1,
            ease: 'back.in(1.7)',
            onComplete: () => {
                alert(`Thank you ${name}! Your order has been placed successfully.`);
                cart = [];
                updateCartUI();
                if (floatingCartBtn) gsap.set(floatingCartBtn, { display: 'none' });
                closeModal(cartModal);
                // Reset modal for next time
                gsap.set(modalContent, { rotationY: 0, scale: 1, opacity: 1 });
            }
        });
    });
}

// 6. GSAP Premium Animations
gsap.registerPlugin(ScrollTrigger);

// Products Page Grid Reveal
if (document.querySelector('.all-products-grid')) {
    gsap.fromTo('.product-item-card', 
        { y: 40, opacity: 0 },
        {
            scrollTrigger: {
                trigger: '.all-products-grid',
                start: 'top 95%',
            },
            y: 0,
            opacity: 1,
            stagger: 0.03,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: "all"
        }
    );
}

// Button Micro-interactions
if (typeof Motion !== 'undefined') {
    const { animate: mAnimate, spring } = Motion;
    document.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            mAnimate(btn, { scale: 1.05 }, { duration: 0.3, easing: spring() });
        });
        btn.addEventListener('mouseleave', () => {
            mAnimate(btn, { scale: 1 }, { duration: 0.3, easing: spring() });
        });
    });
}

console.log("LG Store UI Engine v3.6 Loaded - Multi-page Stable.");

console.log("LG Store UI Engine v3.5 Loaded - E-commerce Ready.");

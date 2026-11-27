/* =========================================
   VLORIA - PRODUCTS DATA
========================================= */

const products = [
    {
        id: 1,
        name: "Essential Oversized T-Shirt",
        category: "MEN",
        price: 650,
        oldPrice: 800,
        badge: "BEST SELLER",
        image: "assets/download (6).jfif"
    },
    {
        id: 2,
        name: "Classic Streetwear Hoodie",
        category: "MEN",
        price: 1200,
        oldPrice: null,
        badge: "NEW",
        image: "assets/Luxury Matte Stone Hoodie with Premium Contemporary Streetwear Fee.jfif"
    },
    {
        id: 3,
        name: "Premium Minimal Shirt",
        category: "WOMEN",
        price: 850,
        oldPrice: 1000,
        badge: "SALE",
        image: "assets/Chic White Shirt_ Effortless Street & Studio Looks.jfif"
    },
    {
        id: 4,
        name: "Urban Casual Jacket",
        category: "MEN",
        price: 1750,
        oldPrice: null,
        badge: "NEW",
        image: "assets/미국 레트로 브라운 재킷 남성용 두꺼운 코튼 코트 겨울 따뜻한 방한 스탠드 칼라 코튼 의류 청소년 패션.jfif"
    },
    {
        id: 5,
        name: "Modern Fashion Top",
        category: "WOMEN",
        price: 750,
        oldPrice: null,
        badge: "NEW",
        image: "assets/Women's Elegant Sexy Asymmetric-Shoulder Top,Cream White Summer Pleated Blouse,Tropical Cocktail Party Night Out Apparel,Versatile Office Daily.jfif"
    },
    {
        id: 6,
        name: "Premium Black pants",
        category: "MEN",
        price: 1350,
        oldPrice: 1550,
        badge: "SALE",
        image: "assets/Calça Social Preta Masculina Wide Leg com Prega - Old Money Aesthetic.jfif"
    },
    {
        id: 7,
        name: "Elegant Streetwear Outfit",
        category: "WOMEN",
        price: 1100,
        oldPrice: null,
        badge: "NEW",
        image: "assets/This Clean Girl Outfit Is So Easy to Copy 🤍.jfif"
    },
    {
        id: 8,
        name: "Urban Essential Jacket",
        category: "MEN",
        price: 1900,
        oldPrice: null,
        badge: "EXCLUSIVE",
        image: "assets/download (7).jfif"
    }
];


/* =========================================
   GLOBAL VARIABLES
========================================= */

let cart = [];

const productsGrid = document.getElementById("productsGrid");
const cartCount = document.querySelector(".cart-count");
const cartButton = document.querySelector(".cart-btn");

const STORAGE_KEY = "vloria_cart";


/* =========================================
   FORMAT PRICE
========================================= */

function formatPrice(price) {
    return price.toLocaleString("en-EG") + " EGP";
}


/* =========================================
   LOAD SAVED CART
========================================= */

function loadCart() {

    try {

        const savedCart = localStorage.getItem(STORAGE_KEY);

        if (!savedCart) return;

        const parsedCart = JSON.parse(savedCart);

        if (!Array.isArray(parsedCart)) return;

        cart = parsedCart
            .map(item => {

                const product = products.find(p => p.id === item.id);

                if (!product) return null;

                const quantity = Number(item.quantity);

                if (!Number.isInteger(quantity) || quantity < 1) {
                    return null;
                }

                return {
                    ...product,
                    quantity
                };

            })
            .filter(Boolean);

    } catch (error) {

        console.error("Could not load saved cart:", error);

        cart = [];

    }

}


/* =========================================
   SAVE CART
========================================= */

function saveCart() {

    try {

        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));

    } catch (error) {

        console.error("Could not save cart:", error);

    }

}


/* =========================================
   DISPLAY PRODUCTS
========================================= */

function displayProducts(searchTerm = "") {

    if (!productsGrid) return;

    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(normalizedSearch) ||
            product.category.toLowerCase().includes(normalizedSearch) ||
            product.badge.toLowerCase().includes(normalizedSearch)
        );

    });

    if (filteredProducts.length === 0) {

        productsGrid.innerHTML = `
            <div class="no-products-message">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h3>No products found</h3>
                <p>Try searching for something else.</p>
            </div>
        `;

        return;

    }

    productsGrid.innerHTML = filteredProducts.map(product => {

        return `
            <div class="product-card">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                    <span class="product-badge">
                        ${product.badge}
                    </span>

                    <button
                        class="add-cart-btn"
                        onclick="addToCart(${product.id})"
                        aria-label="Add ${product.name} to bag"
                    >
                        <i class="fa-solid fa-bag-shopping"></i>
                        ADD TO BAG
                    </button>

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <span class="product-price">
                        ${formatPrice(product.price)}
                    </span>

                    ${
                        product.oldPrice
                        ?
                        `<span class="product-old-price">
                            ${formatPrice(product.oldPrice)}
                        </span>`
                        :
                        ""
                    }

                </div>

            </div>
        `;

    }).join("");

}


/* =========================================
   PRODUCT BUTTON STYLE
========================================= */

const productButtonStyle = document.createElement("style");

productButtonStyle.textContent = `

    .add-cart-btn {
        position: absolute;
        bottom: 12px;
        left: 12px;
        right: 12px;
        height: 45px;
        background: #ffffff;
        color: #111111;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 1px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        transform: translateY(15px);
        opacity: 0;
        transition: 0.3s;
    }

    .product-card:hover .add-cart-btn,
    .product-card:focus-within .add-cart-btn {
        transform: translateY(0);
        opacity: 1;
    }

    .add-cart-btn:hover {
        background: #b69b72;
        color: white;
    }

    .no-products-message {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        color: #888;
    }

    .no-products-message i {
        font-size: 30px;
        margin-bottom: 20px;
    }

    .no-products-message h3 {
        color: #111;
        margin-bottom: 10px;
    }

    .no-products-message p {
        font-size: 13px;
    }

    @media (max-width: 700px) {

        .add-cart-btn {
            position: static;
            opacity: 1;
            transform: none;
            height: 38px;
            margin-top: 10px;
            font-size: 9px;
            background: #111111;
            color: white;
        }

    }

`;

document.head.appendChild(productButtonStyle);


/* =========================================
   SHOPPING CART
========================================= */

function createCart() {

    const cartHTML = `

        <div class="cart-overlay" id="cartOverlay">

            <div class="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag">

                <div class="cart-header">

                    <h2>YOUR BAG</h2>

                    <button id="closeCart" aria-label="Close shopping bag">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

                <div class="cart-items" id="cartItems"></div>

                <div class="cart-footer">

                    <div class="cart-total">
                        <span>SUBTOTAL</span>
                        <strong id="cartTotal">0 EGP</strong>
                    </div>

                    <button class="checkout-btn" id="checkoutBtn">
                        PROCEED TO CHECKOUT
                    </button>

                    <p>Shipping calculated at checkout.</p>

                </div>

            </div>

        </div>

    `;

    document.body.insertAdjacentHTML("beforeend", cartHTML);

    const style = document.createElement("style");

    style.textContent = `

        .cart-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,.55);
            z-index: 2000;
            visibility: hidden;
            opacity: 0;
            transition: .3s;
        }

        .cart-overlay.active {
            visibility: visible;
            opacity: 1;
        }

        .cart-drawer {
            position: absolute;
            right: 0;
            top: 0;
            height: 100%;
            width: min(450px, 100%);
            background: white;
            padding: 30px;
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: .4s;
        }

        .cart-overlay.active .cart-drawer {
            transform: translateX(0);
        }

        .cart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 25px;
            border-bottom: 1px solid #eee;
        }

        .cart-header h2 {
            font-size: 19px;
            letter-spacing: 2px;
        }

        .cart-header button {
            font-size: 22px;
        }

        .cart-items {
            flex: 1;
            overflow-y: auto;
            padding-top: 20px;
        }

        .cart-empty {
            text-align: center;
            margin-top: 100px;
            color: #888;
            font-size: 13px;
        }

        .cart-empty i {
            font-size: 30px;
            margin-bottom: 15px;
        }

        .cart-item {
            display: flex;
            gap: 15px;
            margin-bottom: 22px;
        }

        .cart-item img {
            width: 85px;
            height: 105px;
            object-fit: cover;
        }

        .cart-item-info {
            flex: 1;
        }

        .cart-item-info h4 {
            font-size: 12px;
            margin: 5px 0 10px;
        }

        .cart-item-info p {
            font-size: 12px;
            color: #b69b72;
            font-weight: 700;
        }

        .cart-item-actions {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-top: 12px;
        }

        .cart-item-actions button {
            width: 25px;
            height: 25px;
            border: 1px solid #ddd;
        }

        .cart-item-actions button:hover {
            background: #111;
            color: white;
        }

        .cart-item-actions span {
            font-size: 12px;
        }

        .remove-item {
            margin-left: auto;
            color: #999;
        }

        .cart-footer {
            padding-top: 20px;
            border-top: 1px solid #eee;
        }

        .cart-total {
            display: flex;
            justify-content: space-between;
            margin-bottom: 20px;
            font-size: 13px;
        }

        .checkout-btn {
            width: 100%;
            height: 55px;
            background: #111;
            color: white;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 1px;
        }

        .checkout-btn:hover {
            background: #b69b72;
        }

        .cart-footer > p {
            text-align: center;
            font-size: 10px;
            color: #999;
            margin-top: 13px;
        }

        body.cart-open {
            overflow: hidden;
        }

        @media (max-width: 500px) {
            .cart-drawer {
                padding: 22px;
            }
        }

    `;

    document.head.appendChild(style);

}

createCart();


/* =========================================
   OPEN & CLOSE CART
========================================= */

function openCart() {

    const overlay = document.getElementById("cartOverlay");

    overlay.classList.add("active");

    document.body.classList.add("cart-open");

    document.getElementById("closeCart").focus();

}

function closeCart() {

    const overlay = document.getElementById("cartOverlay");

    overlay.classList.remove("active");

    document.body.classList.remove("cart-open");

    if (cartButton) {
        cartButton.focus();
    }

}

if (cartButton) {
    cartButton.addEventListener("click", openCart);
}

document.getElementById("closeCart").addEventListener("click", closeCart);

document.getElementById("cartOverlay").addEventListener("click", function(e) {

    if (e.target === this) {
        closeCart();
    }

});


/* =========================================
   ADD TO CART
========================================= */

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    showNotification("Product added to your bag");

}


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fa-solid fa-bag-shopping"></i>
                <p>Your bag is currently empty.</p>
            </div>
        `;

        cartTotal.textContent = "0 EGP";

        saveCart();

        return;

    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>${formatPrice(item.price)}</p>

                <div class="cart-item-actions">

                    <button
                        onclick="changeQuantity(${item.id}, -1)"
                        aria-label="Decrease quantity"
                    >-</button>

                    <span>${item.quantity}</span>

                    <button
                        onclick="changeQuantity(${item.id}, 1)"
                        aria-label="Increase quantity"
                    >+</button>

                    <button
                        class="remove-item"
                        onclick="removeFromCart(${item.id})"
                        aria-label="Remove product"
                    >
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>

        </div>

    `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = formatPrice(total);

    saveCart();

}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(productId, amount) {

    const item = cart.find(p => p.id === productId);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {

        cart = cart.filter(p => p.id !== productId);

    }

    updateCart();

}


/* =========================================
   REMOVE PRODUCT
========================================= */

function removeFromCart(productId) {

    cart = cart.filter(p => p.id !== productId);

    updateCart();

    showNotification("Product removed from your bag");

}


/* =========================================
   NOTIFICATION
========================================= */

function showNotification(message) {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "notification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(notification.timeout);

    notification.timeout = setTimeout(() => {

        notification.classList.remove("show");

    }, 2500);

}

const notificationStyle = document.createElement("style");

notificationStyle.textContent = `

    #notification {
        position: fixed;
        bottom: 25px;
        left: 50%;
        transform: translate(-50%, 20px);
        background: #111;
        color: white;
        padding: 16px 25px;
        font-size: 12px;
        z-index: 3000;
        opacity: 0;
        visibility: hidden;
        transition: .3s;
        text-align: center;
        max-width: 90%;
    }

    #notification.show {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, 0);
    }

`;

document.head.appendChild(notificationStyle);


/* =========================================
   MOBILE MENU
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("fa-bars", !isOpen);
            icon.classList.toggle("fa-xmark", isOpen);
        }

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation menu");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.add("fa-bars");
                icon.classList.remove("fa-xmark");
            }

        });

    });

}


/* =========================================
   SEARCH
========================================= */

function createSearch() {

    const searchButton = document.getElementById("searchToggle");

    if (!searchButton) return;

    const searchHTML = `

        <div class="search-overlay" id="searchOverlay">

            <div class="search-box">

                <div class="search-header">

                    <h2>SEARCH VLORIA</h2>

                    <button id="closeSearch" aria-label="Close search">
                        <i class="fa-solid fa-xmark"></i>
                    </button>

                </div>

                <div class="search-input-wrapper">

                    <i class="fa-solid fa-magnifying-glass"></i>

                    <input
                        type="search"
                        id="productSearch"
                        placeholder="Search for products..."
                        autocomplete="off"
                    >

                </div>

                <p class="search-hint">
                    Search by product name or category.
                </p>

            </div>

        </div>

    `;

    document.body.insertAdjacentHTML("beforeend", searchHTML);

    const searchStyle = document.createElement("style");

    searchStyle.textContent = `

        .search-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,.65);
            z-index: 2500;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding: 100px 20px 20px;
            opacity: 0;
            visibility: hidden;
            transition: .3s;
        }

        .search-overlay.active {
            opacity: 1;
            visibility: visible;
        }

        .search-box {
            width: 100%;
            max-width: 650px;
            background: white;
            padding: 30px;
            transform: translateY(-20px);
            transition: .3s;
        }

        .search-overlay.active .search-box {
            transform: translateY(0);
        }

        .search-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 25px;
        }

        .search-header h2 {
            font-size: 18px;
            letter-spacing: 2px;
        }

        .search-header button {
            font-size: 22px;
        }

        .search-input-wrapper {
            display: flex;
            align-items: center;
            gap: 15px;
            border-bottom: 1px solid #111;
            padding-bottom: 15px;
        }

        .search-input-wrapper i {
            color: #b69b72;
        }

        .search-input-wrapper input {
            width: 100%;
            border: none;
            outline: none;
            font-family: inherit;
            font-size: 14px;
            background: transparent;
        }

        .search-hint {
            color: #888;
            font-size: 11px;
            margin-top: 15px;
        }

        @media (max-width: 500px) {

            .search-overlay {
                padding: 80px 12px 12px;
            }

            .search-box {
                padding: 22px;
            }

        }

    `;

    document.head.appendChild(searchStyle);

    const searchOverlay = document.getElementById("searchOverlay");
    const closeSearch = document.getElementById("closeSearch");
    const searchInput = document.getElementById("productSearch");

    function openSearch() {

        searchOverlay.classList.add("active");

        searchInput.value = "";

        searchInput.focus();

    }

    function closeSearchPanel() {

        searchOverlay.classList.remove("active");

        searchInput.value = "";

        displayProducts();

        searchButton.focus();

    }

    searchButton.addEventListener("click", openSearch);

    closeSearch.addEventListener("click", closeSearchPanel);

    searchOverlay.addEventListener("click", function(e) {

        if (e.target === searchOverlay) {
            closeSearchPanel();
        }

    });

    searchInput.addEventListener("input", function() {

        displayProducts(this.value);

    });

    searchInput.addEventListener("keydown", function(e) {

        if (e.key === "Enter") {

            searchOverlay.classList.remove("active");

            document.getElementById("shop")?.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}

createSearch();


/* =========================================
   SCROLL REVEAL ANIMATIONS
========================================= */

function initializeScrollReveal() {

    const revealSections = document.querySelectorAll(".reveal-section");
    const underlineTitles = document.querySelectorAll(".underline-reveal");

    if (!("IntersectionObserver" in window)) {

        revealSections.forEach(section => {
            section.classList.add("is-visible");
        });

        underlineTitles.forEach(title => {
            title.classList.add("is-visible");
        });

        document.documentElement.classList.add("js-ready");

        return;

    }

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -50px 0px"
    });

    revealSections.forEach(section => {
        revealObserver.observe(section);
    });


    const underlineObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.35
    });

    underlineTitles.forEach(title => {
        underlineObserver.observe(title);
    });

    // يتم تفعيل الإخفاء بعد تجهيز المراقبين
    document.documentElement.classList.add("js-ready");

}


/* =========================================
   ACTIVE NAVIGATION ON SCROLL
========================================= */

function initializeActiveNavigation() {

    const navItems = document.querySelectorAll(
        '.nav-links a[href^="#"]'
    );

    const sectionIds = [
        "home",
        "about",
        "collections",
        "shop",
        "contact"
    ];

    const sections = sectionIds
        .map(id => document.getElementById(id))
        .filter(Boolean);

    if (!navItems.length || !sections.length) return;

    function updateActiveNavigation() {

        const scrollPosition = window.scrollY;
        const activationPoint = window.innerHeight * 0.35;

        let currentSection = sections[0];

        sections.forEach(section => {

            const sectionTop = section.getBoundingClientRect().top + scrollPosition;

            if (scrollPosition + activationPoint >= sectionTop) {
                currentSection = section;
            }

        });

        navItems.forEach(link => {

            const isActive = link.getAttribute("href") === `#${currentSection.id}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    let ticking = false;

    function handleScroll() {

        if (!ticking) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                ticking = false;

            });

            ticking = true;

        }

    }

    window.addEventListener("scroll", handleScroll, {
        passive: true
    });

    window.addEventListener("resize", updateActiveNavigation);

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            const targetId = link.getAttribute("href").slice(1);

            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                navItems.forEach(item => item.classList.remove("active"));
                link.classList.add("active");
            }

        });

    });

    updateActiveNavigation();

}


/* =========================================
   NEWSLETTER
========================================= */

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(e) {

        e.preventDefault();

        showNotification("Thank you for joining VLORIA!");

        newsletterForm.reset();

    });

}


/* =========================================
   CHECKOUT PLACEHOLDER
========================================= */

const checkoutButton = document.getElementById("checkoutBtn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", () => {

        if (cart.length === 0) {

            showNotification("Your shopping bag is empty");

            return;

        }

        showNotification("Checkout will be available soon!");

    });

}


/* =========================================
   KEYBOARD SHORTCUTS
========================================= */

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {

        const cartOverlay = document.getElementById("cartOverlay");
        const searchOverlay = document.getElementById("searchOverlay");

        if (cartOverlay && cartOverlay.classList.contains("active")) {
            closeCart();
        }

        if (searchOverlay && searchOverlay.classList.contains("active")) {

            searchOverlay.classList.remove("active");

            displayProducts();

        }

    }

});


/* =========================================
   INITIALIZE WEBSITE
========================================= */

loadCart();

displayProducts();

updateCart();

initializeScrollReveal();

initializeActiveNavigation();

console.log("VLORIA website initialized successfully!");
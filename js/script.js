let searchForm = document.querySelector('.search-form');

// Check for Farmer Role in URL
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('role') === 'farmer') {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        navbar.innerHTML = `
            <a href="farmer/farmerindex.html" style="font-size: 1.7rem; color: #666; margin: 0 1rem;">farmer panel</a>
            <a href="shop.html?role=farmer">shop</a>
        `;

        // Also update logo link to point to farmer panel
        const logo = document.querySelector('.logo-1');
        if (logo) logo.href = 'farmer/farmerindex.html';

        // Remove search and cart icons if they exist in header
        const icons = document.querySelector('.icons');
        if (icons) {
            const searchBtn = icons.querySelector('#search-btn');
            const cartBtn = icons.querySelector('#cart-btn');
            if (searchBtn) searchBtn.remove();
            if (cartBtn) cartBtn.remove();
        }
    }
}


document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let cart = document.querySelector('.shopping-cart');

document.querySelector('#cart-btn').onclick = () => {
    cart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let loginForm = document.querySelector('.login-form');

document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    cart.classList.remove('active');
    navbar.classList.remove('active');
}

let navbar = document.querySelector('.navbar');

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
}

window.onscroll = () => {
    searchForm.classList.remove('active');
    cart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

let slides = document.querySelectorAll('.home .slides-container .slide');
let index = 0;

function next() {
    if (slides.length > 0) {
        slides[index].classList.remove('active');
        index = (index + 1) % slides.length;
        slides[index].classList.add('active');
    }
}

function prev() {
    if (slides.length > 0) {
        slides[index].classList.remove('active');
        index = (index - 1 + slides.length) % slides.length;
        slides[index].classList.add('active');
    }
}

/* --- Product Data & Cart Logic --- */

const products = [
    { id: 1, name: 'Fresh Orange', price: 250, unit: 'dozen', stock: 50, image: 'image/product-1.jpg', seller: 'Ram Poudel', description: 'Experience the burst of citrusy goodness with our hand-picked, 100% organic Fresh Oranges. Grown without harmful pesticides, these oranges are packed with Vitamin C and essential nutrients. Perfect for juicing or a healthy snack, they bring the farm-fresh taste directly to your table.' },
    { id: 2, name: 'Fresh Onion', price: 250, unit: 'kg', stock: 100, image: 'image/product-2.jpg', seller: 'Sita Devi', description: 'Our Fresh Onions are organically cultivated to ensure the best flavor and quality. Essential for every kitchen, these onions add a rich, savory taste to your dishes. Free from artificial chemicals, they are harvested at the peak of freshness to guarantee superior texture and taste.' },

    { id: 4, name: 'Fresh Cabbage', price: 250, unit: 'kg', stock: 30, image: 'image/product-4.jpg', seller: 'Gita Sharma', description: 'Enjoy the crunch and natural sweetness of our Fresh Cabbage. Grown organically, it is rich in fiber and vitamins. Ideal for salads, stir-fries, or soups, this cabbage is harvested fresh to ensure it retains its nutritional value and crisp texture.' },
    { id: 5, name: 'Fresh Potato', price: 250, unit: 'kg', stock: 150, image: 'image/product-5.jpg', seller: 'Krishna Yadav', description: 'Our Fresh Potatoes are a staple for any pantry, grown organically in nutrient-rich soil. Versatile and delicious, they are perfect for baking, mashing, or frying. Free from synthetic fertilizers, these potatoes offer a natural, earthy flavor that complements any dish.' },
    { id: 6, name: 'Fresh Avocado', price: 250, unit: 'kg', stock: 20, image: 'image/product-6.jpg', seller: 'Maya Gurung', description: 'Indulge in the creamy, rich texture of our Fresh Avocados. 100% organic and packed with heart-healthy fats, they are perfect for toast, salads, or guacamole. Carefully selected for ripeness, these avocados bring a touch of luxury and health to your diet.' },
    { id: 7, name: 'Fresh Carrot', price: 250, unit: 'kg', stock: 80, image: 'image/product-7.jpg', seller: 'Ramesh Thapa', description: 'Crunch into the sweetness of our Fresh Carrots, grown organically to preserve their natural flavor and nutrients. High in beta-carotene and vitamins, they are excellent for snacking, cooking, or juicing. Farm-fresh and chemical-free, they are a healthy addition to any meal.' },
    { id: 8, name: 'Green Lemon', price: 250, unit: 'dozen', stock: 40, image: 'image/product-8.jpg', seller: 'Suntali Tamang', description: 'Add a zesty kick to your drinks and dishes with our Green Lemons. Grown organically, these lemons are bursting with tangy flavor and Vitamin C. Perfect for garnishing, marinades, or refreshing beverages, they offer a pure, natural taste without any artificial additives.' },
    // Add more products as needed to match your images
];

// Initialize Cart
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];

function saveCart() {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartUI();
}

function addToCart(productId, quantity = 1, unit = 'kg') {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId && item.unit === unit);
    if (existingItem) {
        existingItem.quantity += parseInt(quantity);
    } else {
        cartItems.push({ ...product, quantity: parseInt(quantity), unit: unit });
    }
    saveCart();
    saveCart();
    showToast('Product added to cart!');
}

function showToast(message) {
    // Remove existing toast if present
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <div class="content">
            <span>${message}</span>
        </div>
    `;
    document.body.appendChild(toast);

    // Trigger reflow to enable transition
    setTimeout(() => {
        toast.classList.add('active');
    }, 100);

    // Remove after 1.5 seconds
    setTimeout(() => {
        toast.classList.remove('active');
        setTimeout(() => {
            toast.remove();
        }, 400); // Wait for transition to finish
    }, 1500);
}

function removeFromCart(productId, unit) {
    cartItems = cartItems.filter(item => !(item.id === productId && item.unit === unit));
    saveCart();
    showToast('Product removed from cart!');
}

function updateCartUI() {
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalElement = document.getElementById('cart-total');

    if (!cartContainer || !cartTotalElement) return;

    cartContainer.innerHTML = '';
    let total = 0;

    cartItems.forEach(item => {
        total += item.price * item.quantity;
        const cartItem = document.createElement('div');
        cartItem.classList.add('box');
        cartItem.innerHTML = `
            <i class="fas fa-times" onclick="removeFromCart(${item.id}, '${item.unit}')"></i>
            <img src="${item.image}" alt="">
            <div class="content">
                <h3>${item.name} (${item.unit})</h3>
                <span class="quantity">${item.quantity}</span>
                <span class="multiply">x</span>
                <span class="price">Rs.${item.price}</span>
            </div>
        `;
        cartContainer.appendChild(cartItem);
    });

    cartTotalElement.innerText = 'Rs.' + total;

    // Update Cart Badge
    const cartBadge = document.querySelector('#cart-btn span');
    if (cartBadge) {
        const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
        cartBadge.innerText = totalItems;
    }
}

// Load Product Details on sproduct.html
function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = parseInt(params.get('id'));
    const container = document.getElementById('product-details-container');

    if (container) {
        const product = products.find(p => p.id === productId);
        if (product) {
            container.innerHTML = `
                <div class="box-container product-detail-box">
                    <div class="image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="content">
                        <h3>${product.name}</h3>
                        <div class="price">Rs.${product.price} / ${product.unit}</div>
                        <p>${product.description}</p>
                        <div class="stock-info" style="color: #666; font-size: 1.4rem; margin-bottom: 0.5rem;">
                            Available Goods: <span style="color: #bac34e; font-weight: 600;">${product.stock} ${product.unit}</span>
                        </div>
                        <div class="quantity-control">
                            <span>Quantity (${product.unit}): </span>
                            <input type="number" id="product-quantity" value="1" min="1">
                        </div>
                        <a href="#" class="btn" onclick="addToCart(${product.id}, document.getElementById('product-quantity').value, '${product.unit}'); return false;">add to cart</a>
                        <div class="seller-info">Sold by ${product.seller || 'Agrimart'}</div>
                    </div>
                </div>
            `;
        } else {
            container.innerHTML = '<h2 style="text-align:center; font-size: 2rem;">Product not found!</h2>';
        }
    }
}

// Run on page load
window.onload = () => {
    updateCartUI();
    loadProductDetails();

    // Re-attach scroll handler if needed, or other init logic
    if (window.scrollY > 80) {
        document.querySelector('.header .header-2').classList.add('active');
    } else {
        document.querySelector('.header .header-2').classList.remove('active');
    }

    fadeOut();
}

function loader() {
    document.querySelector('.loader-container').classList.add('active');
}

function fadeOut() {
    setTimeout(loader, 4000);
}
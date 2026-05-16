// Product Data
const cakes = [
    {
        id: 1,
        name: "Classic Chocolate Ganache",
        price: 1200,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Chocolate Cake"
    },
    {
        id: 2,
        name: "Blush Pink Celebration",
        price: 1500,
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Birthday Cake"
    },
    {
        id: 3,
        name: "Imperial Ivory Cascade",
        price: 5800,
        image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Wedding Cake"
    },
    {
        id: 4,
        name: "Golden Vanilla Dream",
        price: 1100,
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Cupcakes"
    },
    {
        id: 5,
        name: "Berry Velvet Delight",
        price: 1300,
        image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    },
    {
        id: 6,
        name: "Premium Assorted Cupcakes",
        price: 800,
        image: "https://images.unsplash.com/photo-1519869325930-281384150729?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Cupcakes"
    },
    {
        id: 7,
        name: "Lemon Zest Cloud",
        price: 1150,
        image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Fruit Cake"
    },
    {
        id: 8,
        name: "Red Velvet Rose",
        price: 1400,
        image: "https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    },
    {
        id: 9,
        name: "Blueberry Bliss Cheesecake",
        price: 1600,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Cheesecake"
    },
    {
        id: 10,
        name: "Matcha Zen Garden",
        price: 1350,
        image: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Tea Cake"
    },
    {
        id: 11,
        name: "Salted Caramel Pecan",
        price: 1450,
        image: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    },
    {
        id: 12,
        name: "Strawberry Dream Shortcake",
        price: 1250,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Fruit Cake"
    },
    {
        id: 13,
        name: "Tiramisu Elegance",
        price: 1550,
        image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    },
    {
        id: 14,
        name: "Coconut Cream Paradise",
        price: 1200,
        image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    },
    {
        id: 15,
        name: "Mango Passionfruit Zest",
        price: 1300,
        image: "https://images.unsplash.com/photo-1534353473418-4cfa6c56fd38?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Fruit Cake"
    },
    {
        id: 16,
        name: "Lavender Honey Infusion",
        price: 1400,
        image: "https://images.unsplash.com/photo-1514517604298-cf80e0fb7f1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        category: "Specialty"
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('sweetLuxeCart')) || [];

// DOM Elements
const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const customizeForm = document.getElementById('customize-form');

// Render Products
function renderProducts() {
    productGrid.innerHTML = cakes.map(cake => `
        <div class="product-card fade-in">
            <div class="product-img">
                <img src="${cake.image}" alt="${cake.name}">
            </div>
            <div class="product-info">
                <h3>${cake.name}</h3>
                <p class="product-price">₹${cake.price}</p>
                <button class="add-to-cart" onclick="addToCart(${cake.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    // Trigger scroll animation check after rendering
    handleScrollAnimation();
}

// Cart Functions
function addToCart(productId) {
    const cake = cakes.find(p => p.id === productId);
    if (cake) {
        cart.push({ ...cake, cartId: Date.now() });
        updateCart();
        openCartSidebar();
    }
}

function updateCart() {
    localStorage.setItem('sweetLuxeCart', JSON.stringify(cart));
    cartCount.textContent = cart.length;
    renderCartItems();
}

function renderCartItems() {
    cartItemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price}</p>
                ${item.customName ? `<small>Msg: ${item.customName} (${item.size})</small>` : ''}
            </div>
            <button class="remove-item" onclick="removeFromCart(${index})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    cartTotalPrice.textContent = `₹${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function openCartSidebar() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
}

// Customization Form
customizeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cake-name').value;
    const size = document.getElementById('cake-size').value;
    
    let price = 1200; // base price for medium
    if (size === 'small') price = 800;
    if (size === 'large') price = 1800;

    const customCake = {
        id: 999, // Unique ID for custom
        cartId: Date.now(),
        name: "Customized Celebration Cake",
        price: price,
        image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
        customName: name,
        size: size
    };

    cart.push(customCake);
    updateCart();
    openCartSidebar();
    customizeForm.reset();
});

// Scroll Animations
function handleScrollAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 100;
        if (isVisible) {
            el.classList.add('appear');
        }
    });
}

// Event Listeners
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openCartSidebar();
});
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
window.addEventListener('scroll', handleScrollAnimation);

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCart();
    handleScrollAnimation();
});

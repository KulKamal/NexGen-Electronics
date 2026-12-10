// Edit this list to change the catalog. Image paths point to files in includes/images/.
const products = [
    // Watches
    { id: 'apple-watch-12', category: 'watches', name: 'Apple Watch Series 12 42mm Space Grey Aluminium Case GPS + Cellular Sport Band (S/M) [Navy Blue]', price: 799, image: 'includes/images/applewatch.webp' },

    { id: 'samsung-watch-9', category: 'watches', name: 'Samsung Galaxy Watch9 44mm (Silver)', price: 489, image: 'includes/images/samsung.webp' },
    
    { id: 'google-pixel-watch-5', category: 'watches', name: 'Google Pixel Watch 5 41mm (Matte Black/Obsidian Active Band 2nd Gen)', price: 649, image: 'includes/images/google.webp' },

    // Wireless headphones
    { id: 'jbl-tune-780nc', category: 'headphones', name: 'JBL Tune 780NC Wireless Over-Ear Noise Cancelling Headphones (Black)', price: 149, image: 'includes/images/jbl.webp' },

    { id: 'bose-quietcomfort', category: 'headphones', name: 'Bose QuietComfort Noise Cancelling Headphones (White Smoke)', price: 299, image: 'includes/images/bose.webp' },

    { id: 'beats-studio-pro', category: 'headphones', name: 'Beats Studio Pro ANC Over-Ear Wireless Headphones (Sand Grey)', price: 264, image: 'includes/images/beats.webp' },

    // Bluetooth speakers
    { id: 'marshall-kilburn-iii', category: 'speakers', name: 'Marshall Kilburn III Portable Speaker (Black & Brass)', price: 399, image: 'includes/images/marshall.webp' },

    { id: 'jbl-flip-7', category: 'speakers', name: 'JBL Flip 7 Portable Waterproof Bluetooth Speaker (Blue)', price: 129, image: 'includes/images/jblflip7.webp' },

    { id: 'ue-wonderboom-4', category: 'speakers', name: 'Ultimate Ears Wonderboom 4 Portable Bluetooth Speaker (Active Black)', price: 129, image: 'includes/images/ultimate.webp' }
];

// Keep cart contents between category pages and the cart page in this browser.
const CART_STORAGE_KEY = 'nexgenCart';

// Read saved cart data safely, falling back to an empty cart if storage is unavailable.
function readCart() {
    try {
        const savedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
        return Array.isArray(savedCart)
            ? savedCart.filter(item => item && typeof item.id === 'string')
            : [];
    } catch {
        return [];
    }
}

// Persist the current cart whenever an item or quantity changes.
function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
        // Cart actions still render for this visit if browser storage is disabled.
    }
}

// Format prices as Australian dollars without unnecessary decimal places.
function formatPrice(amount) {
    return new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: 'AUD',
        maximumFractionDigits: 2
    }).format(amount);
}

// Build a reusable product tile; product descriptions are intentionally not shown.
function productCard(product, cartPage = false, quantity = 1) {
    const image = `<div class="art product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>`;

    // Cart entries place a small image beside item details; shop entries stay as product tiles.
    if (cartPage) {
        return `
            <article class="product-card cart-product-card">
                <div class="cart-line-item">
                    ${image}
                    <div class="cart-line-details">
                        <h2>${product.name}</h2>
                        <strong class="price">${formatPrice(product.price)}</strong>
                        <div class="cart-controls">
                            <label>Qty <input class="quantity" type="number" min="1" value="${quantity}" data-id="${product.id}" aria-label="Quantity for ${product.name}"></label>
                            <button class="remove-item" type="button" data-id="${product.id}">Remove</button>
                        </div>
                    </div>
                </div>
            </article>`;
    }

    return `
        <article class="product-card">
            ${image}
            <h2>${product.name}</h2>
            <strong class="price">${formatPrice(product.price)}</strong>
            <button class="add-to-cart" type="button" data-id="${product.id}">Add to cart</button>
        </article>`;
}

// Turn the navigation button into a small-screen menu.
function setupMobileMenu() {
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('nav');
    if (!menu || !nav) return;

    menu.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
    });
}

// Render products for the category named on each category page.
function setupProductGrid() {
    const grid = document.querySelector('[data-products]');
    if (!grid) return;

    const categoryProducts = products.filter(product => product.category === grid.dataset.products);
    grid.innerHTML = categoryProducts.map(product => productCard(product)).join('');

    grid.addEventListener('click', event => {
        const button = event.target.closest('.add-to-cart');
        if (!button) return;

        const cart = readCart();
        const existingItem = cart.find(item => item.id === button.dataset.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ id: button.dataset.id, quantity: 1 });
        }
        saveCart(cart);

        const feedback = document.querySelector('.feedback');
        if (feedback) feedback.textContent = 'Product added to your cart.';
        button.textContent = 'Added to cart ✓';
        window.setTimeout(() => { button.textContent = 'Add to cart'; }, 1200);
    });
}

// Render saved items, update quantities, remove items and show the total.
function setupCartPage() {
    const cartList = document.querySelector('[data-cart]');
    if (!cartList) return;

    const total = document.querySelector('[data-cart-total]');
    const message = document.querySelector('[data-cart-message]');

    function renderCart() {
        const cart = readCart().filter(item => products.some(product => product.id === item.id));
        saveCart(cart);
        const cartProducts = cart.map(item => ({
            product: products.find(product => product.id === item.id),
            quantity: Math.max(1, Number(item.quantity) || 1)
        }));

        cartList.innerHTML = cartProducts.length
            ? cartProducts.map(item => productCard(item.product, true, item.quantity)).join('')
            : '<p class="empty-cart">Your cart is empty. Browse the shop to add a product.</p>';
        total.textContent = formatPrice(cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0));
    }

    cartList.addEventListener('change', event => {
        if (!event.target.matches('.quantity')) return;
        const cart = readCart();
        const item = cart.find(entry => entry.id === event.target.dataset.id);
        if (item) item.quantity = Math.max(1, Number(event.target.value) || 1);
        saveCart(cart);
        renderCart();
    });

    cartList.addEventListener('click', event => {
        const button = event.target.closest('.remove-item');
        if (!button) return;
        saveCart(readCart().filter(item => item.id !== button.dataset.id));
        renderCart();
    });

    // A demo checkout message keeps the cart local; it does not process payments.
    document.querySelector('[data-checkout]')?.addEventListener('click', () => {
        message.textContent = readCart().length ? 'Checkout is not connected yet. Your cart is saved in this browser.' : 'Add a product before checkout.';
    });

    renderCart();
}

// Preserve the existing contact form demo behaviour on the contact page.
function setupContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const message = form.querySelector('.form-message');
        if (!form.reportValidity()) return;
        message.textContent = `Thanks, ${form.elements.name.value}! Your message is ready. This demo does not send it.`;
        form.reset();
    });
}

// Start the page features once its HTML is ready.
document.addEventListener('DOMContentLoaded', () => {
    setupMobileMenu();
    setupProductGrid();
    setupCartPage();
    setupContactForm();
});


document.getElementById("year").textContent = new Date().getFullYear();
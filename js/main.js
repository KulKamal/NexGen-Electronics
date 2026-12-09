const products = [
    { category: 'headphones', name: 'Everyday Wireless', description: 'Comfortable over-ear sound for work, travel and downtime.', price: 79, icon: '🎧', color: 'blue' },

    { category: 'headphones', name: 'Studio Bluetooth', description: 'Rich sound and soft cushions for longer listening sessions.', price: 119, icon: '🎧', color: 'lavender' },

    { category: 'headphones', name: 'Pocket Buds', description: 'Lightweight wireless earbuds with a handy charging case.', price: 59, icon: '🎵', color: 'pink' },

    { category: 'watches', name: 'Active Smart Watch', description: 'Track your movement and see notifications at a glance.', price: 99, image: 'includes/images/watch.jpg', icon: '⌚', color: 'yellow' },

    { category: 'watches', name: 'Classic Smart Watch', description: 'A clean everyday look with useful fitness features.', price: 129, image: 'includes/images/watches.webp', icon: '⌚', color: 'blue' },

    { category: 'watches', name: 'Fit Smart Watch', description: 'A lightweight companion for walks, workouts and busy days.', price: 89, image: 'includes/images/watch.jpg', icon: '⌚', color: 'pink' },

     { category: 'watches', name: 'Classic Smart Watch', description: 'A clean everyday look with useful fitness features.', price: 129, image: 'includes/images/watches.webp', icon: '⌚', color: 'blue' },

    { category: 'speakers', name: 'Mini Bluetooth Speaker', description: 'Big sound in a compact speaker you can take anywhere.', price: 45, icon: '🔊', color: 'pink' },

    { category: 'speakers', name: 'Outdoor Sound Speaker', description: 'Portable sound for picnics, weekends and get-togethers.', price: 69, icon: '🔊', color: 'blue' },

    { category: 'speakers', name: 'Party Bluetooth Speaker', description: 'Fill the room with your favourite music.', price: 99, icon: '🎶', color: 'yellow' }

];

document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('.menu');
    const nav = document.querySelector('nav');
    if (menu && nav) menu.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', String(open));
    });

    const productGrid = document.querySelector('[data-products]');
    if (productGrid) {
        const category = productGrid.dataset.products;
        const categoryProducts = products.filter(product => product.category === category);
        productGrid.innerHTML = categoryProducts.map(product => `
            <article class="product-card">
                <div class="art ${product.color}">
                    ${product.image
                        ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
                        : `<span role="img" aria-label="${product.name}">${product.icon}</span>`}
                </div>
                <h2>${product.name}</h2>
                <p>${product.description}</p>
                <strong class="price">$${Number(product.price).toFixed(2)}</strong>
                <button class="add" type="button">Add to favourites ♡</button>
            </article>`).join('');
        productGrid.addEventListener('click', event => {
            const button = event.target.closest('.add');
            if (!button) return;
            const feedback = document.querySelector('.feedback');
            if (feedback) feedback.textContent = `${button.closest('article').querySelector('h2').textContent} added to your favourites!`;
            button.textContent = 'Added ✓';
        });
    }

    const form = document.querySelector('#contact-form');
    if (form) form.addEventListener('submit', event => {
        event.preventDefault();
        const message = form.querySelector('.form-message');
        if (!form.reportValidity()) return;
        message.textContent = `Thanks, ${form.elements.name.value}! Your message is ready. This demo does not send it.`;
        form.reset();
    });
});

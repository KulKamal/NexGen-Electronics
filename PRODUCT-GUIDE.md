# Editing the product catalog

Product details for all category pages are in the `products` array near the top of `js/main.js`. Each object has an `id`, `category`, `name`, `price`, and `image`.

## Change a product name or price

Edit the product's `name` or `price` value in `js/main.js`. Enter prices as numbers without a dollar sign (for example, `149` or `149.95`). Prices display in Australian dollars. The same product list drives the category pages and the cart.

## Replace a product image

1. Put the image file in `includes/images/`.
2. Change that product's `image` value to the relative path, such as `includes/images/new-headphones.webp`.
3. Keep the filename and extension exactly the same as the file. Product photos use `object-fit: contain` so the full image fits the responsive card.

## Add or remove a product

Copy one product object in the array, then give it a unique `id`, a category (`headphones`, `watches`, or `speakers`), a name, a numeric price, and an image path. Remove the complete object to remove it from the shop. The category value connects it to `headphones.html`, `watches.html`, or `speakers.html`.

## Cart behavior

“Add to cart” stores the product and quantity in this browser's local storage. The cart page supports quantity changes and item removal, and calculates the total. Checkout is a demo message only; it does not take payment or submit an order.

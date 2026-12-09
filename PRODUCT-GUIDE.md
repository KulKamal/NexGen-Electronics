# Editing products

The product list for all three category pages lives near the top of `js/main.js` in the `products` array. Each object represents one product. A product looks like this:

```js
{
    category: 'headphones',
    name: 'Everyday Wireless',
    description: 'Comfortable over-ear sound for work, travel and downtime.',
    price: 79,
    image: 'includes/images/everyday-wireless.jpg',
    icon: '🎧',
    color: 'blue'
}
```

## Change a name, description or price

Edit the matching `name`, `description` or `price` value in `js/main.js`. Enter the price as a number without a dollar sign (for example `89.95`); the page adds the `$` sign and two decimal places. Save and refresh the page.

## Change a product photo

1. Copy the new photo into `includes/images/` (for example, `includes/images/everyday-wireless.jpg`).
2. Set that product's `image` value to the matching relative path: `includes/images/everyday-wireless.jpg`.
3. Keep the `icon` value as a fallback reference. If you want the colored icon tile instead of a photo, remove the `image` property from that product.

Use a descriptive file name and make sure the spelling and file extension match exactly. The two sample watch products already use `includes/images/watch.jpg` and `includes/images/watches.webp`.

## Add or remove a product

Copy a product object in the array, change its details, and separate objects with commas. To remove a product, delete its whole object. Set `category` to one of `headphones`, `watches` or `speakers`; those values connect it to `headphones.html`, `watches.html` or `speakers.html`. The `color` value controls the tile background and can be `blue`, `yellow`, `pink` or `lavender`.

The storefront is a static demo: the “Add to favourites” buttons only show a confirmation on the page. They do not place an order or save a cart.

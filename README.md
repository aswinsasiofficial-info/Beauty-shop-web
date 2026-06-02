# BeautyHub Cosmetics - MVP E-commerce Website

A simple frontend e-commerce demo for cosmetics products built with HTML, CSS, Bootstrap, and JavaScript.

## Features Implemented

✅ **Product Browsing** - View all cosmetic products in a responsive grid layout
✅ **Category Filtering** - Filter products by Perfume, Shampoo, Soap, or Skincare
✅ **Product Details** - View complete product information on individual pages
✅ **Shopping Cart** - Add/remove products with LocalStorage persistence
✅ **Checkout Flow** - Complete fake checkout process with order confirmation
✅ **Responsive Design** - Mobile-friendly layout using Bootstrap 5
✅ **Professional Navigation** - Enhanced navbar with About and Contact sections
✅ **Rich Footer** - Comprehensive footer with contact info and quick links
✅ **About Page** - Company information, mission, team, and values
✅ **Contact Page** - Contact form, information, FAQ, and social media links
✅ **Real Product Images** - High-quality images from Unsplash
✅ **Enhanced UI/UX** - Modern styling with hover effects and animations

## Pages Included

1. **Home Page** (`index.html`) - Landing page with hero section and category navigation
2. **Products Page** (`products.html`) - Main shopping page with filtering
3. **Product Detail Page** (`product-detail.html`) - Individual product view
4. **Cart Page** (`cart.html`) - Shopping cart with item management
5. **Checkout Page** (`checkout.html`) - Order form and confirmation
6. **About Page** (`about.html`) - Company information and values
7. **Contact Page** (`contact.html`) - Contact form and information

## Technology Stack

- **HTML5** - Structure and content
- **CSS3** - Custom styling and layout
- **Bootstrap 5** - Responsive framework
- **JavaScript (ES6)** - Dynamic functionality
- **LocalStorage** - Client-side data persistence
- **Font Awesome** - Icons

## Product Categories

- **Perfumes** - Luxury fragrances from Chanel, Dior, Gucci
- **Shampoos** - Premium hair care products
- **Soaps** - Artisan and luxury body care
- **Skincare** - Facial treatments and moisturizers

## How to Run

1. Start a local server in the project directory:
   ```bash
   python -m http.server 8000
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

3. Alternatively, you can use VS Code Live Server extension or any local server.

## Data Structure

All product data is stored in `data/products.js` as a JavaScript array with the following structure:

```javascript
{
    id: 1,
    name: "Product Name",
    category: "Category",
    price: 99.99,
    image: "image-url",
    description: "Product description"
}
```

## Cart Functionality

- Products are stored in browser LocalStorage
- Cart persists between page refreshes
- Real-time cart count updates
- Add/remove items functionality
- Automatic total calculation

## Checkout Process

1. Review order summary
2. Fill shipping information form
3. Place order (fake processing)
4. Receive order confirmation with ID
5. Cart automatically cleared

## Responsive Features

- Mobile-first design approach
- Flexible grid layouts
- Touch-friendly navigation
- Adaptable image sizing
- Cross-device compatibility

## Project Structure

```
dummy/
├── index.html          # Home page
├── products.html       # Products listing
├── product-detail.html # Product details
├── cart.html          # Shopping cart
├── checkout.html      # Checkout page
├── about.html         # About company
├── contact.html       # Contact information
├── css/
│   └── style.css      # Custom styles
├── js/
│   └── main.js        # Main JavaScript functionality
├── data/
│   └── products.js    # Product data
└── README.md          # This file
```

## Testing the MVP

To verify all MVP requirements work:

1. ✅ Browse products from home page
2. ✅ Filter products by category
3. ✅ View product details
4. ✅ Add products to cart
5. ✅ View and manage cart items
6. ✅ Complete checkout process

## Future Enhancements (Not in MVP)

- User authentication system
- Backend integration
- Real payment processing
- Order history tracking
- Product search functionality
- Admin panel
- Reviews and ratings
- Wishlist functionality
- Blog section
- Newsletter signup
- Live chat support
- Multi-language support

## Notes

This is a frontend-only MVP demonstration. No actual purchases are processed, and all data is stored client-side.
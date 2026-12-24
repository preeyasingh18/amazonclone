// Sample product data served by GET /api/products.
// Same 8 products as frontend/src/data/products.js.
// Later this can be replaced with a real database.
// Images are free stock photos from Unsplash, cropped to 600x450 by the URL parameters.

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 2499,
    description: 'Over-ear Bluetooth headphones with 30 hours of battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: 3999,
    description: 'Tracks steps, heart rate and sleep. Water resistant.',
    image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 3,
    name: 'Laptop Backpack',
    price: 1299,
    description: 'Fits a 15.6 inch laptop, with padded straps and 3 compartments.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    price: 3499,
    description: 'Compact keyboard with tactile switches and white backlight.',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 5,
    name: 'Stainless Steel Bottle',
    price: 599,
    description: 'Keeps drinks cold for 24 hours or hot for 12. 750 ml.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 6,
    name: 'Running Shoes',
    price: 2199,
    description: 'Lightweight shoes with a cushioned sole for daily runs.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 7,
    name: 'Bluetooth Speaker',
    price: 1799,
    description: 'Portable speaker with deep bass and 12 hours of playtime.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&h=450&q=80',
  },
  {
    id: 8,
    name: 'Desk Lamp',
    price: 899,
    description: 'LED lamp with 3 brightness levels and a flexible neck.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&h=450&q=80',
  },
]

export default products

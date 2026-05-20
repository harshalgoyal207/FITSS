export const categories = [
  { id: 1, title: "HOODIES", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80" },
  { id: 2, title: "T-SHIRTS", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80" },
  { id: 3, title: "CARGO PANTS", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80" },
  { id: 4, title: "ACCESSORIES", image: "https://images.unsplash.com/photo-1556306535-0f09a536f0eb?w=500&q=80" },
];

export const products = [
  { id: 1, title: "CORE OVERSIZED TEE", color: "Jet Black", price: 999, image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80", description: "Premium heavyweight cotton oversized t-shirt with a relaxed drop-shoulder fit. Essential for your daily rotation." },
  { id: 2, title: "SHADOW HOODIE", color: "Sand Stone", price: 1799, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80", description: "Ultra-soft fleece hoodie featuring a double-lined hood and minimalist branding. Designed for maximum comfort." },
  { id: 3, title: "UTILITY CARGO", color: "Ash Grey", price: 1899, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80", description: "Modern straight-leg cargo pants with deep utility pockets and adjustable ankle toggles." },
  { id: 4, title: "MINIMAL LOGO TEE", color: "Bone White", price: 899, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80", description: "Classic fit t-shirt with subtle tonal embroidery on the chest. Perfect for layering." },
  { id: 5, title: "CORE HOODIE", color: "Ink Black", price: 1799, image: "https://images.unsplash.com/photo-1509942774463-acf339cf87d5?w=400&q=80", description: "Our signature heavyweight hoodie in deep black. Features a kangaroo pocket and ribbed cuffs." },
  { id: 6, title: "EVERYDAY JOGGERS", color: "Jet Black", price: 1499, image: "https://images.unsplash.com/photo-1517445980074-cefc062f646c?w=400&q=80", description: "Slim-tapered sweatpants built for movement and styled for the streets." },
  { id: 7, title: "HEAVYWEIGHT TEE", color: "Washed Grey", price: 1199, image: "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=400&q=80", description: "Vintage washed heavyweight tee with a raw hem and boxy silhouette." },
  { id: 8, title: "ESSENTIAL BEANIE", color: "Charcoal", price: 599, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&q=80", description: "Chunky knit beanie made from a soft wool blend to keep you warm." },
];

export const getProductById = (id: string | number) => {
  return products.find(p => p.id.toString() === id.toString());
};

export const newArrivals = products.slice(0, 5);

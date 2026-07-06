const CART_KEY = 'naturaglow_cart';

const PRODUCTS = {
  'hydration-cream': {
    id: 'hydration-cream',
    name: 'Hydration Boost Cream',
    price: 39,
    image: 'images/cream.jpg',
    category: 'Moisturizer',
  },
  'revitalizing-serum': {
    id: 'revitalizing-serum',
    name: 'Revitalizing Face Serum',
    price: 45,
    image: 'images/serum.jpg',
    category: 'Serum',
  },
  'cleansing-oil': {
    id: 'cleansing-oil',
    name: 'Gentle Cleansing Oil',
    price: 32,
    image: 'images/cleansing-oil.jpg',
    category: 'Cleanser',
  },
  'vitamin-c-drops': {
    id: 'vitamin-c-drops',
    name: 'Vitamin C Brightening Drops',
    price: 48,
    image: 'images/hero-serum.jpg',
    category: 'Treatment',
  },
  'repair-mask': {
    id: 'repair-mask',
    name: 'Overnight Repair Mask',
    price: 36,
    image: 'images/skincare-set.jpg',
    category: 'Mask',
  },
  'rosehip-lotion': {
    id: 'rosehip-lotion',
    name: 'Rosehip Body Lotion',
    price: 28,
    image: 'images/body-lotion.jpg',
    category: 'Body Care',
  },
  'daily-spf': {
    id: 'daily-spf',
    name: 'Daily SPF Moisturizer',
    price: 42,
    image: 'images/product-bottle.jpg',
    category: 'Sun Care',
  },
  'glow-routine-set': {
    id: 'glow-routine-set',
    name: 'Complete Glow Routine',
    price: 99,
    image: 'images/bundle.jpg',
    category: 'Bundle',
  },
};

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent('cart:updated', { detail: cart }));
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => {
    const product = PRODUCTS[item.id];
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);
}

function addToCart(productId, quantity = 1) {
  const product = PRODUCTS[productId];
  if (!product) return false;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ id: productId, quantity });
  }

  saveCart(cart);
  return true;
}

function updateCartQuantity(productId, quantity) {
  let cart = getCart();
  if (quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const item = cart.find((i) => i.id === productId);
    if (item) item.quantity = quantity;
  }
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter((item) => item.id !== productId));
}

function clearCart() {
  saveCart([]);
}

function formatPrice(amount) {
  return `$${amount.toFixed(2)}`;
}

function searchProducts(query) {
  const q = query.trim().toLowerCase();
  if (!q) return Object.values(PRODUCTS);
  return Object.values(PRODUCTS).filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );
}

window.NaturaGlowCart = {
  PRODUCTS,
  getCart,
  saveCart,
  getCartCount,
  getCartTotal,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
  formatPrice,
  searchProducts,
};

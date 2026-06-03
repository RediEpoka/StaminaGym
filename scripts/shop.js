// ─── SHOP.JS ───

window.addEventListener('DOMContentLoaded', () => {
  initNavAuth();
  loadUserShopData();
  renderProducts(products);
  renderCart();
  renderWishlist();
});

// ── Products data ──
const products = [
  {
    id: 1,
    name: "Whey Protein",
    category: "supplements",
    price: 45,
    rating: 5,
    image: "../images/shop1.jpg",
    description: "High-quality whey protein for muscle recovery and growth."
  },
  {
    id: 2,
    name: "Gym T-Shirt",
    category: "apparel",
    price: 20,
    rating: 4,
    image: "../images/shop2.jpg",
    description: "Comfortable gym t-shirt made for intense workouts."
  },
  {
    id: 3,
    name: "Shaker Bottle",
    category: "accessories",
    price: 12,
    rating: 4,
    image: "../images/shop3.jpg",
    description: "Durable shaker bottle for protein shakes and hydration."
  },
  {
    id: 4,
    name: "Dumbbell Set",
    category: "equipment",
    price: 90,
    rating: 5,
    image: "../images/shop4.jpg",
    description: "Strong and reliable dumbbell set for home or gym use."
  },
  {
    id: 5,
    name: "Creatine",
    category: "supplements",
    price: 30,
    rating: 5,
    image: "../images/shop5.jpg",
    description: "Pure creatine monohydrate for strength and performance."
  },
  {
    id: 6,
    name: "Training Shorts",
    category: "apparel",
    price: 25,
    rating: 4,
    image: "../images/shop6.jpg",
    description: "Lightweight shorts with breathable material."
  },
  {
    id: 7,
    name: "Lifting Gloves",
    category: "accessories",
    price: 18,
    rating: 4,
    image: "../images/shop7.jpg",
    description: "Comfortable gloves for better grip and protection."
  },
  {
    id: 8,
    name: "Yoga Mat",
    category: "equipment",
    price: 35,
    rating: 5,
    image: "../images/shop8.jpg",
    description: "Soft and supportive mat for yoga and stretching."
  }
];

// ── DOM references ──
const productsGrid    = document.getElementById("productsGrid");
const searchInput     = document.getElementById("searchInput");
const sortSelect      = document.getElementById("sortSelect");
const filterButtons   = document.querySelectorAll(".filters button");
const productModal    = document.getElementById("productModal");
const modalDetails    = document.getElementById("modalDetails");
const closeModalBtn   = document.getElementById("closeModalBtn");
const cartItemsEl     = document.getElementById("cartItems");
const cartTotalEl     = document.getElementById("cartTotal");
const wishlistItemsEl = document.getElementById("wishlistItems");
const discountCode    = document.getElementById("discountCode");
const applyDiscountBtn = document.getElementById("applyDiscountBtn");
const discountMessage = document.getElementById("discountMessage");
const checkoutBtn     = document.getElementById("checkoutBtn");
const checkoutMessage = document.getElementById("checkoutMessage");

let currentCategory = "all";
let cart     = [];
let wishlist = [];
let discount = 0;

// ── Load cart & wishlist from current user's profile ──
function loadUserShopData() {
  const user = getCurrentUser();
  if (!user) {
    // Guest — empty cart and wishlist, no persistence
    cart     = [];
    wishlist = [];
    return;
  }
  const data = getUserData(user.email);
  cart     = data.cart     || [];
  wishlist = data.wishlist || [];
}

// ── Save cart & wishlist back to current user's profile ──
function saveUserShopData() {
  const user = getCurrentUser();
  if (!user) return;
  const data    = getUserData(user.email);
  data.cart     = cart;
  data.wishlist = wishlist;
  saveUserData(user.email, data);
}

// ── Stars display ──
function showStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

// ── Render products ──
function renderProducts(list) {
  productsGrid.innerHTML = "";

  if (list.length === 0) {
    productsGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <h3>${product.name}</h3>
      <p>${product.category}</p>
      <p class="price">$${product.price}</p>
      <p class="rating">${showStars(product.rating)}</p>
      <div class="product-actions">
        <button onclick="openModal(${product.id})">View Details</button>
        <button onclick="addToCart(${product.id})">Add to Cart</button>
        <button onclick="addToWishlist(${product.id})">Wishlist</button>
      </div>
    `;
    productsGrid.appendChild(card);
  });
}

// ── Filter & sort ──
function filterProducts() {
  let result = products.filter(p => {
    const sameCategory = currentCategory === "all" || p.category === currentCategory;
    const sameSearch   = p.name.toLowerCase().includes(searchInput.value.toLowerCase());
    return sameCategory && sameSearch;
  });

  if (sortSelect.value === "price-low")   result.sort((a, b) => a.price - b.price);
  if (sortSelect.value === "price-high")  result.sort((a, b) => b.price - a.price);
  if (sortSelect.value === "rating-high") result.sort((a, b) => b.rating - a.rating);

  renderProducts(result);
}

// ── Open product modal ──
function openModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  modalDetails.innerHTML = `
    <img src="${product.image}" alt="${product.name}" loading="lazy">
    <h2>${product.name}</h2>
    <p><strong>Category:</strong> ${product.category}</p>
    <p><strong>Price:</strong> $${product.price}</p>
    <p><strong>Rating:</strong> ${showStars(product.rating)}</p>
    <p>${product.description}</p>
    <button class="btn btn-primary" onclick="addToCart(${product.id}); productModal.style.display='none'">
      Add to Cart
    </button>
  `;
  productModal.style.display = "block";
}

// ── Add to cart — LOGIN REQUIRED ──
function addToCart(id) {
  if (!requireLogin('⚠️ Please log in to add items to your cart.')) return;

  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
  }

  saveUserShopData();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveUserShopData();
  renderCart();
}

function increaseQuantity(id) {
  const item = cart.find(p => p.id === id);
  if (item) { item.quantity++; saveUserShopData(); renderCart(); }
}

function decreaseQuantity(id) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity--;
  if (item.quantity <= 0) removeFromCart(id);
  else { saveUserShopData(); renderCart(); }
}

// ── Render cart ──
function renderCart() {
  cartItemsEl.innerHTML = "";

  if (cart.length === 0) {
    cartItemsEl.innerHTML = "<p>Your cart is empty.</p>";
    cartTotalEl.textContent = "0";
    return;
  }

  let total = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    cartItemsEl.innerHTML += `
      <div class="cart-item">
        <p><strong>${item.name}</strong></p>
        <p>Price: $${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
        <button onclick="increaseQuantity(${item.id})">+</button>
        <button onclick="decreaseQuantity(${item.id})">-</button>
        <button onclick="removeFromCart(${item.id})">Remove</button>
      </div>
    `;
  });

  total = Math.max(0, total - discount);
  cartTotalEl.textContent = total.toFixed(2);
}

// ── Add to wishlist — LOGIN REQUIRED ──
function addToWishlist(id) {
  if (!requireLogin('⚠️ Please log in to save items to your wishlist.')) return;

  const product = products.find(p => p.id === id);
  if (!product) return;

  if (!wishlist.find(item => item.id === id)) {
    wishlist.push(product);
    saveUserShopData();
    renderWishlist();
  } else {
    alert("This item is already in your wishlist.");
  }
}

function removeFromWishlist(id) {
  wishlist = wishlist.filter(item => item.id !== id);
  saveUserShopData();
  renderWishlist();
}

// ── Render wishlist ──
function renderWishlist() {
  wishlistItemsEl.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistItemsEl.innerHTML = "<p>Your wishlist is empty.</p>";
    return;
  }

  wishlist.forEach(item => {
    wishlistItemsEl.innerHTML += `
      <div class="wishlist-item">
        <p><strong>${item.name}</strong></p>
        <p>Price: $${item.price}</p>
        <button onclick="addToCart(${item.id})">Add to Cart</button>
        <button onclick="removeFromWishlist(${item.id})">Remove</button>
      </div>
    `;
  });
}

// ── Discount code ──
applyDiscountBtn.addEventListener("click", () => {
  const code = discountCode.value.trim().toUpperCase();

  if (code === "FIT10") {
    discount = 10;
    discountMessage.textContent = "✅ Discount of $10 applied!";
    discountMessage.style.color = "lightgreen";
  } else if (code === "GYM20") {
    discount = 20;
    discountMessage.textContent = "✅ Discount of $20 applied!";
    discountMessage.style.color = "lightgreen";
  } else {
    discount = 0;
    discountMessage.textContent = "❌ Invalid discount code.";
    discountMessage.style.color = "red";
  }

  renderCart();
});

// ── Checkout — LOGIN REQUIRED ──
checkoutBtn.addEventListener("click", () => {
  if (!requireLogin('⚠️ Please log in to checkout.')) return;

  if (cart.length === 0) {
    checkoutMessage.textContent = "Your cart is empty.";
    checkoutMessage.style.color = "red";
    return;
  }

  // ── Save each cart item as a purchase in user's profile ──
  cart.forEach(item => {
    addPurchase({
      name:  item.name,
      price: (item.price * item.quantity).toFixed(2),
      qty:   item.quantity
    });
  });

  // ── Clear cart after checkout ──
  cart = [];
  discount = 0;
  saveUserShopData();
  renderCart();

  checkoutMessage.textContent = "✅ Order placed successfully! Check your dashboard for your purchases.";
  checkoutMessage.style.color = "lightgreen";
});

// ── Filter buttons ──
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.getAttribute("data-category");
    filterProducts();
  });
});

searchInput.addEventListener("input", filterProducts);
sortSelect.addEventListener("change", filterProducts);

// ── Modal close ──
closeModalBtn.addEventListener("click", () => productModal.style.display = "none");
window.addEventListener("click", e => {
  if (e.target === productModal) productModal.style.display = "none";
});
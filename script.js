const products = [
  {
    id: 1,
    name: 'Velvet Night Blazer',
    category: 'women',
    price: 129,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'Pink', 'White'],
    description: 'Sharp tailoring and luxe velvet texture for evening statements.',
    badge: 'Trending'
  },
  {
    id: 2,
    name: 'Drift Casual Tee',
    category: 'men',
    price: 49,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Blue', 'Black'],
    description: 'Soft everyday cotton with a relaxed silhouette for easy layering.',
    badge: 'New'
  },
  {
    id: 3,
    name: 'Sunny Party Dress',
    category: 'women',
    price: 89,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L'],
    colors: ['Pink', 'White', 'Blue'],
    description: 'An airy statement dress designed for brunches, dates, and weekends.',
    badge: 'Bestseller'
  },
  {
    id: 4,
    name: 'Urban Denim Jacket',
    category: 'men',
    price: 119,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Blue', 'Black'],
    description: 'Built for layering with a premium denim finish and relaxed fit.',
    badge: 'Premium'
  },
  {
    id: 5,
    name: 'Mini Adventure Set',
    category: 'kids',
    price: 64,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L'],
    colors: ['Pink', 'Blue', 'White'],
    description: 'Play-ready pieces with comfort-driven fabric and cheerful colors.',
    badge: 'Playful'
  },
  {
    id: 6,
    name: 'Rose Knit Sweater',
    category: 'women',
    price: 99,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Pink', 'White', 'Black'],
    description: 'Cozy layering for cool mornings and evening plans.',
    badge: 'Popular'
  },
  {
    id: 7,
    name: 'Classic Kids Hoodie',
    category: 'kids',
    price: 59,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'Blue', 'Pink'],
    description: 'A versatile hoodie that keeps little ones warm and stylish.',
    badge: 'Hot'
  },
  {
    id: 8,
    name: 'Monarch Smart Suit',
    category: 'men',
    price: 189,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Black', 'White'],
    description: 'Polished elegance with a tailored finish for elevated moments.',
    badge: 'Elite'
  }
];

const cart = [];
let wishlist = [];
let selectedCategory = 'all';
let selectedSize = '';
let selectedColor = '';
let selectedProductId = 1;
let couponDiscount = 0;
let priceCap = 220;

const productGrid = document.getElementById('productGrid');
const featuredProducts = document.getElementById('featuredProducts');
const cartItems = document.getElementById('cartItems');
const detailShell = document.getElementById('detailShell');
const resultCount = document.getElementById('resultCount');
const subtotalValue = document.getElementById('subtotalValue');
const shippingValue = document.getElementById('shippingValue');
const totalValue = document.getElementById('totalValue');
const checkoutTotal = document.getElementById('checkoutTotal');
const checkoutSummaryList = document.getElementById('checkoutSummaryList');
const discountValue = document.getElementById('discountValue');
const couponInput = document.getElementById('couponInput');
const cartCount = document.querySelector('.cart-count');
const priceValue = document.getElementById('priceValue');
const priceRange = document.getElementById('priceRange');
const searchInput = document.getElementById('searchInput');

function currency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(value);
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();

  return products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = !query || product.name.toLowerCase().includes(query);
    const matchesSize = !selectedSize || product.sizes.includes(selectedSize);
    const matchesColor = !selectedColor || product.colors.includes(selectedColor);
    const matchesPrice = product.price <= priceCap;

    return matchesCategory && matchesSearch && matchesSize && matchesColor && matchesPrice;
  });
}

function renderFeaturedProducts() {
  const items = products.slice(0, 3);
  featuredProducts.innerHTML = items
    .map(
      (product) => `
        <article class="product-card" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-body">
            <div class="product-meta">
              <span class="product-badge">${product.badge}</span>
              <button class="icon-inline wishlist-toggle" aria-label="Add to wishlist" data-id="${product.id}">
                <i class="${wishlist.includes(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
              </button>
            </div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <div class="product-footer">
              <span class="price">${currency(product.price)}</span>
              <button class="btn btn-primary view-product" data-id="${product.id}">View</button>
            </div>
          </div>
        </article>
      `
    )
    .join('');
}

function renderProducts() {
  const filtered = getFilteredProducts();
  resultCount.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

  productGrid.innerHTML = filtered
    .map(
      (product) => `
        <article class="product-card" data-id="${product.id}">
          <img src="${product.image}" alt="${product.name}" />
          <div class="product-body">
            <div class="product-meta">
              <span class="product-badge">${product.badge}</span>
              <button class="icon-inline wishlist-toggle" aria-label="Wishlist" data-id="${product.id}">
                <i class="${wishlist.includes(product.id) ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
              </button>
            </div>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-footer">
              <span class="price">${currency(product.price)}</span>
              <button class="btn btn-primary view-product" data-id="${product.id}">View</button>
            </div>
          </div>
        </article>
      `
    )
    .join('');

  if (!filtered.length) {
    productGrid.innerHTML = '<div class="empty-state">No products match your filters.</div>';
  }
}

function renderDetail(product) {
  const selectedSizeValue = product.sizes[0];
  const selectedColorValue = product.colors[0];

  detailShell.innerHTML = `
    <div class="detail-layout">
      <img src="${product.image}" alt="${product.name}" />
      <div class="detail-content">
        <span class="eyebrow">${product.badge}</span>
        <h3>${product.name}</h3>
        <span class="price">${currency(product.price)}</span>
        <p>${product.description}</p>
        <div class="option-row">
          <h4>Size</h4>
          <div class="option-list">
            ${product.sizes
              .map(
                (size) =>
                  `<button class="option-pill ${size === selectedSizeValue ? 'selected' : ''}" data-type="size" data-value="${size}">${size}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="option-row">
          <h4>Color</h4>
          <div class="option-list">
            ${product.colors
              .map(
                (color) =>
                  `<button class="option-pill ${color === selectedColorValue ? 'selected' : ''}" data-type="color" data-value="${color}">${color}</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="qty-row">
          <div class="qty-controls">
            <button type="button" class="decrease-qty">-</button>
            <span id="detailQty">1</span>
            <button type="button" class="increase-qty">+</button>
          </div>
          <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to cart</button>
        </div>
      </div>
    </div>
  `;

  selectedSize = selectedSizeValue;
  selectedColor = selectedColorValue;
}

function renderCart() {
  cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-state">Your cart is empty. Add a few favorites to continue.</div>';
    subtotalValue.textContent = currency(0);
    shippingValue.textContent = currency(0);
    totalValue.textContent = currency(0);
    checkoutTotal.textContent = currency(0);
    checkoutSummaryList.innerHTML = '';
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping - couponDiscount;

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <p>${item.category}</p>
            <div class="item-variants">
              <span class="variant-tag">${item.size}</span>
              <span class="variant-tag">${item.color}</span>
            </div>
            <div class="qty-controls" style="margin-top:0.7rem; display:inline-flex;">
              <button type="button" class="decrease-cart-item" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">-</button>
              <span>${item.quantity}</span>
              <button type="button" class="increase-cart-item" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}">+</button>
            </div>
          </div>
          <div>
            <strong>${currency(item.price * item.quantity)}</strong>
            <button class="icon-inline remove-cart-item" data-id="${item.id}" data-size="${item.size}" data-color="${item.color}" style="margin-top:0.8rem; width:2.5rem; height:2.5rem;">
              <i class="fa-solid fa-trash"></i>
            </button>
          </div>
        </div>
      `
    )
    .join('');

  subtotalValue.textContent = currency(subtotal);
  shippingValue.textContent = currency(shipping);
  discountValue.textContent = `-${currency(couponDiscount)}`;
  totalValue.textContent = currency(Math.max(total, 0));
  checkoutTotal.textContent = currency(Math.max(total, 0));

  checkoutSummaryList.innerHTML = cart
    .map(
      (item) => `
        <div class="checkout-list-item">
          <div>
            <strong>${item.name}</strong>
            <small>${item.size} / ${item.color}</small>
          </div>
          <strong>${currency(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join('');
}

function getProductById(productId) {
  return products.find((product) => product.id === Number(productId));
}

function addToCart(productId, quantity = 1, size = selectedSize, color = selectedColor) {
  const product = getProductById(productId);
  if (!product) return;

  const existingItem = cart.find(
    (item) => item.id === product.id && item.size === size && item.color === color
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      size,
      color,
      quantity,
      image: product.image
    });
  }

  renderCart();
}

function applyCoupon() {
  const code = couponInput.value.trim().toUpperCase();
  couponDiscount = code === 'STYLE10' ? 20 : 0;
  renderCart();
  couponInput.value = code === 'STYLE10' ? '' : couponInput.value;
  if (code === 'STYLE10') {
    alert('Coupon applied successfully!');
  } else {
    alert('Invalid coupon code. Try STYLE10');
  }
}

function setSelectedProduct(productId) {
  selectedProductId = productId;
  const product = getProductById(productId);
  if (!product) return;
  renderDetail(product);
}

function handleQuantityChange(increment) {
  const qtyLabel = document.getElementById('detailQty');
  if (!qtyLabel) return;

  let currentValue = Number(qtyLabel.textContent) || 1;
  currentValue = Math.max(1, currentValue + increment);
  qtyLabel.textContent = currentValue;
}

function updateWishlist(productId) {
  if (wishlist.includes(productId)) {
    wishlist = wishlist.filter((id) => id !== productId);
  } else {
    wishlist.push(productId);
  }
  renderFeaturedProducts();
  renderProducts();
}

function updateCartItem(productId, size, color, delta) {
  const item = cart.find(
    (entry) => entry.id === productId && entry.size === size && entry.color === color
  );

  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    const index = cart.findIndex(
      (entry) => entry.id === productId && entry.size === size && entry.color === color
    );
    if (index >= 0) cart.splice(index, 1);
  }

  renderCart();
}

function bindEvents() {
  document.querySelectorAll('.filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter-button').forEach((btn) => btn.classList.remove('active'));
      button.classList.add('active');
      selectedCategory = button.dataset.filter;
      renderProducts();
    });
  });

  document.querySelectorAll('.filter-chip').forEach((button) => {
    button.addEventListener('click', () => {
      const clickedSize = button.dataset.size;
      selectedSize = selectedSize === clickedSize ? '' : clickedSize;
      document.querySelectorAll('.filter-chip').forEach((chip) => chip.classList.toggle('active', chip.dataset.size === selectedSize));
      renderProducts();
    });
  });

  document.querySelectorAll('.color-swatch').forEach((button) => {
    button.addEventListener('click', () => {
      const clickedColor = button.dataset.color;
      selectedColor = selectedColor === clickedColor ? '' : clickedColor;
      document.querySelectorAll('.color-swatch').forEach((chip) => chip.classList.toggle('active', chip.dataset.color === selectedColor));
      renderProducts();
    });
  });

  if (priceRange) {
    priceRange.addEventListener('input', (event) => {
      priceCap = Number(event.target.value);
      priceValue.textContent = currency(priceCap);
      renderProducts();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderProducts);
  }

  document.addEventListener('click', (event) => {
    const target = event.target.closest('.view-product');
    if (target) {
      const productId = Number(target.dataset.id);
      setSelectedProduct(productId);
      const detailPosition = document.getElementById('product-detail').offsetTop;
      window.scrollTo({ top: detailPosition - 60, behavior: 'smooth' });
    }

    const wishlistButton = event.target.closest('.wishlist-toggle');
    if (wishlistButton) {
      const productId = Number(wishlistButton.dataset.id);
      updateWishlist(productId);
    }

    const addButton = event.target.closest('.add-to-cart');
    if (addButton) {
      const productId = Number(addButton.dataset.id);
      const qty = Number(document.getElementById('detailQty')?.textContent || 1);
      addToCart(productId, qty, selectedSize, selectedColor);
      alert('Item added to cart.');
    }

    const removeCartButton = event.target.closest('.remove-cart-item');
    if (removeCartButton) {
      const { id, size, color } = removeCartButton.dataset;
      updateCartItem(Number(id), size, color, -9999);
    }

    const decreaseButton = event.target.closest('.decrease-cart-item');
    if (decreaseButton) {
      const { id, size, color } = decreaseButton.dataset;
      updateCartItem(Number(id), size, color, -1);
    }

    const increaseButton = event.target.closest('.increase-cart-item');
    if (increaseButton) {
      const { id, size, color } = increaseButton.dataset;
      updateCartItem(Number(id), size, color, 1);
    }

    const decreaseQtyButton = event.target.closest('.decrease-qty');
    if (decreaseQtyButton) {
      handleQuantityChange(-1);
    }

    const increaseQtyButton = event.target.closest('.increase-qty');
    if (increaseQtyButton) {
      handleQuantityChange(1);
    }

    const option = event.target.closest('[data-type]');
    if (option) {
      const type = option.dataset.type;
      const value = option.dataset.value;
      const associatedButtons = document.querySelectorAll(`.option-pill[data-type="${type}"]`);
      associatedButtons.forEach((btn) => btn.classList.toggle('selected', btn.dataset.value === value));
      if (type === 'size') selectedSize = value;
      if (type === 'color') selectedColor = value;
    }

    const categoryCard = event.target.closest('.category-card');
    if (categoryCard) {
      const category = categoryCard.dataset.category;
      selectedCategory = category;
      document.querySelectorAll('.filter-button').forEach((button) => {
        button.classList.toggle('active', button.dataset.filter === category);
      });
      renderProducts();
      const shopPosition = document.getElementById('shop').offsetTop;
      window.scrollTo({ top: shopPosition - 60, behavior: 'smooth' });
    }
  });

  document.getElementById('applyCoupon').addEventListener('click', applyCoupon);

  document.getElementById('checkoutForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('fullName').value.trim();
    if (!cart.length) {
      alert('Your cart is empty before checkout.');
      return;
    }

    alert(`Thank you, ${name}! Your order has been placed successfully.`);
    cart.length = 0;
    couponDiscount = 0;
    couponInput.value = '';
    renderCart();
    event.target.reset();
  });

  document.getElementById('loginForm').addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Login successful! Welcome back to StyleHub.');
    event.target.reset();
  });

  document.getElementById('registerForm').addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Your account has been created successfully.');
    event.target.reset();
  });

  document.querySelector('.nav-toggle').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('open');
  });

  document.querySelector('.account-button').addEventListener('click', () => {
    document.getElementById('account').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelector('.cart-button').addEventListener('click', () => {
    document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
  });
}

function init() {
  renderFeaturedProducts();
  renderProducts();
  setSelectedProduct(selectedProductId);
  renderCart();
  bindEvents();
}

init();

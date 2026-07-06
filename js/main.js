document.addEventListener('DOMContentLoaded', () => {
  const Cart = window.NaturaGlowCart;
  if (!Cart) return;

  // --- Toast ---
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('toast-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('toast-visible'), 2800);
  }

  // --- Cart badge ---
  function updateBadge() {
    const count = Cart.getCartCount();
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = count;
      el.classList.toggle('hidden', count === 0);
    });
  }

  // --- Cart drawer ---
  function injectCartDrawer() {
    if (document.getElementById('cart-drawer')) return;

    const drawer = document.createElement('div');
    drawer.id = 'cart-drawer';
    drawer.className = 'cart-drawer';
    drawer.innerHTML = `
      <div class="cart-overlay" data-cart-close></div>
      <aside class="cart-panel" role="dialog" aria-label="Shopping cart">
        <div class="flex items-center justify-between p-6 border-b border-border">
          <h2 class="font-display text-xl font-bold">Your Cart</h2>
          <button type="button" data-cart-close class="p-2 text-muted hover:text-neutral-900" aria-label="Close cart">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        <div id="cart-drawer-items" class="flex-1 overflow-y-auto p-6 space-y-4"></div>
        <div class="border-t border-border p-6 space-y-4 bg-surface">
          <div class="flex justify-between text-sm">
            <span class="text-muted">Subtotal</span>
            <span id="cart-drawer-subtotal" class="font-semibold">$0.00</span>
          </div>
          <p class="text-xs text-muted">Free shipping on orders over $50</p>
          <a href="cart.html" class="btn-ghost block text-center text-sm font-medium py-3 rounded-full">View full cart</a>
          <a href="checkout.html" id="cart-drawer-checkout" class="btn-primary block text-center text-sm font-semibold py-3 rounded-full">Checkout</a>
        </div>
      </aside>
    `;
    document.body.appendChild(drawer);
  }

  function renderCartDrawer() {
    const container = document.getElementById('cart-drawer-items');
    const subtotalEl = document.getElementById('cart-drawer-subtotal');
    if (!container) return;

    const cart = Cart.getCart();

    if (cart.length === 0) {
      container.innerHTML = `
        <div class="text-center py-12">
          <i data-lucide="shopping-bag" class="w-10 h-10 text-muted mx-auto mb-4"></i>
          <p class="text-muted text-sm">Your cart is empty</p>
          <a href="shop.html" class="inline-block mt-4 text-sm font-medium text-brand-dark hover:underline">Browse products</a>
        </div>
      `;
    } else {
      container.innerHTML = cart
        .map((item) => {
          const p = Cart.PRODUCTS[item.id];
          if (!p) return '';
          return `
            <div class="flex gap-4" data-cart-line="${p.id}">
              <img src="${p.image}" alt="${p.name}" class="w-16 h-16 rounded-md object-cover border border-border flex-shrink-0">
              <div class="flex-1 min-w-0">
                <p class="font-medium text-sm truncate">${p.name}</p>
                <p class="text-muted text-xs mt-0.5">${Cart.formatPrice(p.price)}</p>
                <div class="flex items-center gap-2 mt-2">
                  <button type="button" data-qty-minus="${p.id}" class="qty-btn" aria-label="Decrease">−</button>
                  <span data-qty-display="${p.id}" class="text-sm w-6 text-center">${item.quantity}</span>
                  <button type="button" data-qty-plus="${p.id}" class="qty-btn" aria-label="Increase">+</button>
                  <button type="button" data-remove-item="${p.id}" class="ml-auto text-xs text-muted hover:text-red-600">Remove</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    if (subtotalEl) subtotalEl.textContent = Cart.formatPrice(Cart.getCartTotal());
    refreshIcons();
  }

  function openCartDrawer() {
    injectCartDrawer();
    renderCartDrawer();
    document.getElementById('cart-drawer')?.classList.add('cart-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    document.getElementById('cart-drawer')?.classList.remove('cart-open');
    document.body.style.overflow = '';
  }

  // --- Search modal ---
  function injectSearchModal() {
    if (document.getElementById('search-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'search-modal';
    modal.className = 'search-modal';
    modal.innerHTML = `
      <div class="search-overlay" data-search-close></div>
      <div class="search-panel" role="dialog" aria-label="Search products">
        <div class="flex items-center gap-3 p-4 border-b border-border">
          <i data-lucide="search" class="w-5 h-5 text-muted flex-shrink-0"></i>
          <input id="search-input" type="search" placeholder="Search products..." class="flex-1 bg-transparent text-sm focus:outline-none" autocomplete="off">
          <button type="button" data-search-close class="p-2 text-muted hover:text-neutral-900" aria-label="Close search">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
        <div id="search-results" class="max-h-80 overflow-y-auto p-2"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  function renderSearchResults(query) {
    const results = document.getElementById('search-results');
    if (!results) return;

    const products = Cart.searchProducts(query);

    if (products.length === 0) {
      results.innerHTML = '<p class="text-muted text-sm text-center py-8">No products found</p>';
      return;
    }

    results.innerHTML = products
      .map(
        (p) => `
        <div class="flex items-center gap-3 p-3 rounded-lg hover:bg-surface transition-colors">
          <img src="${p.image}" alt="" class="w-12 h-12 rounded-md object-cover border border-border">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium truncate">${p.name}</p>
            <p class="text-xs text-muted">${p.category} · ${Cart.formatPrice(p.price)}</p>
          </div>
          <button type="button" data-add-to-cart="${p.id}" class="btn-primary text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0">Add</button>
        </div>
      `
      )
      .join('');
    refreshIcons();
  }

  function openSearch() {
    injectSearchModal();
    document.getElementById('search-modal')?.classList.add('search-open');
    const input = document.getElementById('search-input');
    renderSearchResults('');
    setTimeout(() => input?.focus(), 100);
  }

  function closeSearch() {
    document.getElementById('search-modal')?.classList.remove('search-open');
  }

  function refreshIcons() {
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  // --- Event delegation ---
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-to-cart]');
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = addBtn.dataset.addToCart;
      if (Cart.addToCart(id)) {
        showToast('Added to cart');
        updateBadge();
        renderCartDrawer();
        addBtn.textContent = 'Added';
        setTimeout(() => { addBtn.textContent = 'Add'; }, 1200);
      }
      return;
    }

    if (e.target.closest('[data-cart-open]')) {
      e.preventDefault();
      openCartDrawer();
      return;
    }

    if (e.target.closest('[data-cart-close]')) {
      closeCartDrawer();
      return;
    }

    if (e.target.closest('[data-search-open]')) {
      e.preventDefault();
      openSearch();
      return;
    }

    if (e.target.closest('[data-search-close]')) {
      closeSearch();
      return;
    }

    const minus = e.target.closest('[data-qty-minus]');
    if (minus) {
      const id = minus.dataset.qtyMinus;
      const item = Cart.getCart().find((i) => i.id === id);
      if (item) Cart.updateCartQuantity(id, item.quantity - 1);
      return;
    }

    const plus = e.target.closest('[data-qty-plus]');
    if (plus) {
      const id = plus.dataset.qtyPlus;
      const item = Cart.getCart().find((i) => i.id === id);
      if (item) Cart.updateCartQuantity(id, item.quantity + 1);
      return;
    }

    const remove = e.target.closest('[data-remove-item]');
    if (remove) {
      Cart.removeFromCart(remove.dataset.removeItem);
      showToast('Item removed');
      return;
    }
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'search-input') {
      renderSearchResults(e.target.value);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      closeSearch();
    }
  });

  window.addEventListener('cart:updated', () => {
    updateBadge();
    renderCartDrawer();
    if (typeof window.renderCartPage === 'function') window.renderCartPage();
  });

  // --- Mobile menu ---
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  }

  // --- Header scroll ---
  const header = document.querySelector('.site-header');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Scroll reveal ---
  document.querySelectorAll('.reveal').forEach((el) => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
  });

  // --- FAQ accordion ---
  document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('[data-faq-item]');
      const content = item.querySelector('[data-faq-content]');
      const icon = btn.querySelector('[data-faq-icon]');
      const isOpen = !content.classList.contains('hidden');

      document.querySelectorAll('[data-faq-content]').forEach((el) => el.classList.add('hidden'));
      document.querySelectorAll('[data-faq-icon]').forEach((el) => el.classList.remove('rotate-45'));

      if (!isOpen) {
        content.classList.remove('hidden');
        icon?.classList.add('rotate-45');
      }
    });
  });

  // --- Testimonial carousel ---
  const track = document.getElementById('testimonial-track');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const dots = document.querySelectorAll('[data-testimonial-dot]');

  if (track && prevBtn && nextBtn) {
    let current = 0;
    const cards = track.querySelectorAll('[data-testimonial-card]');
    const total = cards.length;

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('bg-neutral-900', i === current);
        dot.classList.toggle('bg-neutral-300', i !== current);
      });
    }

    prevBtn.addEventListener('click', () => goTo(current - 1));
    nextBtn.addEventListener('click', () => goTo(current + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => goTo(i)));
    goTo(0);
  }

  // --- Forms ---
  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      if (form.dataset.checkoutForm) return;
      e.preventDefault();
      showToast('Thank you! We\'ll be in touch soon.');
      form.reset();
    });
  });

  // --- Shop sort ---
  const sortSelect = document.getElementById('shop-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      const grid = document.getElementById('shop-grid');
      if (!grid) return;
      const cards = [...grid.children];
      const val = sortSelect.value;

      cards.sort((a, b) => {
        const priceA = parseFloat(a.dataset.price);
        const priceB = parseFloat(b.dataset.price);
        const nameA = a.dataset.name;
        const nameB = b.dataset.name;
        if (val === 'price-asc') return priceA - priceB;
        if (val === 'price-desc') return priceB - priceA;
        if (val === 'name') return nameA.localeCompare(nameB);
        return 0;
      });

      cards.forEach((card) => grid.appendChild(card));
    });
  }

  injectCartDrawer();
  updateBadge();
  refreshIcons();
});

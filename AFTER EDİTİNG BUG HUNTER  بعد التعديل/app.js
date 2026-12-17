const products = [
  {
    id: 1,
    name: "لابتوب للمطورين",
    category: "laptops",
    price: 890,
    stock: 4,
    icon: "💻",
  },
  {
    id: 2,
    name: "سماعات لاسلكية",
    category: "audio",
    price: 75,
    stock: 9,
    icon: "🎧",
  },
  {
    id: 3,
    name: "لوحة مفاتيح",
    category: "accessories",
    price: 55,
    stock: 6,
    icon: "⌨️",
  },
  {
    id: 4,
    name: "لابتوب خفيف",
    category: "laptops",
    price: 640,
    stock: 3,
    icon: "🖥️",
  },
  {
    id: 5,
    name: "مكبر صوت",
    category: "audio",
    price: 125,
    stock: 5,
    icon: "🔊",
  },
  {
    id: 6,
    name: "فأرة ألعاب",
    category: "accessories",
    price: 38,
    stock: 10,
    icon: "🖱️",
  },
];
const $ = (id) => document.getElementById(id);
let cart = JSON.parse(localStorage.getItem("techmart_cart") || "[]");
let discount = Number(localStorage.getItem("techmart_discount") || "0");
function money(value) {
  return Number(value).toFixed(2) + "$";
}
function saveCart() {
  localStorage.setItem("techmart_cart", JSON.stringify(cart));
  localStorage.setItem("techmart_discount", String(discount));
}
function renderProducts() {
  const query = $("search").value.toLowerCase().trim();
  const category = $("category").value;
  const sort = $("sort").value;
  let list = products.filter(
    (p) =>
      p.name.includes(query) && (category === "all" || p.category === category),
  );
  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  $("products").innerHTML = list
    .map((p) => {
      const inCart = cart.find((item) => item.id === p.id)?.qty || 0;
      const available = p.stock - inCart;
      return `<div class="col-md-6 col-lg-4"><article class="card product-card"><div class="product-visual" aria-hidden="true">${p.icon}</div><div class="card-body"><h2 class="h5">${p.name}</h2><p class="text-secondary">متوفر: ${available}</p><div class="d-flex justify-content-between align-items-center mb-3"><span class="price">${money(p.price)}</span><small>${p.category}</small></div><button class="btn btn-primary" data-add="${p.id}">أضف إلى السلة</button></div></article></div>`;
    })
    .join("");
  $("emptyState").classList.toggle("d-none", list.length > 0);
}
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  if (!product) return;
  const line = cart.find((item) => item.id === id);
  if (line) {
    if (line.qty >= product.stock) return;
    line.qty += 1;
  } else cart.push({ id, qty: 1 });
  saveCart();
  renderProducts();
  renderCart();
}
function changeQty(id, delta) {
  const line = cart.find((p) => p.id === id);
  const product = products.find((p) => p.id === id);
  if (!line || !product) return;
  line.qty += delta;
  if (line.qty > product.stock) line.qty = product.stock;
  if (line.qty <= 0) cart = cart.filter((p) => p.id !== id);
  saveCart();
  renderProducts();
  renderCart();
}
function renderCart() {
  $("cartCount").textContent = cart.reduce((n, l) => n + l.qty, 0);
  $("cartItems").innerHTML =
    cart
      .map((line) => {
        const product = products.find((p) => p.id === line.id);
        if (!product) return "";
        return `<div class="cart-line"><div><strong>${product.name}</strong><br><small>${money(product.price)} × ${line.qty}</small></div><div><button class="btn btn-sm btn-outline-secondary" data-qty="${line.id}" data-delta="-1">−</button><span class="mx-2">${line.qty}</span><button class="btn btn-sm btn-outline-secondary" data-qty="${line.id}" data-delta="1">+</button></div></div>`;
      })
      .join("") || '<p class="text-muted">السلة فارغة</p>';
  const subtotal = cart.reduce((sum, line) => {
    const p = products.find((p) => p.id === line.id);
    return sum + (p ? p.price * line.qty : 0);
  }, 0);
  $("cartTotal").textContent = money(subtotal * (1 - discount));
}
$("products").addEventListener("click", (e) => {
  const button = e.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});
$("cartItems").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qty]");
  if (btn) changeQty(Number(btn.dataset.qty), Number(btn.dataset.delta));
});
$("search").addEventListener("input", renderProducts);
$("category").addEventListener("change", renderProducts);
$("sort").addEventListener("change", renderProducts);
$("cartToggle").addEventListener("click", () => {
  if ($("cartPanel").classList.contains("open")) {
    $("cartPanel").classList.remove("open");
  } else {
    $("cartPanel").classList.add("open");
  }
});
$("closeCart").addEventListener("click", () =>
  $("cartPanel").classList.remove("open"),
);
$("applyCoupon").addEventListener("click", () => {
  const code = $("coupon").value.trim().toUpperCase();
  if (code === "SAVE10") {
    discount = 0.1;
    $("couponMessage").textContent = "تم تطبيق خصم 10%";
  } else {
    discount = 0;
    $("couponMessage").textContent = "الرمز غير صحيح";
  }
  saveCart();
  renderCart();
});
$("checkout").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("customerName").value.trim();
  if (!name) {
    $("checkoutMessage").textContent = "أدخل اسم العميل";
    return;
  }
  if (cart.length === 0) {
    $("checkoutMessage").textContent = "السلة فارغة، أضف منتجًا أولًا";
    return;
  }
  $("checkoutMessage").textContent = `شكرًا ${name}، تم استلام طلبك!`;
  cart = [];
  discount = 0;
  saveCart();
  $("coupon").value = "";
  $("couponMessage").textContent = "";
  e.target.reset();
  renderProducts();
  renderCart();
});
renderProducts();
renderCart();

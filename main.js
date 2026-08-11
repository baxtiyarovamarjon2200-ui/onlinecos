// ==========================================
// 1. MAHSULOTLAR BAZASI
// ==========================================
const uxodProducts = [
  { id: 1, name: "CeraVe Namlantiruvchi Krem", price: 180000, img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400" },
  { id: 2, name: "Garnier Yuz Yuvish Penkasi", price: 65000, img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400" },
  { id: 3, name: "Beauty of Joseon Sunscreen", price: 195000, img: "https://images.unsplash.com/photo-1608248597260-50d4f3ddb1fb?w=400" },
  { id: 4, name: "The Ordinary Niacinamide Serum", price: 120000, img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400" },
  { id: 5, name: "COSRX Snail Mucin Esensiyasi", price: 210000, img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400" }
];

const beautyProducts = [
  { id: 51, name: "Maybelline SuperStay Lab Boyog'i", price: 95000, img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=400" },
  { id: 52, name: "L'Oreal Lash Paradise Tush", price: 115000, img: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?w=400" },
  { id: 53, name: "Rare Beauty Suyuq Rumyano", price: 280000, img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400" },
  { id: 54, name: "Fenty Beauty Tonal Krem", price: 420000, img: "https://images.unsplash.com/photo-1599733589046-10c005739ef9?w=400" }
];

const fullUxod = Array.from({ length: 50 }, (_, i) => {
  const base = uxodProducts[i % uxodProducts.length];
  return {
    id: i + 1,
    name: i < 5 ? base.name : `${base.name} #${i + 1}`,
    category: 'uxod',
    price: base.price + (i * 1000),
    rating: `⭐ ${(4.5 + (i % 5) * 0.1).toFixed(1)}`,
    img: `${base.img}&unique=${i + 1}`
  };
});

const fullBeauty = Array.from({ length: 50 }, (_, i) => {
  const base = beautyProducts[i % beautyProducts.length];
  return {
    id: 51 + i,
    name: i < 4 ? base.name : `${base.name} #${i + 1}`,
    category: 'beauty',
    price: base.price + (i * 1000),
    rating: `⭐ ${(4.5 + (i % 5) * 0.1).toFixed(1)}`,
    img: `${base.img}&unique=${51 + i}`
  };
});

const products = [...fullUxod, ...fullBeauty];

// SAVAT VA DANIYLAR
let cart = [];
let currentCategory = 'all';
let selectedLocation = 'Toshkent sh., Chilonzor 9-kvartal';

// ==========================================
// 2. DISPLAY VA FILTRLASH
// ==========================================
function displayProducts(items) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: #888; padding: 40px;'>Tovar topilmadi 🙁</p>";
    return;
  }

  items.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <span class="tag">${p.category}</span>
        <div class="card-click-area" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}">
          <div class="rating">${p.rating}</div>
          <h3>${p.name}</h3>
        </div>
        <div class="price-row">
          <span class="price">${p.price.toLocaleString()} so'm</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+</button>
        </div>
      </div>
    `;
  });
}

function filterProducts() {
  const searchText = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => {
    const matchesCategory = (currentCategory === 'all') || (p.category === currentCategory);
    const matchesSearch = p.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });
  displayProducts(filtered);
}

const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", filterProducts);
}

function filterCategory(cat, btnElement) {
  currentCategory = cat;
  document.querySelectorAll('.btn').forEach(btn => btn.classList.remove('active'));
  btnElement.classList.add('active');
  filterProducts();
}

// ==========================================
// 3. SAVAT MANTIQI (+ / - TUGMALARI)
// ==========================================
function addToCart(id) {
  const existingItem = cart.find(item => item.product.id === id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    const product = products.find(p => p.id === id);
    cart.push({ product, quantity: 1 });
  }
  updateCart();
}

function changeQuantity(id, delta) {
  const itemIndex = cart.findIndex(item => item.product.id === id);
  if (itemIndex > -1) {
    cart[itemIndex].quantity += delta;
    if (cart[itemIndex].quantity <= 0) {
      cart.splice(itemIndex, 1);
    }
  }
  updateCart();
}

function updateCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").innerText = totalCount;
  
  const cartItemsDiv = document.getElementById("cartItems");
  cartItemsDiv.innerHTML = "";
  
  let grandTotal = 0;

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = "<p style='text-align: center; color: #999; margin-top: 50px;'>Savatingiz hozircha bo'sh 🛒</p>";
  } else {
    cart.forEach(item => {
      const itemTotal = item.product.price * item.quantity;
      grandTotal += itemTotal;

      cartItemsDiv.innerHTML += `
        <div class="cart-item">
          <img src="${item.product.img}" alt="${item.product.name}" onclick="openProductDetail(${item.product.id})" style="cursor:pointer">
          <div class="item-details" onclick="openProductDetail(${item.product.id})" style="cursor:pointer">
            <h4>${item.product.name}</h4>
            <span class="item-price">${itemTotal.toLocaleString()} so'm</span>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQuantity(${item.product.id}, -1)">-</button>
            <span class="qty-count">${item.quantity}</span>
            <button class="qty-btn" onclick="changeQuantity(${item.product.id}, 1)">+</button>
          </div>
        </div>
      `;
    });
  }
  
  document.getElementById("cartTotal").innerText = `${grandTotal.toLocaleString()} so'm`;
}

function toggleCart() {
  const modal = document.getElementById("cartModal");
  modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

// ==========================================
// 4. SAHIFALANI ALAMASHTIRISH (ROUTING)
// ==========================================
function showPage(pageId, navElement) {
  document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active-page'));
  
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.classList.add('active-page');
  }

  if (navElement) {
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    navElement.classList.add('active');
  }

  if (pageId === 'discountPage') {
    renderDiscounts();
  } else if (pageId === 'originalPage') {
    renderOriginals();
  }
}

function renderDiscounts() {
  const discountItems = products.filter((_, idx) => idx % 3 === 0);
  const container = document.getElementById("discountGrid");
  container.innerHTML = "";
  
  discountItems.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <span class="tag" style="background:#ffebee; color:#d32f2f;">-20% CHEGIRMA</span>
        <div class="card-click-area" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}">
          <div class="rating">${p.rating}</div>
          <h3>${p.name}</h3>
        </div>
        <div class="price-row">
          <span class="price">${(p.price * 0.8).toLocaleString()} so'm</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+</button>
        </div>
      </div>
    `;
  });
}

function renderOriginals() {
  const originalItems = products.filter(p => p.category === 'uxod').slice(0, 8);
  const container = document.getElementById("originalGrid");
  container.innerHTML = "";
  
  originalItems.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <span class="tag" style="background:#e8f5e9; color:#2e7d32;">✅ 100% Original</span>
        <div class="card-click-area" onclick="openProductDetail(${p.id})">
          <img src="${p.img}" alt="${p.name}">
          <div class="rating">${p.rating}</div>
          <h3>${p.name}</h3>
        </div>
        <div class="price-row">
          <span class="price">${p.price.toLocaleString()} so'm</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+</button>
        </div>
      </div>
    `;
  });
}

// ==========================================
// 5. MAHSULOT DETAILS MODALI
// ==========================================
function openProductDetail(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  document.getElementById("detailImg").src = product.img;
  document.getElementById("detailTitle").innerText = product.name;
  document.getElementById("detailCategory").innerText = product.category;
  document.getElementById("detailRating").innerText = product.rating;
  document.getElementById("detailPrice").innerText = `${product.price.toLocaleString()} so'm`;
  
  const addBtn = document.getElementById("detailAddBtn");
  addBtn.onclick = function() {
    addToCart(product.id);
    closeProductDetail();
  };

  document.getElementById("cartModal").style.display = "none";
  document.getElementById("productDetailModal").style.display = "flex";
}

function closeProductDetail() {
  document.getElementById("productDetailModal").style.display = "none";
}

// ==========================================
// 6. MAP LOCATION & REGISTRATSIYA
// ==========================================
function selectMapLocation(locName, mapUrl, element) {
  selectedLocation = locName;
  document.getElementById("currentLocation").innerText = locName;
  document.getElementById("yandexMap").src = mapUrl;

  if (element) {
    document.querySelectorAll('.location-item').forEach(el => el.classList.remove('active-loc'));
    element.classList.add('active-loc');
  }
}

function toggleAuthModal() {
  const modal = document.getElementById("authModal");
  modal.style.display = modal.style.display === "flex" ? "none" : "flex";
}

function handleAuth(event) {
  event.preventDefault();
  const name = document.getElementById("userName").value;
  document.querySelector(".account-btn").innerText = `👤 ${name}`;
  toggleAuthModal();
  alert(`Xush kelibsiz, ${name}! Registratsiya muvaffaqiyatli o'tdi. ✨`);
}

function processCheckout() {
  if (cart.length === 0) {
    alert("Savatingiz bo'sh! Avval mahsulot qo'shing. 🛒");
    return;
  }

  document.getElementById("successMessage").innerText = `Buyurtmangiz quyidagi topshirish punktiga yetkaziladi:\n📍 ${selectedLocation}`;
  
  toggleCart();
  cart = [];
  updateCart();

  document.getElementById("successModal").style.display = "flex";
}

function closeSuccessModal() {
  document.getElementById("successModal").style.display = "none";
}

// DASTURNI BOSHLASH
displayProducts(products);
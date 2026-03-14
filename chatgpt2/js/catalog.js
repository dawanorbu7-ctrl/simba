// --- CENTRAL DATABASE ---
    const products = [
    { id: 0, name: "Bajaj Avenger (Cruiser)", price: 2100, img: "../images/bike/bajaj-avenger-street-180-spicy-red-1519371312403.avif", soldOut: false, description: "Embrace the classic cruiser lifestyle..." },
    { id: 1, name: "Bajaj Pulsar (125-250cc)", price: 1500, img: "../images/bike/bajaj-pulsar-150695d06c4908e9.avif", soldOut: false, description: "The ultimate sporty commuter..." },
    { id: 2, name: "Ducati 916", price: 3500, img: "../images/bike/Ducati_916_SPS.jpg", soldOut: false, description: "A masterpiece of Italian engineering..." },
    { id: 3, name: "Hero Splendor Plus", price: 1500, img: "../images/bike/splender.png", soldOut: false, description: "Reliability meets efficiency..." },
    { id: 4, name: "Leather Gloves", price: 1000, img: "../images/gloves (2).jpg", soldOut: true, description: "Premium leather construction..." },
    { id: 5, name: "Royal Enfield Classic 350", price: 2800, img: "../images/bike/royalenfield-classic-350-2024-left-front-three-quarter2.avif", soldOut: false, description: "The quintessential retro machine." },
    { id: 6, name: "Yamaha R15 V4", price: 2200, img: "../images/bike/r15.webp", soldOut: false, description: "Track-ready performance for the road." },
    { id: 7, name: "KTM RC 390", price: 3100, img: "../images/bike/ktm-rc-390.jpg", soldOut: false, description: "Pure racing DNA in every curve." },
    { id: 8, name: "Honda CB350 H'ness", price: 2500, img: "../images/honda cb350.jpg", soldOut: false, description: "Modern classic with a smooth thump." },
    { id: 9, name: "Suzuki Hayabusa", price: 14500, img: "../images/bike/hayabusa.jpg", soldOut: false, description: "The legendary ultimate sportbike." },
    { id: 10, name: "Kawasaki Ninja 400", price: 4200, img: "../images/bike/ninja-400.jpg", soldOut: false, description: "Agile, powerful, and impeccably built." },
    { id: 11, name: "Harley-Davidson Fat Boy", price: 18500, img: "../images/bike/hd-fatboy.jpg", soldOut: false, description: "Iconic muscle cruiser with massive presence." },
    { id: 12, name: "Triumph Bonneville T120", price: 11200, img: "../images/bike/triumph-t120.jpg", soldOut: false, description: "The gold standard of British motorcycling." },
    { id: 13, name: "BMW G 310 RR", price: 3300, img: "../images/bike/bmw-g310rr.jpg", soldOut: false, description: "The spirit of racing in a compact form." },
    { id: 14, name: "TVS Apache RR 310", price: 2900, img: "../images/bike/apache-rr310.jpg", soldOut: false, description: "Aerodynamic perfection for speed enthusiasts." },
    { id: 15, name: "Hero Xpulse 200 4V", price: 1800, img: "../images/bike/hero-xpulse.jpg", soldOut: false, description: "Make your own path with this dual-sport." },
    { id: 16, name: "Jawa Perak", price: 2700, img: "../images/bike/jawa-perak.jpg", soldOut: false, description: "Stealthy, dark, and factory-custom bobber." },
    { id: 17, name: "RE Interceptor 650", price: 3600, img: "../images/bike/re-interceptor.jpg", soldOut: false, description: "Simple, honest, parallel-twin fun." },
    { id: 18, name: "Kawasaki Z900", price: 9200, img: "../images/bike/z900.jpg", soldOut: false, description: "A raw, powerful street fighter experience." },
    { id: 19, name: "Aprilia RS 457", price: 4500, img: "../images/bike/rs457.jpg", soldOut: false, description: "Italian style meets lightweight racing tech." },
    { id: 20, name: "Honda Goldwing", price: 32000, img: "../images/bike/goldwing.jpg", soldOut: false, description: "The ultimate luxury touring motorcycle." },
    { id: 21, name: "Ducati Panigale V4", price: 26000, img: "../images/bike/panigale-v4.jpg", soldOut: false, description: "The absolute pinnacle of track performance." },
    { id: 22, name: "Husqvarna Svartpilen 250", price: 2400, img: "../images/bike/svartpilen.jpg", soldOut: false, description: "Unique Swedish neo-retro design." },
    { id: 23, name: "Benelli Imperiale 400", price: 2200, img: "../images/bike/imperiale.jpg", soldOut: false, description: "Authentic retro feel from a historic brand." },
    { id: 24, name: "KTM Adventure 390", price: 3500, img: "../images/bike/ktm-390-adv.jpg", soldOut: false, description: "Unlock your spirit of adventure." }
];

// --- INITIALIZATION ---
window.onload = () => {
    updateCartCount();
    
    if (document.getElementById('productGrid')) {
        initCatalog();
    }
    
    if (document.querySelector('.product-title')) {
        initDetails();
    }
};

// --- CATALOG LOGIC ---
function initCatalog() {
    loadProducts();
    
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        loadProducts(e.target.value);
    });
}

function loadProducts(filterText = "") {
    const productGrid = document.getElementById('productGrid');
    const filtered = products.filter(p => p.name.toLowerCase().includes(filterText.toLowerCase()));
    
    productGrid.innerHTML = filtered.map(product => `
        <div class="bike-card" onclick="goToProduct(${product.id})">
            <div class="image-container">
                ${product.soldOut ? '<span class="sold-out-badge">Sold out</span>' : ''}
                <img src="${product.img}" alt="${product.name}">
            </div>
            <div class="bike-info">
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
            </div>
        </div>
    `).join('');
}

function goToProduct(id) {
    window.location.href = `product-details.html?id=${id}`;
}

// --- PRODUCT DETAILS LOGIC ---
function initDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = products.find(p => p.id == productId);

    if (product) {
        document.querySelector('.product-title').innerText = product.name;
        document.querySelector('.product-price').innerText = product.price;
        document.querySelector('.product-image-large img').src = product.img;

        // FIXED: Added this line to inject the description text
        const descElement = document.querySelector('.product-description p');
        if (descElement) {
            descElement.innerText = product.description;
        }
        
        const btn = document.querySelector('.action-btn');
        if (product.soldOut) {
            btn.innerText = "Sold out";
            btn.classList.add('sold-out');
            btn.disabled = true;
        } else {
            btn.innerText = "Add to cart";
            btn.classList.remove('sold-out');
            btn.disabled = false;
            btn.onclick = () => addToCart(product);
        }
    }
}

// --- SHARED CART LOGIC ---

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("myCart")) || [];

  const qtyInput = document.getElementById("quantity");
  const qty = qtyInput ? parseInt(qtyInput.value) : 1;

  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity += qty;
  } else {
    cart.push({ ...product, quantity: qty });
  }

  localStorage.setItem("myCart", JSON.stringify(cart));

  updateCartCount();
  openCart(); // open sidebar like image-2
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("myCart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const headerCount = document.getElementById("cartHeaderCount");
  const navCount = document.getElementById("cartCount");

  if (headerCount) headerCount.textContent = count;
  if (navCount) navCount.textContent = count;
}

// --- CART OPEN/CLOSE ---
function openCart() {
  document.getElementById("cartDrawer").classList.add("active");
  document.getElementById("cartOverlay").classList.add("active");
  renderCart();
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("active");
  document.getElementById("cartOverlay").classList.remove("active");
}

function toggleCart() {
  const drawer = document.getElementById("cartDrawer");
  drawer.classList.contains("active") ? closeCart() : openCart();
}

// --- UPDATED RENDER CART ---
function renderCart() {
    const container = document.getElementById("cartItemsContainer");
    const footer = document.querySelector(".cart-footer");
    
    if (!container) return;

    let cart = JSON.parse(localStorage.getItem("myCart")) || [];
    container.innerHTML = "";

    // ===== EMPTY CART STATE =====
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart-view">
                <h3>Your cart is empty</h3>
                <p>Have an account? <u>Log in</u> to check out faster</p>
                <button onclick="closeCart()">Continue shopping</button>
            </div>
        `;
        if (footer) footer.style.display = "none";
        const totalEl = document.getElementById("estimatedTotal");
        if (totalEl) totalEl.textContent = "Rs. 0.00 INR";
        updateCartCount();
        return;
    }

    // ===== FILLED CART STATE =====
    if (footer) footer.style.display = "block";
    let total = 0;

    cart.forEach((item, index) => {
        // Price cleaning to handle both numbers and "Rs. 1,500" strings
        const numericPrice = typeof item.price === 'string' 
            ? parseFloat(item.price.replace(/[^\d.]/g, '')) 
            : item.price;

        const qty = Number(item.quantity) || 0;
        const itemSubtotal = numericPrice * qty;
        total += itemSubtotal;

        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="item-details">
                    <div class="item-header">
                        <div class="item-title-price">
                            <h4>${item.name}</h4>
                            <p class="unit-price">Rs. ${numericPrice.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
                        </div>
                        <p class="item-total">Rs. ${itemSubtotal.toLocaleString('en-IN', {minimumFractionDigits: 2})}</p>
                    </div>
                    <div class="item-actions">
                        <div class="qty-selector">
                            <button onclick="changeQty(${index}, -1)">−</button>
                            <input type="text" value="${qty}" readonly>
                            <button onclick="changeQty(${index}, 1)">+</button>
                        </div>
                        <button class="delete-btn" onclick="removeItem(${index})">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    const totalDisplay = document.getElementById("estimatedTotal");
    if (totalDisplay) {
        totalDisplay.textContent = "Rs. " + total.toLocaleString('en-IN', {minimumFractionDigits: 2}) + " INR";
    }
    updateCartCount();
}

// --- NEW: QUANTITY CHANGE LOGIC ---
function changeQty(index, delta) {
    let cart = JSON.parse(localStorage.getItem("myCart")) || [];
    
    if (cart[index]) {
        // Update quantity based on button click (+1 or -1)
        cart[index].quantity = (Number(cart[index].quantity) || 1) + delta;

        // Automatically remove item if quantity reaches 0
        if (cart[index].quantity <= 0) {
            cart.splice(index, 1);
        }

        localStorage.setItem("myCart", JSON.stringify(cart));
        renderCart(); // Refresh the cart view immediately
    }
}

// --- NEW: REMOVE ITEM LOGIC ---
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("myCart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("myCart", JSON.stringify(cart));
    renderCart(); // Refresh the cart view immediately
}
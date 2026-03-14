// Database (Should match catalog.js)
const products = [
    { id: 0, name: "Bajaj Avenger (Cruiser)", price: "Rs. 2,100.00", img: "../images/bike1.jpg", soldOut: false },
    { id: 1, name: "Bajaj Pulsar (125-250cc)", price: "Rs. 1,500.00", img: "../images/bike2.jpg", soldOut: false },
    { id: 2, name: "Ducati 916", price: "Rs. 3,500.00", img: "../images/bike3.jpg", soldOut: false },
    { id: 3, name: "Hero Splendor Plus", price: "Rs. 1,500.00", img: "../images/bike4.jpg", soldOut: false }
    // ... add all items here
];

// 1. Get Product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get('id');
const product = products.find(p => p.id == productId);

if (product) {
    document.querySelector('.product-title').innerText = product.name;
    document.querySelector('.product-price').innerText = product.price;
    document.querySelector('.product-image-large img').src = product.img;
    
    const btn = document.querySelector('.action-btn');
    if (product.soldOut) {
        btn.innerText = "Sold out";
        btn.classList.add('sold-out');
        btn.disabled = true;
    } else {
        btn.onclick = addToCart;
    }
}

// Set your maximum allowed quantity per item
const MAX_QTY = 2;

function addToCart() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    const qtyInput = document.getElementById('quantity');
    const requestedQty = parseInt(qtyInput.value);

    // 1. Validation: Check if the number is valid
    if (isNaN(requestedQty) || requestedQty <= 0) {
        alert("Please enter a valid quantity.");
        return;
    }

    // 2. Find if the product is already in the cart
    // Note: 'product' must be defined globally in your script from the initDetails() logic
    const existingProductIndex = cart.findIndex(item => item.id === product.id);

    if (existingProductIndex > -1) {
        // 3. Check if adding more exceeds the limit
        const newTotal = cart[existingProductIndex].quantity + requestedQty;
        
        if (newTotal > MAX_QTY) {
            alert(`You can only add a maximum of ${MAX_QTY} units of this item. You already have ${cart[existingProductIndex].quantity} in your cart.`);
            return;
        }
        
        cart[existingProductIndex].quantity = newTotal;
    } else {
        // 4. Check if the initial add exceeds the limit
        if (requestedQty > MAX_QTY) {
            alert(`Maximum allowed quantity is ${MAX_QTY}.`);
            return;
        }
        cart.push({ ...product, quantity: requestedQty });
    }

    // 5. Save and Update
    localStorage.setItem('myCart', JSON.stringify(cart));
    updateCartCount();
    
    // Optional: Open the cart drawer instead of an alert for a better UI
    if (typeof openCart === "function") {
        openCart();
    } else {
        alert("Added to cart!");
    }
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('myCart')) || [];
    // Count total items (sum of quantities) instead of just array length
    const totalCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.innerText = totalCount;
    }
}
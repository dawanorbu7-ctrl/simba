// Cart State
let cart = [];
const cartCountElement = document.getElementById('cartCount');
const modal = document.getElementById('modal');

// Update Cart Display
function updateCartUI() {
    cartCountElement.innerText = cart.length;
}

// Modal Logic
function openModal(name, price, imgSrc) {
    document.getElementById('modalName').innerText = name;
    document.getElementById('modalPrice').innerText = price;
    document.getElementById('modalImg').src = imgSrc;
    modal.classList.remove('hidden');
    modal.style.display = 'flex'; // Ensure it shows up
}

// Close Modal
document.querySelector('.close-modal')?.addEventListener('click', () => {
    modal.style.display = 'none';
});

// Add to Cart Logic
document.getElementById('modalAddBtn')?.addEventListener('click', () => {
    const productName = document.getElementById('modalName').innerText;
    cart.push(productName);
    updateCartUI();
    
    // Feedback and close
    alert(`${productName} added to cart!`);
    modal.style.display = 'none';
});

// Footer Newsletter Logic
document.getElementById('signUpBtn')?.addEventListener('click', () => {
    const email = document.getElementById('emailInput').value;
    if (email) {
        alert(`Thanks for joining the ride, ${email}!`);
        document.getElementById('emailInput').value = '';
    } else {
        alert("Please enter a valid email.");
    }
});

// Close modal if user clicks outside of the content box
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
}

//cart js 
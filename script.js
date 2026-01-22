let cart = [];

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    
    if (pageId === 'cart') {
        renderCart();
    }
}

function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    updateCartCount();
    alert(`${name} added to cart!`);
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = count;
}

function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    updateCartCount();
    renderCart();
}

function updateQuantity(name, change) {
    const item = cart.find(item => item.name === name);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(name);
        } else {
            updateCartCount();
            renderCart();
        }
    }
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><h3>Your cart is empty</h3><p>Start shopping to add items!</p></div>';
        cartSummary.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>$${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', -1)">-</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity('${item.name}', 1)">+</button>
                </div>
                <strong style="min-width: 80px; text-align: right;">$${(item.price * item.quantity).toFixed(2)}</strong>
                <button class="btn" style="background: #c44; padding: 0.5rem 1rem;" onclick="removeFromCart('${item.name}')">Remove</button>
            </div>
        </div>
    `).join('');
    let discount = 0;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1;
    const shipping = 5.00;
    if (subtotal > 100) {
        discount = subtotal * 0.10;
    }
    const total = subtotal + tax + shipping-discount;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('discount').textContent = `$${discount.toFixed(2)}`;

    cartSummary.style.display = 'block';
}

function handleContact(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Create text content
    const textContent = `Contact Form Submission
================================
Date: ${new Date().toLocaleString()}
Name: ${name}
Email: ${email}
Message: ${message}
================================\n\n`;
    
    // Create a blob and download as text file
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `contact_${name.replace(/\s+/g, '_')}_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    alert('Thank you for contacting us! Your message has been saved.');
    e.target.reset();
}
function clearForm() {
    document.querySelector('.contact-form form').reset();
    document.getElementById('thankYouMsg').style.display = 'block';
}
function toggleInfo() {
    const section = document.getElementById("extraInfo");
    section.classList.toggle("hidden-section");
}


function checkout() {
    alert('Thank you for your order! Total: ' + document.getElementById('total').textContent);
    cart = [];
    updateCartCount();
    renderCart();
}
function showMoreProducts() {
    document.getElementById("more-products").style.display = "grid";
    document.getElementById("more-btn").style.display = "none";
}

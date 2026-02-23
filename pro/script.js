let isLoginMode = true;
let cart = [];
let orders = [];
let currentRating = 0;

// 1. EXPANDED FOOD DATA
const foodData = [
    { id: 1, name: "Butter Chicken", price: 380, cat: "Main Course", img: "https://plus.unsplash.com/premium_photo-1661419883163-bb4df1c10109?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { id: 2, name: "Cheese Burst Pizza", price: 450, cat: "Fast Food", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400" },
    { id: 3, name: "Veg Hakka Noodles", price: 220, cat: "Fast Food", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400" },
    { id: 4, name: "Gulab Jamun (2pc)", price: 80, cat: "Desserts", img: "https://imgs.search.brave.com/Hq0cChBM0LEFwejqYvJrcsjVBtRyFhIMJrJHsTRqL2c/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQ2/NTgwNTc5OS9waG90/by9kZWxpY2lvdXMt/ZGVzc2VydC1ndWxh/Yi1qYW11bi5qcGc_/cz02MTJ4NjEyJnc9/MCZrPTIwJmM9ekJh/R2Zhbko0aFRVelFR/c2tETGdITlJZTGY4/RDRDUHVrSVF1WG5H/RElNbz0" },
    { id: 5, name: "Iced Caramel Macchiato", price: 180, cat: "Beverages", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 6, name: "Paneer Tikka Masala", price: 320, cat: "Main Course", img: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400" },
    { id: 7, name: "Chocolate Lava Cake", price: 160, cat: "Desserts", img: "https://imgs.search.brave.com/ONRaijmtchWYI48KXAfao75raFrRVZyFCOaDGMVRW1Q/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzE2Lzg4LzIxLzYw/LzM2MF9GXzE2ODgy/MTYwNTdfTU5SM3B3/enR6NUF1RmRFZ2Jm/ekpxN05pOUN3em5v/VmYuanBn" },
    { id: 8, name: "Fresh Lime Soda", price: 60, cat: "Beverages", img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400" }
];

// 2. AUTHENTICATION LOGIC
function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? "Login to QuickBite" : "Create Account";
    document.getElementById('auth-toggle').innerText = isLoginMode ? "Don't have an account? Sign Up" : "Already have an account? Login";
}

function handleAuth() {
    const email = document.getElementById('auth-email').value;
    if (email.includes("@")) {
        document.getElementById('auth-overlay').style.display = 'none';
        document.getElementById('main-app').style.display = 'block';
        renderMenu(foodData);
    } else { alert("Please enter a valid email address."); }
}

function logout() { location.reload(); }

// 3. MENU AND CATEGORY LOGIC
function renderMenu(items) {
    const container = document.getElementById('food-container');
    container.innerHTML = items.map(item => `
        <div class="food-card">
            <div class="badge">${item.cat}</div>
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>₹${item.price}</p>
            <button class="primary-btn" onclick="addToCart(${item.id})">Add to Cart</button>
        </div>
    `).join('');
}

function filterCategory(cat) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    const filtered = cat === 'All' ? foodData : foodData.filter(item => item.cat === cat);
    renderMenu(filtered);
}

function searchFood() {
    const query = document.getElementById('searchBar').value.toLowerCase();
    const filtered = foodData.filter(f => f.name.toLowerCase().includes(query));
    renderMenu(filtered);
}

// 4. SECTION NAVIGATION
function showSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// 5. CART LOGIC (+ / - / Total)
function addToCart(id) {
    const item = foodData.find(f => f.id === id);
    const existing = cart.find(c => c.id === id);
    if (existing) existing.qty++;
    else cart.push({ ...item, qty: 1 });
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartBox = document.getElementById('cart-items');
    let total = 0;
    cartBox.innerHTML = cart.map(item => {
        total += item.price * item.qty;
        return `
            <div class="cart-item">
                <span><b>${item.name}</b></span>
                <div>
                    <button onclick="updateQty(${item.id}, -1)">-</button>
                    <span style="margin: 0 10px;">${item.qty}</span>
                    <button onclick="updateQty(${item.id}, 1)">+</button>
                </div>
                <span>₹${item.price * item.qty}</span>
            </div>`;
    }).join('');
    document.getElementById('total-price').innerText = total;
}

// 6. ORDERS AND FEEDBACK
function placeOrder() {
    if (cart.length === 0) return alert("Your cart is empty!");
    orders.push({ date: new Date().toLocaleString(), total: document.getElementById('total-price').innerText });
    cart = [];
    updateCartUI();
    renderHistory();
    alert("Order Placed Successfully!");
    showSection('history-sec');
}

function renderHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = orders.map(o => `
        <div class="cart-item">
            <span>Ordered on: ${o.date}</span>
            <span><b>₹${o.total}</b></span>
            <span style="color:green">Delivered</span>
        </div>
    `).join('');
}

function setRating(num) {
    currentRating = num;
    const stars = document.querySelectorAll('.rating-stars span');
    stars.forEach((s, i) => s.style.color = i < num ? "#e67e22" : "#ccc");
}

function submitGlobalFeedback() {
    if (currentRating === 0) return alert("Please select a rating!");
    document.getElementById('feedback-success').style.display = 'block';
    setTimeout(() => {
        document.getElementById('feedback-success').style.display = 'none';
        showSection('menu-sec');
    }, 2000);
}
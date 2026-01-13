let cart = {};
let total = 0;
let orders = [];

const cartItems = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total");
const orderHistory = document.getElementById("order-history");
const cartCount = document.getElementById("cart-count");
const miniCart = document.getElementById("mini-cart");
const miniOrders = document.getElementById("mini-orders");

/* ================= ADD TO CART ================= */
function addToCart(name, price) {
    if (cart[name]) {
        cart[name].qty++;
    } else {
        cart[name] = { price, qty: 1 };
    }
    updateCart();
}

/* ================= UPDATE CART ================= */
function updateCart() {
    cartItems.innerHTML = "";
    total = 0;
    let count = 0;

    for (let item in cart) {
        total += cart[item].price * cart[item].qty;
        count += cart[item].qty;

        const li = document.createElement("li");
        li.innerHTML = `
            ${item} - $${cart[item].price} × ${cart[item].qty}
            <button onclick="increaseQty('${item}')">+</button>
            <button onclick="decreaseQty('${item}')">-</button>
            <button onclick="removeItem('${item}')">❌</button>
        `;
        cartItems.appendChild(li);
    }

    totalDisplay.textContent = `Total: $${total}`;
    cartCount.textContent = count;
}

/* ================= QTY CONTROLS ================= */
function increaseQty(item) {
    cart[item].qty++;
    updateCart();
}

function decreaseQty(item) {
    cart[item].qty--;
    if (cart[item].qty <= 0) {
        delete cart[item];
    }
    updateCart();
}

function removeItem(item) {
    delete cart[item];
    updateCart();
}

/* ================= CHECKOUT ================= */
function checkout() {
    if (Object.keys(cart).length === 0) {
        alert("Cart is empty!");
        return;
    }

    orders.push({ total, date: new Date().toLocaleString() });

    const li = document.createElement("li");
    li.textContent = `Order placed - $${total}`;
    orderHistory.appendChild(li);

    cart = {};
    updateCart();

    alert("Order placed successfully!");
}

/* ================= TOGGLE MINI PANELS ================= */
function toggleCart() {
    miniCart.style.display =
        miniCart.style.display === "block" ? "none" : "block";
    miniOrders.style.display = "none";
}

function toggleOrders() {
    miniOrders.style.display =
        miniOrders.style.display === "block" ? "none" : "block";
    miniCart.style.display = "none";
}

/* ================= CATEGORY FILTER ================= */
let currentCategory = "all";

function showCategory(category) {
    currentCategory = category;
    filterBooks();
}

/* ================= SEARCH ================= */
function searchBooks() {
    filterBooks();
}

/* ================= FILTER LOGIC ================= */
function filterBooks() {
    const search = document.getElementById("searchBar").value.toLowerCase();
    const books = document.querySelectorAll(".book");

    books.forEach(book => {
        const title = book.querySelector("h3").textContent.toLowerCase();
        const category = book.dataset.category;

        const categoryMatch =
            currentCategory === "all" || category === currentCategory;
        const searchMatch = title.includes(search);

        book.style.display = categoryMatch && searchMatch ? "block" : "none";
    });
}

/* ================= CLOSE PANELS ON OUTSIDE CLICK ================= */
document.addEventListener("click", function (e) {
    if (!e.target.closest(".icon-btn") && !e.target.closest(".mini-cart")) {
        miniCart.style.display = "none";
    }
    if (!e.target.closest(".icon-btn") && !e.target.closest(".mini-orders")) {
        miniOrders.style.display = "none";
    }
});

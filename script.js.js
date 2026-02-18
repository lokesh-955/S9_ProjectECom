let cart = [];

function addToCart(movieName) {
    cart.push(movieName);
    updateCartCount();
}

function updateCartCount() {
    document.getElementById("cart-count").innerText = cart.length;
}

function toggleCart() {
    const panel = document.getElementById("cartPanel");
    panel.style.display = panel.style.display === "block" ? "none" : "block";
    displayCartItems();
}

function displayCartItems() {
    const list = document.getElementById("cart-items");
    list.innerHTML = "";

    if (cart.length === 0) {
        list.innerHTML = "<li>Your cart is empty</li>";
        return;
    }

    cart.forEach((item, index) => {
        let li = document.createElement("li");
        li.innerHTML = item;
        list.appendChild(li);
    });
}

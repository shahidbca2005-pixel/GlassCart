// GET CART DATA FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("glassCart")) || [];


// GET HTML ELEMENTS

const cartItems = document.getElementById("cart-items");
const totalItems = document.getElementById("total-items");
const subtotal = document.getElementById("subtotal");
const totalPrice = document.getElementById("total-price");


// DISPLAY CART PRODUCTS

function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-cart-shopping"></i>
                <h2>Your Cart is Empty!</h2>
                <p>Add some products to start shopping.</p>
            </div>
        `;

        totalItems.textContent = "0";
        subtotal.textContent = "₹0";
        totalPrice.textContent = "₹0";

        return;
    }


    let itemCount = 0;
    let totalAmount = 0;


    cart.forEach(function(product, index) {

        itemCount += product.quantity;

        let productTotal = product.price * product.quantity;

        totalAmount += productTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h3>${product.name}</h3>

                    <p>₹${product.price.toLocaleString("en-IN")}</p>

                </div>


                <div class="quantity-controls">

                    <button onclick="changeQuantity(${index}, -1)">−</button>

                    <span>${product.quantity}</span>

                    <button onclick="changeQuantity(${index}, 1)">+</button>

                </div>


                <div class="cart-item-total">

                    <p>₹${productTotal.toLocaleString("en-IN")}</p>

                    <button class="remove-btn" onclick="removeProduct(${index})">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>

            </div>

        `;

    });


    totalItems.textContent = itemCount;

    subtotal.textContent = "₹" + totalAmount.toLocaleString("en-IN");

    totalPrice.textContent = "₹" + totalAmount.toLocaleString("en-IN");

}


// CHANGE PRODUCT QUANTITY

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }

    saveCart();

}


// REMOVE PRODUCT

function removeProduct(index) {

    cart.splice(index, 1);

    saveCart();

}


// SAVE CART DATA

function saveCart() {

    localStorage.setItem("glassCart", JSON.stringify(cart));

    displayCart();

}


// DISPLAY PRODUCTS WHEN PAGE LOADS

displayCart();
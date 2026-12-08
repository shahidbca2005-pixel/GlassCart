// STEP 1: Select all Add to Cart buttons
const addButtons = document.querySelectorAll(".add-to-cart");

// STEP 2: Select the cart counter
const cartCount = document.getElementById("cart-count");

// STEP 3: Get saved cart data
let cart = JSON.parse(localStorage.getItem("glassCart")) || [];

// STEP 4: Update cart counter
function updateCartCount() {

    let totalItems = 0;

    cart.forEach(function(product) {
        totalItems += product.quantity;
    });

    cartCount.textContent = totalItems;
}

// STEP 5: Add click event to every button
addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        // Check whether product already exists
        const existingProduct = cart.find(function(product) {
            return product.name === name;
        });

        if (existingProduct) {

            existingProduct.quantity++;

        } else {

            cart.push({
                name: name,
                price: price,
                quantity: 1
            });

        }

        // Save cart in browser
        localStorage.setItem("glassCart", JSON.stringify(cart));

        // Update number
        updateCartCount();

        alert(name + " added to cart!");

    });

});

// STEP 6: Show saved cart count
updateCartCount();
// GET CART DATA FROM LOCAL STORAGE

let cart = JSON.parse(localStorage.getItem("glassCart")) || [];


// GET HTML ELEMENTS

const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");


// DISPLAY ORDER SUMMARY

function displayCheckoutSummary() {

    checkoutItems.innerHTML = "";

    let totalAmount = 0;

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your cart is empty.</p>
        `;

        checkoutTotal.textContent = "₹0";

        return;
    }


    cart.forEach(function(product) {

        let productTotal = product.price * product.quantity;

        totalAmount += productTotal;

        checkoutItems.innerHTML += `

            <div style="
                display:flex;
                justify-content:space-between;
                margin-bottom:15px;
                color:#c2cbe0;
                font-size:14px;
            ">

                <span>
                    ${product.name} × ${product.quantity}
                </span>

                <span>
                    ₹${productTotal.toLocaleString("en-IN")}
                </span>

            </div>

        `;

    });


    checkoutTotal.textContent =
        "₹" + totalAmount.toLocaleString("en-IN");

}


// SHOW PRODUCTS WHEN PAGE LOADS

displayCheckoutSummary();
// HANDLE PLACE ORDER FORM

const checkoutForm = document.getElementById("checkoutForm");

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // CHECK WHETHER CART IS EMPTY

    if (cart.length === 0) {

        alert("Your cart is empty! Please add products first.");

        return;
    }

    // COLLECT CUSTOMER DETAILS

    const customer = {

        name: document.getElementById("customerName").value,

        email: document.getElementById("customerEmail").value,

        phone: document.getElementById("customerPhone").value,

        address: document.getElementById("customerAddress").value

    };


    // CALCULATE TOTAL AMOUNT

    let totalAmount = 0;

    cart.forEach(function(product) {

        totalAmount += product.price * product.quantity;

    });


    // CREATE ORDER

    const order = {

        customer: customer,

        products: cart,

        total: totalAmount,

        orderDate: new Date().toLocaleString()

    };


    // SAVE ORDER

    // GET PREVIOUS ORDER HISTORY

let orders = JSON.parse(localStorage.getItem("glassCartOrders")) || [];


// SAVE PREVIOUS ORDER IF HISTORY IS EMPTY

if (orders.length === 0) {

    const previousOrder = JSON.parse(localStorage.getItem("glassCartLastOrder"));

    if (previousOrder) {
        orders.push(previousOrder);
    }

}


// ADD CURRENT ORDER

orders.push(order);


// SAVE COMPLETE ORDER HISTORY

localStorage.setItem("glassCartOrders", JSON.stringify(orders));


// SAVE LATEST ORDER FOR SUCCESS PAGE

localStorage.setItem("glassCartLastOrder", JSON.stringify(order));


    // CLEAR SHOPPING CART

    localStorage.removeItem("glassCart");


    // REDIRECT TO SUCCESS PAGE

    // REDIRECT TO ORDER TRANSITION PAGE

    window.location.href = "order-transition.html";

});
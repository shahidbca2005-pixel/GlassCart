// GET SAVED ORDERS

let orders = JSON.parse(localStorage.getItem("glassCartOrders")) || [];


// GET HTML ELEMENT

const ordersList = document.getElementById("orders-list");


// DISPLAY ORDERS

function displayOrders() {

    ordersList.innerHTML = "";

    // CHECK WHETHER ORDERS EXIST

    if (orders.length === 0) {

        ordersList.innerHTML = `
            <div class="empty-orders">

                <i class="fa-solid fa-box-open"></i>

                <h2>No Orders Yet!</h2>

                <p>Your previous purchases will appear here.</p>

            </div>
        `;

        return;
    }


    // DISPLAY EACH ORDER

    orders.forEach(function(order, index) {

        let productsHTML = "";

        order.products.forEach(function(product) {

            productsHTML += `

                <div class="order-product">

                    <span>
                        ${product.name} × ${product.quantity}
                    </span>

                    <span>
                        ₹${(product.price * product.quantity).toLocaleString("en-IN")}
                    </span>

                </div>

            `;

        });


        ordersList.innerHTML += `

            <div class="order-card">

                <div class="order-header">

                    <div>
                        <h3>Order #${index + 1}</h3>

                        <p class="order-date">
                            ${order.orderDate}
                        </p>
                    </div>

                    <span class="order-status ${order.status === "Cancelled" ? "cancelled" : "placed"}">
                     ${order.status || "Order Placed"}
                    </span>
                </div>


                <div class="order-products">

                    ${productsHTML}

                </div>


                <div class="order-footer">

                    <span>Total Amount</span>

                    <span class="order-total">
                        ₹${order.total.toLocaleString("en-IN")}
                    </span>

                </div>
${order.status !== "Cancelled" ? `

    <div class="order-actions">

        <button class="cancel-order-btn" onclick="cancelOrder(${index})">
            <i class="fa-solid fa-xmark"></i>
            Cancel Order
        </button>

    </div>

` : ""}
            </div>

        `;

    });

}


// LOAD ORDERS WHEN PAGE OPENS

displayOrders();
// CANCEL ORDER FUNCTION

// CANCEL ORDER FUNCTION

function cancelOrder(index) {

    const confirmCancel = confirm("Are you sure you want to cancel this order?");

    if (confirmCancel) {

        orders[index].status = "Cancelled";

        localStorage.setItem("glassCartOrders", JSON.stringify(orders));

        displayOrders();

        alert("Your order has been cancelled successfully!");

    }

}
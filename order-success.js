// GET THE SAVED ORDER

const order = JSON.parse(
    localStorage.getItem("glassCartLastOrder")
);


// GET HTML ELEMENTS

const successMessage = document.getElementById("success-message");
const orderAmount = document.getElementById("order-amount");


// DISPLAY ORDER DETAILS

if (order) {

    successMessage.textContent =
        "Thank you, " + order.customer.name +
        "! Your order has been placed successfully.";

    orderAmount.textContent =
        "₹" + order.total.toLocaleString("en-IN");

}
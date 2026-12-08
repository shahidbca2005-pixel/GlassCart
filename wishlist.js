// GET SAVED WISHLIST PRODUCTS

let wishlist = JSON.parse(localStorage.getItem("glassCartWishlist")) || [];


// GET ALL WISHLIST HEART ICONS

const wishlistButtons = document.querySelectorAll(".wishlist");


// SAVE WISHLIST

function saveWishlist() {

    localStorage.setItem("glassCartWishlist", JSON.stringify(wishlist));

}


// ADD OR REMOVE PRODUCTS FROM WISHLIST

wishlistButtons.forEach(function(button) {

    const productCard = button.closest(".product-card");

    const productName = productCard.querySelector(".product-info h3").textContent;

    const productPrice = productCard.querySelector(".price-row h3").textContent;

    const productImage = productCard.querySelector("img").src;


    // CHECK WHETHER PRODUCT IS ALREADY SAVED

    const isSaved = wishlist.some(function(product) {
        return product.name === productName;
    });


    if (isSaved) {
        button.classList.remove("fa-regular");
        button.classList.add("fa-solid");
        button.style.color = "#ff4ecd";
    }


    // HEART BUTTON CLICK

    button.addEventListener("click", function() {

        const existingIndex = wishlist.findIndex(function(product) {
            return product.name === productName;
        });


        if (existingIndex === -1) {

            wishlist.push({
                name: productName,
                price: productPrice,
                image: productImage
            });

            button.classList.remove("fa-regular");
            button.classList.add("fa-solid");

            button.style.color = "#ff4ecd";

            alert("❤️ Product added to Wishlist!");

        } else {

            wishlist.splice(existingIndex, 1);

            button.classList.remove("fa-solid");
            button.classList.add("fa-regular");

            button.style.color = "";

            alert("Product removed from Wishlist!");

        }


        saveWishlist();

    });

});
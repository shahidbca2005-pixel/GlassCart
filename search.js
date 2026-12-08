// GET SEARCH INPUT
const searchInput = document.getElementById("product-search");

// GET ALL PRODUCT CARDS
const productCards = document.querySelectorAll(".product-card");

// GET NO RESULTS MESSAGE
const noResults = document.getElementById("no-results");

// SEARCH PRODUCTS
searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleProducts = 0;

    productCards.forEach(function(card) {

        const productName = card.querySelector(".product-info h3").textContent.toLowerCase();

        const productCategory = card.querySelector(".product-category").textContent.toLowerCase();

        if (
            productName.includes(searchValue) ||
            productCategory.includes(searchValue)
        ) {
            card.style.display = "";
            visibleProducts++;
        } else {
            card.style.display = "none";
        }

    });

    // SHOW OR HIDE NO RESULTS MESSAGE
    if (visibleProducts === 0 && searchValue !== "") {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

});
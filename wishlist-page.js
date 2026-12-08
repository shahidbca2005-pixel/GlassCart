// GET SAVED WISHLIST PRODUCTS

let wishlist = JSON.parse(localStorage.getItem("glassCartWishlist")) || [];


// GET WISHLIST HTML CONTAINER

const wishlistItems = document.getElementById("wishlist-items");


// DISPLAY WISHLIST PRODUCTS

function displayWishlist() {

    wishlistItems.innerHTML = "";

    // CHECK EMPTY WISHLIST

    if (wishlist.length === 0) {

        wishlistItems.innerHTML = `
            <div class="empty-wishlist">

                <i class="fa-solid fa-heart-crack"></i>

                <h2>Your Wishlist is Empty!</h2>

                <p>Explore our collection and save your favourite products.</p>

            </div>
        `;

        return;
    }


    // DISPLAY EACH PRODUCT

    wishlist.forEach(function(product, index) {

        wishlistItems.innerHTML += `

            <div class="wishlist-card">

                <div class="wishlist-image">

                    <img src="${product.image}" alt="${product.name}">

                </div>

                <div class="wishlist-info">

                    <h3>${product.name}</h3>

                    <p class="wishlist-price">${product.price}</p>

                    <div class="wishlist-actions">

                        <button class="move-to-cart" onclick="moveToCart(${index})">
                            <i class="fa-solid fa-cart-shopping"></i>
                            Move to Cart
                        </button>

                        <button class="remove-wishlist" onclick="removeFromWishlist(${index})">
                            <i class="fa-solid fa-trash"></i>
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        `;

    });

}


// REMOVE PRODUCT FROM WISHLIST

function removeFromWishlist(index) {

    wishlist.splice(index, 1);

    localStorage.setItem("glassCartWishlist", JSON.stringify(wishlist));

    displayWishlist();

}


// MOVE PRODUCT TO CART

function moveToCart(index) {

    let cart = JSON.parse(localStorage.getItem("glassCart")) || [];

    const product = wishlist[index];

    const price = Number(String(product.price).replace(/[^\d.]/g, ""));

    const existingProduct = cart.find(function(item) {
        return item.name === product.name;
    });

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            name: product.name,
            price: price,
            quantity: 1
        });

    }

    localStorage.setItem("glassCart", JSON.stringify(cart));


    // REMOVE FROM WISHLIST

    wishlist.splice(index, 1);

    localStorage.setItem("glassCartWishlist", JSON.stringify(wishlist));

    displayWishlist();

    alert("Product moved to your cart successfully!");

}


// LOAD WISHLIST WHEN PAGE OPENS

displayWishlist();

/* =========================================
   FULL SET PAGE - PRODUCT SETTINGS
========================================= */

// Product information
const FULLSET_PRODUCT = {
    id: "complete-collection",
    name: "Complete Fantasy Football Trophy Set",
    price: 0, // CHANGE THIS when you decide your price
    image: "images/products/fullSet.jpg"
};


/* =========================================
   PAGE ELEMENTS
========================================= */

const fullsetQuantity = document.getElementById("fullset-quantity");
const fullsetAddButton = document.getElementById("fullset-add-cart");
const fullsetMessage = document.getElementById("fullset-message");


/* =========================================
   QUANTITY SELECTOR
========================================= */

function getFullsetQuantity() {

    if (!fullsetQuantity) {
        return 1;
    }

    const quantity = parseInt(fullsetQuantity.value, 10);

    // Prevent invalid quantities
    if (isNaN(quantity) || quantity < 1) {
        return 1;
    }

    return quantity;
}


/* =========================================
   ADD TO CART
========================================= */

function addFullsetToCart() {

    const quantity = getFullsetQuantity();

    // Make sure the existing cart system is available
    if (typeof addToCart !== "function") {
        console.error("Cart system not found. Check that main.js is loaded.");
        return;
    }

    // Add product using the existing cart function
    for (let i = 0; i < quantity; i++) {
        addToCart(FULLSET_PRODUCT.id);
    }

    showFullsetMessage();
}


/* =========================================
   SUCCESS MESSAGE
========================================= */

function showFullsetMessage() {

    if (!fullsetMessage) {
        return;
    }

    fullsetMessage.textContent = "Added to cart!";
    fullsetMessage.style.display = "block";

}


/* =========================================
   BUTTON EVENT
========================================= */

function initializeFullsetPage() {

    if (fullsetAddButton) {
        fullsetAddButton.addEventListener("click", addFullsetToCart);
    }

}


/* =========================================
   START FULL SET PAGE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    initializeFullsetPage();

});

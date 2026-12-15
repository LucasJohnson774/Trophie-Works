
/* =========================================
   FULL SET PAGE - PRODUCT SETTINGS
========================================= */

const FULLSET_PRODUCT = {
    collection: "fullset",
    name: "Full Set Trophy Collection",
    price: 49.99
};


/* =========================================
   PAGE ELEMENTS
========================================= */

const fullsetQuantity = document.getElementById("fullset-quantity");
const fullsetAddButton = document.getElementById("fullset-add-cart");
const fullsetMessage = document.getElementById("fullset-message");


/* =========================================
   GET QUANTITY
========================================= */

function getFullsetQuantity() {

    if (!fullsetQuantity) {
        return 1;
    }

    const quantity = Number(fullsetQuantity.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        return null;
    }

    return quantity;
}


/* =========================================
   DISPLAY ERROR MESSAGE
========================================= */

function showFullsetMessage(message) {

    if (!fullsetMessage) {
        return;
    }

    fullsetMessage.textContent = message;
    fullsetMessage.style.display = "block";

}


/* =========================================
   START STRIPE CHECKOUT
========================================= */

async function checkoutFullset() {

    const quantity = getFullsetQuantity();

    if (quantity === null) {
        showFullsetMessage("Please enter a valid quantity between 1 and 99.");
        return;
    }

    fullsetAddButton.disabled = true;
    fullsetAddButton.textContent = "REDIRECTING...";

    if (fullsetMessage) {
        fullsetMessage.style.display = "none";
    }

    try {

        const response = await fetch("/api/checkout", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                collection: FULLSET_PRODUCT.collection,
                quantity: quantity
            })

        });

        const data = await response.json();

        if (!response.ok || !data.url) {
            throw new Error(data.error || "Unable to start checkout.");
        }

        // Redirect the customer to Stripe Checkout.
        window.location.href = data.url;

    } catch (error) {

        console.error("Full Set checkout error:", error);

        showFullsetMessage(
            "Unable to start checkout. Please try again."
        );

        fullsetAddButton.disabled = false;
        fullsetAddButton.textContent = "BUY NOW";

    }

}


/* =========================================
   INITIALIZE PAGE
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    if (fullsetAddButton) {
        fullsetAddButton.disabled = false;
        fullsetAddButton.textContent = "BUY NOW";

        fullsetAddButton.addEventListener("click", checkoutFullset);
    }

});


/* =====================================================
   TROPHY WEBSITE - MAIN JAVASCRIPT

   Handles basic website interactions.

   Payments and checkout will be handled by Stripe.
   ===================================================== */


/* =====================================================
   SECTION 1: WEBSITE SETTINGS
   ===================================================== */

const WEBSITE_SETTINGS = {

    businessName: "TROPHIE WORKS",

    currency: "$"

};


/* =====================================================
   SECTION 2: GENERAL WEBSITE FUNCTIONS
   ===================================================== */

// Find one HTML element safely.
function getElement(selector) {
    return document.querySelector(selector);
}

// Find multiple HTML elements.
function getElements(selector) {
    return document.querySelectorAll(selector);
}


/* =====================================================
   SECTION 3: NAVIGATION
   ===================================================== */

function initializeNavigation() {

    const header = getElement("#site-header");

    if (!header) return;

    // Navigation is currently handled by HTML links.

}


/* =====================================================
   SECTION 4: TROPHY CAROUSEL
   Displays all six individual trophy designs.
   ===================================================== */

const TROPHY_CAROUSEL_DATA = [

    {
        name: "1st Place Trophy",
        image: "images/products/FirstPlaceTrophie.jpg",
        description: "The ultimate reward for winning your fantasy league."
    },

    {
        name: "2nd Place Trophy",
        image: "images/products/SecondPlaceTrophie.jpg",
        description: "So close to the top, but not quite there."
    },

    {
        name: "3rd Place Trophy",
        image: "images/products/ThirdPlaceTrophie.jpg",
        description: "A podium finish worth celebrating."
    },

    {
        name: "Last Place Trophy",
        image: "images/products/LastPlaceTrophie.jpg",
        description: "For the team that had a season to forget."
    },

    {
        name: "Lucky Trophy",
        image: "images/products/LuckyTrophie.jpg",
        description: "For the team that always seems to beat the odds."
    },

    {
        name: "Unlucky Trophy",
        image: "images/products/UnluckyTrophie.jpg",
        description: "For the team that just can't catch a break."
    }

];


function initializeTrophyCarousel() {

    const image = getElement("#trophy-carousel-image");
    const title = getElement("#trophy-carousel-title");
    const description = getElement("#trophy-carousel-description");

    const currentNumber = getElement("#trophy-current-number");

    const previousButton = getElement("#trophy-previous");
    const nextButton = getElement("#trophy-next");

    const indicators = getElements(".trophy-carousel-indicator");

    if (
        !image ||
        !title ||
        !description ||
        !previousButton ||
        !nextButton
    ) {
        return;
    }

    let currentTrophy = 0;
    let isTransitioning = false;

    const TRANSITION_DELAY = 700;


    // Update the trophy information.
    function updateTrophy(index) {

        currentTrophy = index;

        const trophy = TROPHY_CAROUSEL_DATA[currentTrophy];

        image.src = trophy.image;
        image.alt = trophy.name;

        title.textContent = trophy.name;
        description.textContent = trophy.description;

        if (currentNumber) {
            currentNumber.textContent =
                `${currentTrophy + 1} / ${TROPHY_CAROUSEL_DATA.length}`;
        }

        indicators.forEach((indicator, i) => {

            indicator.classList.toggle(
                "active",
                i === currentTrophy
            );

            indicator.setAttribute(
                "aria-pressed",
                i === currentTrophy
            );

        });

    }


    // Change to another trophy with a protected transition.
    function showTrophy(index) {

        // Prevent rapid clicking.
        if (isTransitioning || index === currentTrophy) {
            return;
        }

        isTransitioning = true;

        // Disable controls during the transition.
        previousButton.disabled = true;
        nextButton.disabled = true;

        indicators.forEach(indicator => {
            indicator.disabled = true;
        });

        // Fade out the current trophy.
        image.classList.add("carousel-fading");


        setTimeout(() => {

            // Update the displayed trophy.
            updateTrophy(index);

            // Fade the new trophy back in.
            image.classList.remove("carousel-fading");


            // Allow another change after the transition.
            setTimeout(() => {

                isTransitioning = false;

                previousButton.disabled = false;
                nextButton.disabled = false;

                indicators.forEach(indicator => {
                    indicator.disabled = false;
                });

            }, TRANSITION_DELAY);

        }, TRANSITION_DELAY);

    }


    // Go to the previous trophy.
    previousButton.addEventListener("click", function () {

        let newIndex = currentTrophy - 1;

        if (newIndex < 0) {
            newIndex = TROPHY_CAROUSEL_DATA.length - 1;
        }

        showTrophy(newIndex);

    });


    // Go to the next trophy.
    nextButton.addEventListener("click", function () {

        let newIndex = currentTrophy + 1;

        if (newIndex >= TROPHY_CAROUSEL_DATA.length) {
            newIndex = 0;
        }

        showTrophy(newIndex);

    });


    // Allow visitors to click individual indicators.
    indicators.forEach((indicator, index) => {

        indicator.addEventListener("click", function () {
            showTrophy(index);
        });

    });


    // Display the first trophy when the page loads.
    updateTrophy(0);

}


/* =====================================================
   SECTION 5: HOMEPAGE INITIALIZATION
   ===================================================== */

function initializeHomepage() {

    const homepage = getElement("#hero-section");

    if (!homepage) return;

    initializeTrophyCarousel();

}


/* =====================================================
   SECTION 6: WEBSITE STARTUP
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    initializeNavigation();

    initializeHomepage();

});

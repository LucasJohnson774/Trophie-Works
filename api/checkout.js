
const Stripe = require("stripe");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Trophie Works product prices (in cents)
const PRODUCTS = {
    topthree: {
        name: "Top 3 Collection",
        price: 2999
    },
    fullset: {
        name: "Full Set Collection",
        price: 4999
    }
};

const SHIPPING_PRICE = 699;

module.exports = async (req, res) => {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { collection } = req.body;

        const product = PRODUCTS[collection];

        if (!product) {
            return res.status(400).json({
                error: "Invalid collection selected"
            });
        }

        const session = await stripe.checkout.sessions.create({
            mode: "payment",

            line_items: [
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: product.name
                        },
                        unit_amount: product.price
                    },
                    quantity: 1
                },
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Shipping"
                        },
                        unit_amount: SHIPPING_PRICE
                    },
                    quantity: 1
                }
            ],

            shipping_address_collection: {
                allowed_countries: ["US"]
            },

            success_url:
                `${process.env.SITE_URL}/success.html?session_id={CHECKOUT_SESSION_ID}`,

            cancel_url:
                `${process.env.SITE_URL}/cancel.html`
        });

        return res.status(200).json({
            url: session.url
        });

    } catch (error) {
        console.error("Stripe checkout error:", error);

        return res.status(500).json({
            error: "Unable to create checkout session"
        });
    }
};


const Stripe = require("stripe");

const PRODUCTS = {
    topthree: {
        name: "Top 3 Trophy Collection",
        price: 2999
    },
    fullset: {
        name: "Full Set Trophy Collection",
        price: 4999
    }
};

const SHIPPING_PRICE = 699;

module.exports = async (req, res) => {
    if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(500).json({
            error: "Stripe is not configured."
        });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    try {
        // VERIFY A CHECKOUT SESSION
        if (req.method === "GET") {
            const sessionId = req.query.session_id;

            if (
                typeof sessionId !== "string" ||
                !sessionId.startsWith("cs_")
            ) {
                return res.status(400).json({
                    error: "Invalid checkout session."
                });
            }

            const session = await stripe.checkout.sessions.retrieve(sessionId);

            if (
                session.mode !== "payment" ||
                session.status !== "complete" ||
                session.payment_status !== "paid"
            ) {
                return res.status(200).json({
                    paid: false
                });
            }

            return res.status(200).json({
                paid: true,
                collection: session.metadata?.collection || "",
                quantity: Number(session.metadata?.quantity || 1),
                amountTotal: session.amount_total,
                currency: session.currency
            });
        }

        // CREATE A CHECKOUT SESSION
        if (req.method !== "POST") {
            return res.status(405).json({
                error: "Method not allowed."
            });
        }

        if (!process.env.SITE_URL) {
            return res.status(500).json({
                error: "Website URL is not configured."
            });
        }

        const { collection, quantity = 1 } = req.body || {};
        const product = PRODUCTS[collection];
        const parsedQuantity = Number(quantity);

        if (!product) {
            return res.status(400).json({
                error: "Invalid collection selected."
            });
        }

        if (
            !Number.isInteger(parsedQuantity) ||
            parsedQuantity < 1 ||
            parsedQuantity > 99
        ) {
            return res.status(400).json({
                error: "Invalid quantity."
            });
        }

        const siteUrl = process.env.SITE_URL.replace(/\/+$/, "");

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
                    quantity: parsedQuantity
                },
                {
                    price_data: {
                        currency: "usd",
                        product_data: {
                            name: "Flat-Rate Shipping"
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
                `${siteUrl}/success.html?session_id={CHECKOUT_SESSION_ID}`,

            cancel_url: `${siteUrl}/cancel.html`,

            metadata: {
                collection,
                quantity: String(parsedQuantity)
            }
        });

        return res.status(200).json({
            url: session.url
        });

    } catch (error) {
        console.error("Stripe checkout error:", error);

        return res.status(500).json({
            error: "Unable to process checkout."
        });
    }
};

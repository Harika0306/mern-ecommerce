import Cart from "../models/Cart.js";

// ADD ITEMS TO CART
export const addtoCart = async (req, res) => {
    try {
        const { userId, productId } = req.body;

        let cart = await Cart.findOne({ userId });

        // If cart does not exist
        if (!cart) {
            cart = new Cart({
                userId,
                items: [{ productId, quantity: 1 }]
            });
        } else {

            // Check if item already exists
            const item = cart.items.find(
                i => i.productId.toString() === productId
            );

            if (item) {
                item.quantity += 1;
            } else {
                cart.items.push({
                    productId,
                    quantity: 1
                });
            }
        }

        await cart.save();

        res.json({
            message: "Item added to cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error
        });
    }
};


// REMOVE ITEM FROM CART
export const removeItem = async (req, res) => {
    try {

        const { userId, productId } = req.body;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(400).json({
                message: "Cart not found"
            });
        }

        cart.items = cart.items.filter(
            i => i.productId.toString() !== productId
        );

        await cart.save();

        res.json({
            message: "Item removed from cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Error",
            error
        });
    }
};


// UPDATE ITEM QUANTITY
export const updateQuantity = async (req, res) => {

    try {

        const { userId, productId, quantity } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(400).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.find(
            i => i.productId.toString() === productId
        );

        if (!item) {
            return res.status(400).json({
                message: "Item not found"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.json({
            message: "Item quantity updated",
            cart
        });

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error
        });
    }
};


// GET CART BY USER ID
export const getCart = async (req, res) => {

    try {

        const { userId } = req.params;

        const cart = await Cart.findOne({ userId })
            .populate("items.productId");

        res.json(cart);

    } catch (error) {

        res.status(500).json({
            message: "Server Error",
            error
        });
    }
};
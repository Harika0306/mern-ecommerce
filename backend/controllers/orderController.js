import Order from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const placeOrder = async (req, res) => {

    try {

        const { userId, address } = req.body;

        // GET CART
        const cart = await Cart.findOne({ userId })
            .populate("items.productId");

        if (!cart || cart.items.length === 0) {

            return res.status(400).json({
                message: "Cart is Empty"
            });
        }

        // PREPARE ORDER ITEMS
        const orderItems = cart.items.map((item) => ({

            productId: item.productId._id,

            quantity: item.quantity,

            price: item.productId.price

        }));

        // CALCULATE TOTAL
        const totalAmount = orderItems.reduce(

            (total, item) =>
                total + (item.price * item.quantity),

            0
        );

        // UPDATE STOCK
        for (let item of cart.items) {

            await Product.findByIdAndUpdate(

                item.productId._id,

                {
                    $inc: {
                        stock: -item.quantity
                    }
                }
            );
        }

        // CREATE ORDER
        const newOrder = new Order({

            userId,

            items: orderItems,

            address,

            totalAmount,

            paymentMethod: "COD",

            status: "placed"
        });

        // SAVE ORDER
        await newOrder.save();

        // CLEAR CART
        await Cart.findOneAndUpdate(

            { userId },

            { items: [] }
        );

        // RESPONSE
        res.status(201).json({

            message: "Order Placed Successfully",

            orderId: newOrder._id
        });

    }

    catch (error) {

        res.status(500).json({

            message: "Internal Server Error",

            error
        });
    }
};
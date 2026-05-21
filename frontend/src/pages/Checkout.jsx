import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {

    const userId = localStorage.getItem("userId");

    const [address, setAddress] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);

    const [cart, setCart] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {

        if (!userId) {

            navigate("/");
            return;
        }

        // LOAD CART
        api.get(`/cart/${userId}`)
            .then((res) => setCart(res.data));

        // LOAD ADDRESS
        api.get(`/address/${userId}`)
            .then((res) => {

                setAddress(res.data);

                if (res.data.length > 0) {
                    setSelectedAddress(res.data[0]);
                }
            });

    }, []);

    if (!cart) {
        return <div>Loading...</div>;
    }

    // TOTAL
    const total = cart.items.reduce(
        (sum, item) =>
            sum + item.quantity * item.productId.price,
        0
    );

    // PLACE ORDER
    const placeOrder = async () => {

        try {

            if (!selectedAddress) {

                alert("Please select an address");
                return;
            }

            const res = await api.post("/order/place-order", {

                userId,

                address: selectedAddress
            });

            // GO TO SUCCESS PAGE
            navigate(`/order-success/${res.data.orderId}`);

        } catch (error) {

            console.log(error);

            alert("Failed to place order");
        }
    };

    return (

        <div className="max-w-4xl mx-auto p-6">

            <h1 className="text-2xl font-bold mb-4">
                Checkout
            </h1>

            <h2 className="font-semibold mb-2">
                Select Address
            </h2>

            {
                address.map((addr) => (

                    <label
                        key={addr._id}
                        className="block border p-3 rounded cursor-pointer mb-2"
                    >

                        <input
                            type="radio"
                            name="address"
                            checked={selectedAddress?._id === addr._id}
                            onChange={() => setSelectedAddress(addr)}
                            className="mr-2"
                        />

                        <strong>{addr.fullName}</strong>

                        <p className="text-sm">
                            {addr.addressLine},
                            {addr.city},
                            {addr.state} - {addr.pincode}
                        </p>

                        <p className="text-sm">
                            {addr.phone}
                        </p>

                    </label>
                ))
            }

            <h2 className="font-semibold mb-2 mt-6">
                Order Summary
            </h2>

            {
                cart.items.map((item) => (

                    <div
                        key={item.productId._id}
                        className="flex justify-between border-b py-2"
                    >

                        <p>
                            {item.productId.title}
                            {" "}x {item.quantity}
                        </p>

                        <p>
                            ₹{item.productId.price * item.quantity}
                        </p>

                    </div>
                ))
            }

            <h2 className="text-xl font-bold mt-4">
                Total Amount: ₹{total}
            </h2>

            <button
                onClick={placeOrder}
                className="mt-4 w-full bg-green-500 text-white p-2 rounded"
            >
                Place Order (COD)
            </button>

        </div>
    );
}
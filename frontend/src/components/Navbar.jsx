import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Navbar() {

    const navigate = useNavigate();

    const [cartCount, setCartCount] = useState(0);

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        const loadCart = async () => {

            try {

                if (!userId) {
                    setCartCount(0);
                    return;
                }

                const res = await api.get(`/cart/${userId}`);

                const total = res.data.items.reduce(
                    (sum, item) => sum + item.quantity,
                    0
                );

                setCartCount(total);

            } catch (error) {

                console.log(error);

            }
        };

        loadCart();

        window.addEventListener(
            "cartUpdated",
            loadCart
        );

        return () => {

            window.removeEventListener(
                "cartUpdated",
                loadCart
            );
        };

    }, [userId]);

    const logout = () => {

        localStorage.clear();

        setCartCount(0);

        navigate("/login");
    };

    return (

        <nav className="flex justify-between items-center p-4 shadow-md bg-white">

            <Link
                to="/"
                className="font-bold text-2xl text-blue-600"
            >
                Harika Store
            </Link>

            <div className="flex gap-6 items-center">

                <Link
                    to="/cart"
                    className="relative text-xl"
                >

                    🛒

                    {
                        cartCount > 0 && (
                            <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                                {cartCount}
                            </span>
                        )
                    }

                </Link>

                {
                    !userId ? (

                        <>

                            <Link
                                to="/login"
                                className="text-lg"
                            >
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="text-lg"
                            >
                                Signup
                            </Link>

                        </>

                    ) : (

                        <button
                            onClick={logout}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                        >
                            Logout
                        </button>
                    )
                }

            </div>

        </nav>
    );
}
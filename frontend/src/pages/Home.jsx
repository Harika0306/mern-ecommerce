import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function Home() {

    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");

    // LOAD PRODUCTS
    const loadProducts = async () => {

        try {

            const res = await api.get(
                `/products?search=${search}&category=${category}`
            );

            setProducts(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    // LOAD WHEN SEARCH/FILTER CHANGES
    useEffect(() => {

        loadProducts();

    }, [search, category]);

    // ADD TO CART
    const addToCart = async (productId) => {

        try {

            const userId = localStorage.getItem("userId");

            if (!userId) {

                alert("Please login first");
                return;
            }

            const res = await api.post("/cart/add", {
                userId,
                productId
            });

            console.log(res.data);

            // UPDATE CART COUNT
            window.dispatchEvent(
                new Event("cartUpdated")
            );

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <div className="p-6">

            {/* SEARCH + FILTER */}
            <div className="mb-4 flex gap-3">

                {/* SEARCH */}
                <input
                    type="text"
                    placeholder="Search Products..."
                    value={search}
                    onChange={(e) =>
                        setSearch(e.target.value)
                    }
                    className="border p-2 rounded w-1/2"
                />

                {/* CATEGORY */}
                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                    className="border p-2 rounded"
                >

                    <option value="">
                        All
                    </option>

                    <option value="laptops">
                        Laptops
                    </option>

                    <option value="mobiles">
                        Mobiles
                    </option>

                    <option value="tablets">
                        Tablets
                    </option>

                </select>

            </div>

            {/* PRODUCTS GRID */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

                {products.map((product) => (

                    <div
                        key={product._id}
                        className="border rounded p-3 flex flex-col items-center hover:shadow-lg transition"
                    >

                        <Link
                            to={`/product/${product._id}`}
                            className="w-full"
                        >

                            <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-40 object-contain bg-white rounded"
                            />

                            <h2 className="mt-2 font-semibold text-lg">
                                {product.title}
                            </h2>

                            <p className="text-gray-600">
                                ₹{product.price}
                            </p>

                        </Link>

                        <button
                            onClick={() =>
                                addToCart(product._id)
                            }
                            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 mt-4"
                        >
                            Add to Cart
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

import { useEffect, useState } from "react";
import api from "../api/axios";
import { useParams } from "react-router-dom";

export default function ProductDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const loadProduct = async () => {
        try {
            // Better approach if backend supports single product
            //const res = await api.get(`/products/${id}`);
            //setProduct(res.data);

            // OLD METHOD:
            const res = await api.get("/products");
            const p = res.data.find((item) => item._id === id);
            setProduct(p);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        loadProduct();
    }, []);

    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <div className="p-6 max-w-3xl mx-auto">
            <img
                src={product.image}
                alt={product.title}
                className="w-full h-40 object-contain bg-white rounded"
            />

            <h1 className="text-2xl font-bold mt-4">
                {product.title}
            </h1>

            <p className="text-gray-700 mt-2">
                {product.description}
            </p>

            <p className="text-xl font-semibold mt-4">
                ${product.price}
            </p>

            <button
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 mt-4"
            >
                Add to Cart
            </button>
        </div>
    );
}
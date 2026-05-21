import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";

export default function ProductList() {
    const [products, setProducts] = useState([]);

    const loadProducts = async () => {
        try {
            const response = await api.get("/products");
            setProducts(response.data);
        } catch (err) {
            console.error("Error loading products", err);
        }
    };

    const deleteProduct = async (id) => {
        try {
            await api.delete(`/products/delete/${id}`);

            alert("Product deleted successfully!");

            loadProducts();
        } catch (err) {
            console.error("Error deleting product", err);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <div className="max-w-4xl mx-auto mt-10">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                    Product List
                </h2>

                <Link
                    to="/admin/product/add"
                    className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
                >
                    Add New Product
                </Link>
            </div>

            <table className="w-full table-auto border-collapse border border-gray-200">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border border-gray-200 px-4 py-2">
                            Title
                        </th>

                        <th className="border border-gray-200 px-4 py-2">
                            Price
                        </th>

                        <th className="border border-gray-200 px-4 py-2">
                            Stock
                        </th>

                        <th className="border border-gray-200 px-4 py-2">
                            Actions
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr
                            key={product._id}
                            className="text-center"
                        >
                            <td className="border border-gray-200 px-2 py-2">
                                {product.title}
                            </td>

                            <td className="border border-gray-200 px-2 py-2">
                                {product.price}
                            </td>

                            <td className="border border-gray-200 px-2 py-2">
                                {product.stock}
                            </td>

                            <td className="border border-gray-200 px-2 py-2 space-x-3">
                                <Link to={`/admin/product/edit/${product._id}`}
                                    className="text-blue-500 hover:underline"
                                >
                                    Edit
                                </Link>

                                <button
                                    onClick={() =>
                                        deleteProduct(product._id)
                                    }
                                    className="text-red-500 hover:underline"
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
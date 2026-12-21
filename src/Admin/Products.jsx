
import { useState } from "react";
import { motion , AnimatePresence} from "framer-motion";
import {
    FaPlus,
    FaEdit,
    FaTrash,
    FaBoxOpen,
    FaTimes,
    FaSave,
} from "react-icons/fa";


function Products({ products, setProducts }) {
    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [productToDelete, setProductToDelete] = useState(null);


    const initialForm = {
        title: "",
        price: "",
        rating: "",
        image: "",
        category: "electronics",
    };

    const [formData, setFormData] = useState(initialForm);

    // Open Add Form
    function handleAdd() {
        setEditingId(null);
        setFormData(initialForm);
        setShowForm(true);
    }

    // Open Edit Form
    function handleEdit(product) {
        setEditingId(product.id);

        setFormData({
            title: product.title,
            price: product.price,
            rating: product.rating,
            image: product.image,
            category: product.category,
        });

        setShowForm(true);
    }

    // Handle Input Changes
    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    // Save Product
    function handleSubmit(e) {
        e.preventDefault();

        const productData = {
            title: formData.title.trim(),
            price: Number(formData.price),
            rating: Number(formData.rating),
            image: formData.image.trim(),
            category: formData.category,
        };

        if (editingId !== null) {
            setProducts((prev) =>
                prev.map((product) =>
                    product.id === editingId
                        ? { ...product, ...productData }
                        : product
                )
            );
        } else {
            const newProduct = {
                id: Date.now(),
                ...productData,
            };

            setProducts((prev) => [...prev, newProduct]);
        }

        setShowForm(false);
        setEditingId(null);
        setFormData(initialForm);
    }

    // Delete Product
    function confirmDelete(product) {
        setProductToDelete(product);
        setShowDeleteModal(true);
    }

    function handleDelete() {
        setProducts((prev) =>
            prev.filter((item) => item.id !== productToDelete.id)
        );

        setShowDeleteModal(false);
        setProductToDelete(null);
    }

    return (
        <div className="min-h-screen bg-[#F8F9FF] p-4 dark:bg-[#080D1B] sm:p-6 lg:p-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                            Products Management
                        </h1>

                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            Manage your store products here.
                        </p>
                    </div>

                    <button
                        onClick={handleAdd}
                        className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:scale-105"
                    >
                        <FaPlus />
                        Add Product
                    </button>

                </div>

                {/* Products Count */}
                <div className="mb-6 flex items-center gap-4 rounded-2xl border border-violet-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-[#1E293B]">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                        <FaBoxOpen size={22} />
                    </div>

                    <div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Total Products
                        </p>

                        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                            {products.length}
                        </h2>
                    </div>

                </div>

                {/* Products Table */}
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-[#1E293B]">

                    <table className="w-full min-w-[750px] text-left">

                        <thead className="bg-violet-50 dark:bg-slate-800">
                            <tr className="text-xs uppercase tracking-wider text-slate-600 dark:text-slate-300">
                                <th className="p-4">Product</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price</th>
                                <th className="p-4">Rating</th>
                                <th className="p-4 text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-t border-slate-100 transition hover:bg-violet-50/50 dark:border-slate-700 dark:hover:bg-slate-800/50"
                                >
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="h-12 w-12 rounded-xl bg-slate-100 object-contain dark:bg-slate-700"
                                            />

                                            <span className="font-semibold text-slate-800 dark:text-white">
                                                {product.title}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="p-4">
                                        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-900/40 dark:text-violet-300">
                                            {product.category}
                                        </span>
                                    </td>

                                    <td className="p-4 font-bold text-slate-800 dark:text-white">
                                        ${product.price}
                                    </td>

                                    <td className="p-4 text-amber-500">
                                        ⭐ {product.rating}
                                    </td>

                                    <td className="p-4">
                                        <div className="flex justify-center gap-2">

                                            <button
                                                onClick={() => handleEdit(product)}
                                                title="Edit Product"
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600 transition hover:bg-blue-600 hover:text-white dark:bg-blue-900/30"
                                            >
                                                <FaEdit />
                                            </button>

                                            <button
                                                onClick={() => confirmDelete(product)}
                                                title="Delete Product"
                                                className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-100 text-red-600 transition hover:bg-red-600 hover:text-white dark:bg-red-900/30"
                                            >
                                                <FaTrash />
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>

                    {products.length === 0 && (
                        <p className="py-12 text-center text-slate-500 dark:text-slate-400">
                            No products available.
                        </p>
                    )}

                </div>

                {/* Add / Edit Modal */}
                {showForm && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#1E293B]"
                        >

                            <div className="mb-6 flex items-center justify-between">

                                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                                    {editingId !== null ? "Edit Product" : "Add New Product"}
                                </h2>

                                <button
                                    onClick={() => setShowForm(false)}
                                    className="text-slate-400 transition hover:text-red-500"
                                >
                                    <FaTimes size={20} />
                                </button>

                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">

                                {/* Product Title */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Product Name
                                    </label>

                                    <input
                                        type="text"
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        required
                                        placeholder="Enter product name"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Price ($)
                                    </label>

                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        min="0"
                                        step="0.01"
                                        required
                                        placeholder="Enter price"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>

                                {/* Rating */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Rating
                                    </label>

                                    <input
                                        type="number"
                                        name="rating"
                                        value={formData.rating}
                                        onChange={handleChange}
                                        min="0"
                                        max="5"
                                        step="0.1"
                                        required
                                        placeholder="Example: 4.8"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>

                                {/* Image */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Image URL
                                    </label>

                                    <input
                                        type="text"
                                        name="image"
                                        value={formData.image}
                                        onChange={handleChange}
                                        required
                                        placeholder="/product.png"
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    />
                                </div>

                                {/* Category */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                                        Category
                                    </label>

                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-800 outline-none focus:border-violet-500 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option value="electronics">Electronics</option>
                                        <option value="kidsWear">Kids Wear</option>
                                        <option value="menWear">Men Wear</option>
                                    </select>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3 font-bold text-white shadow-lg transition hover:opacity-90"
                                >
                                    <FaSave />
                                    {editingId !== null ? "Save Changes" : "Add Product"}
                                </button>

                            </form>

                        </motion.div>

                    </div>
                )}

            </div>
            <AnimatePresence>
                {showDeleteModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.8, opacity: 0, y: 30 }}
                            transition={{ duration: 0.25 }}
                            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-gray-800"
                        >
                            <div className="mb-4 flex justify-center">
                                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl dark:bg-red-900/30">
                                    ⚠️
                                </div>
                            </div>

                            <h2 className="mb-2 text-center text-xl font-bold text-gray-800 dark:text-white">
                                Delete Product?
                            </h2>

                            <p className="mb-6 text-center text-gray-500 dark:text-gray-300">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-red-500">
                                    {productToDelete?.title}
                                </span>
                                ? This action cannot be undone.
                            </p>

                            <div className="flex justify-center gap-3">
                                <button
                                    onClick={() => {
                                        setShowDeleteModal(false);
                                        setProductToDelete(null);
                                    }}
                                    className="rounded-lg bg-gray-200 px-5 py-2 font-semibold text-gray-700 transition hover:bg-gray-300 dark:bg-gray-700 dark:text-white"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    className="rounded-lg bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
                                >
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>

    );
}

export default Products;

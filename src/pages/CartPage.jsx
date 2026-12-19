
import { motion, AnimatePresence } from "framer-motion";
import {
    FaTrash,
    FaShoppingCart,
    FaPlus,
    FaMinus,
    FaArrowLeft,
    FaShieldAlt
} from "react-icons/fa";
import { Link } from "react-router-dom";

function CartPage({ cart, setCart }) {

    // Increase Quantity
    function increaseQuantity(id) {
        setCart(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    // Decrease Quantity
    function decreaseQuantity(id) {
        setCart(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: Math.max(1, item.quantity - 1)
                    }
                    : item
            )
        );
    }

    // Remove Product
    function removeProduct(id) {
        setCart(prev =>
            prev.filter(item => item.id !== id)
        );
    }

    // Calculate Total Price
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    // Total Products
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-[#F8F9FF] px-4 py-10 dark:bg-[#080D1B] sm:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Page Heading */}
                <div className="mb-8">
                    <p className="mb-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
                        YOUR SHOPPING BAG
                    </p>

                    <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
                        Shopping Cart
                    </h1>

                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                        You have {totalItems} items in your cart.
                    </p>
                </div>

                {cart.length === 0 ? (

                    /* Empty Cart */
                    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white px-5 text-center shadow-sm dark:border-slate-800 dark:bg-[#111827]">

                        <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-violet-100 dark:bg-violet-900/30">
                            <FaShoppingCart className="text-4xl text-violet-600 dark:text-violet-400" />
                        </div>

                        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                            Your Cart is Empty!
                        </h2>

                        <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                            Looks like you haven't added anything to your cart yet.
                            Explore our products and find something you love.
                        </p>

                        <Link
                            to="/"
                            className="mt-7 flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:scale-105"
                        >
                            <FaArrowLeft size={12} />
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="grid gap-7 lg:grid-cols-3">

                        {/* Products Section */}
                        <div className="space-y-4 lg:col-span-2">

                            <AnimatePresence>
                                {cart.map(item => (

                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -30 }}
                                        transition={{ duration: 0.3 }}
                                        className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-[#1E293B] sm:flex-row sm:items-center"
                                    >

                                        {/* Product Image */}
                                        <div className="flex h-28 w-full shrink-0 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800 sm:h-28 sm:w-28">
                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                className="h-24 w-full object-contain"
                                            />
                                        </div>

                                        {/* Product Info */}
                                        <div className="min-w-0 flex-1">

                                            <h2 className="truncate text-base font-bold text-slate-800 dark:text-white">
                                                {item.title}
                                            </h2>

                                            <p className="mt-2 text-sm font-semibold text-violet-600 dark:text-violet-400">
                                                ${item.price}
                                            </p>

                                            {/* Quantity Controls */}
                                            <div className="mt-4 flex items-center gap-3">

                                                <button
                                                    onClick={() => decreaseQuantity(item.id)}
                                                    disabled={item.quantity <= 1}
                                                    aria-label="Decrease quantity"
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-slate-700 dark:text-white dark:hover:bg-violet-900"
                                                >
                                                    <FaMinus size={10} />
                                                </button>

                                                <span className="min-w-5 text-center font-bold text-slate-800 dark:text-white">
                                                    {item.quantity}
                                                </span>

                                                <button
                                                    onClick={() => increaseQuantity(item.id)}
                                                    aria-label="Increase quantity"
                                                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-700 transition hover:bg-violet-100 dark:bg-slate-700 dark:text-white dark:hover:bg-violet-900"
                                                >
                                                    <FaPlus size={10} />
                                                </button>

                                            </div>

                                        </div>

                                        {/* Price and Remove */}
                                        <div className="flex items-center justify-between border-t border-slate-100 pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">

                                            <p className="text-lg font-extrabold text-slate-800 dark:text-white">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </p>

                                            <button
                                                onClick={() => removeProduct(item.id)}
                                                className="mt-2 flex items-center gap-2 text-xs font-semibold text-red-500 transition hover:text-red-700"
                                            >
                                                <FaTrash size={11} />
                                                Remove
                                            </button>

                                        </div>

                                    </motion.div>

                                ))}
                            </AnimatePresence>

                            {/* Continue Shopping */}
                            <Link
                                to="/"
                                className="inline-flex items-center gap-2 pt-3 text-sm font-semibold text-violet-600 transition hover:text-violet-800 dark:text-violet-400"
                            >
                                <FaArrowLeft size={12} />
                                Continue Shopping
                            </Link>

                        </div>

                        {/* Order Summary */}
                        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#1E293B]">

                            <h2 className="mb-6 text-xl font-extrabold text-slate-800 dark:text-white">
                                Order Summary
                            </h2>

                            <div className="space-y-4">

                                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-300">
                                    <span>Products</span>
                                    <span className="font-semibold text-slate-800 dark:text-white">
                                        {totalItems}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-300">
                                    <span>Subtotal</span>
                                    <span className="font-semibold text-slate-800 dark:text-white">
                                        ${totalPrice.toFixed(2)}
                                    </span>
                                </div>

                                <div className="flex justify-between text-sm text-slate-500 dark:text-slate-300">
                                    <span>Shipping</span>
                                    <span className="font-semibold text-emerald-500">
                                        Free
                                    </span>
                                </div>

                                <div className="border-t border-dashed border-slate-200 pt-4 dark:border-slate-600">

                                    <div className="flex justify-between">
                                        <span className="font-bold text-slate-800 dark:text-white">
                                            Total
                                        </span>

                                        <span className="text-xl font-extrabold text-violet-600 dark:text-violet-400">
                                            ${totalPrice.toFixed(2)}
                                        </span>
                                    </div>

                                </div>

                            </div>

                            <button
                                disabled={cart.length === 0}
                                className="mt-7 w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:scale-[1.02] hover:shadow-violet-500/30 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Proceed to Checkout
                            </button>

                            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">
                                <FaShieldAlt className="text-emerald-500" />
                                Secure Checkout
                            </div>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
}

export default CartPage;

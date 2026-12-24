
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FaStar,
    FaShoppingCart,
    FaArrowLeft,
    FaCheckCircle,
    FaTruck,
    FaShieldAlt
} from "react-icons/fa";

import { products } from "../data/products";

function DetailsOffSearched({ handleCart , isLogin , products }) {

    const { id } = useParams();

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {
        return (
            <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F8F9FF] px-5 dark:bg-[#080D1B]">
                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white">
                    Product Not Found!
                </h1>

                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                    Sorry, this product does not exist.
                </p>

                <Link
                    to="/"
                    className="mt-6 flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    <FaArrowLeft size={12} />
                    Back to Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8F9FF] px-4 py-12 dark:bg-[#080D1B] sm:px-8">

            <div className="mx-auto max-w-6xl">

                {/* Breadcrumb */}
                <Link
                    to="/"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-400"
                >
                    <FaArrowLeft size={12} />
                    Back to Shopping
                </Link>

                {/* Product Details Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-[#111827] dark:shadow-black/20 md:grid-cols-2"
                >

                    {/* Product Image */}
                    <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100 p-8 dark:from-violet-950/40 dark:via-slate-900 dark:to-fuchsia-950/30 sm:min-h-[480px]">

                        <span className="absolute left-6 top-6 rounded-full bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                            Featured Product
                        </span>

                        <motion.img
                            src={product.image}
                            alt={product.title}
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            whileHover={{ scale: 1.08 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10 max-h-[360px] w-full object-contain"
                        />

                        <div className="absolute bottom-8 h-12 w-2/3 rounded-full bg-violet-500/10 blur-2xl" />

                    </div>

                    {/* Product Information */}
                    <div className="flex flex-col justify-center p-6 sm:p-10">

                        <p className="text-sm font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                            {product.category}
                        </p>

                        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-slate-900 dark:text-white sm:text-4xl">
                            {product.title}
                        </h1>

                        {/* Rating */}
                        <div className="mt-5 flex items-center gap-2">

                            <div className="flex items-center gap-1 text-amber-400">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </div>

                            <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                                {product.rating}
                            </span>

                            <span className="text-xs text-slate-400">
                                Customer Rating
                            </span>

                        </div>

                        {/* Price */}
                        <div className="mt-7 border-y border-slate-100 py-6 dark:border-slate-700">

                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Price
                            </p>

                            <p className="mt-1 text-3xl font-extrabold text-violet-600 dark:text-violet-400">
                                ${product.price}
                            </p>

                        </div>

                        {/* Description */}
                        <p className="mt-6 text-sm leading-7 text-slate-500 dark:text-slate-300">
                            Discover quality and style with this amazing product.
                            Add it to your shopping cart and enjoy your shopping
                            experience with Shopsy.
                        </p>

                        {/* Features */}
                        <div className="mt-6 space-y-4">

                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <FaCheckCircle className="text-emerald-500" />
                                Quality Product
                            </div>

                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <FaTruck className="text-violet-500" />
                                Fast Delivery
                            </div>

                            <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                                <FaShieldAlt className="text-violet-500" />
                                Secure Shopping
                            </div>

                        </div>

                        {/* Add To Cart */}
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => { if (isLogin) { handleCart(product); } else { navigate("/login"); } }}
                            className="mt-9 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 font-bold text-white shadow-lg shadow-violet-500/20 transition hover:shadow-violet-500/40"
                        >
                            <FaShoppingCart />
                            Add To Cart
                        </motion.button>

                    </div>

                </motion.div>

            </div>

        </div>
    );
}

export default DetailsOffSearched;

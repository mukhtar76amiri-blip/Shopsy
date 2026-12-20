
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart, FaLaptop, FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { useNavigate } from "react-router-dom";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        },
    },
};

function Electronics({ handleCart, isLogin }) {
    const navigate = useNavigate();
    const electronics = products.filter(
        product => product.category === "electronics"
    );

    return (
        <section className="min-h-screen bg-[#F8F9FF] px-4 py-12 dark:bg-[#080D1B] sm:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-12 text-center">

                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block rounded-full bg-violet-100 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-700 dark:bg-violet-900/30 dark:text-violet-300"
                    >
                        Our Collection
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mt-5 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl"
                    >
                        Explore <span className="text-violet-600 dark:text-violet-400">Electronics</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400"
                    >
                        Discover the latest technology and premium electronic
                        products at amazing prices.
                    </motion.p>

                    <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />

                </div>

                {/* Products Count */}
                <div className="mb-7 flex items-center justify-between">

                    <div>
                        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
                            Electronics Collection
                        </h2>

                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            {electronics.length} products available
                        </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400">
                        <FaLaptop size={18} />
                    </div>

                </div>

                {/* Products Grid */}
                {electronics.length > 0 ? (

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 xl:grid-cols-5"
                    >

                        {electronics.map((product) => (

                            <motion.div
                                key={product.id}
                                variants={cardVariants}
                                whileHover={{ y: -7 }}
                                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/10 dark:border-slate-700 dark:bg-[#1E293B] dark:hover:border-violet-500"
                            >

                                {/* Product Image */}
                                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-slate-50 p-4 dark:bg-slate-800 sm:h-44">

                                    <span className="absolute left-3 top-3 z-10 rounded-full bg-violet-600 px-2.5 py-1 text-[9px] font-bold text-white">
                                        Electronics
                                    </span>

                                    <motion.img
                                        src={product.image}
                                        alt={product.title}
                                        whileHover={{ scale: 1.12 }}
                                        transition={{ duration: 0.4 }}
                                        className="h-full w-full object-contain"
                                    />

                                </div>

                                {/* Product Details */}
                                <div className="p-3 sm:p-4">

                                    <h2 className="truncate text-sm font-bold text-slate-800 dark:text-white sm:text-base">
                                        {product.title}
                                    </h2>

                                    {/* Rating */}
                                    <div className="mt-2 flex items-center gap-1">

                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <FaStar
                                                key={star}
                                                className={`text-[10px] ${star <= Math.round(product.rating)
                                                        ? "text-amber-400"
                                                        : "text-slate-300 dark:text-slate-600"
                                                    }`}
                                            />
                                        ))}

                                        <span className="ml-1 text-[10px] text-slate-500 dark:text-slate-400">
                                            ({product.rating})
                                        </span>

                                    </div>

                                    {/* Price */}
                                    <div className="mt-3 flex items-center justify-between gap-1">

                                        <span className="text-base font-extrabold text-violet-600 dark:text-violet-400 sm:text-lg">
                                            ${product.price}
                                        </span>

                                        <span className="text-[9px] font-semibold text-emerald-500 sm:text-[10px]">
                                            In Stock
                                        </span>

                                    </div>

                                    {/* Order Button */}
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => { if (isLogin) { handleCart(product); } else { navigate("/login"); } }}
                                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-2.5 text-xs font-bold text-white shadow-md shadow-violet-500/20 transition hover:shadow-violet-500/40 sm:text-sm"
                                    >
                                        <FaShoppingCart size={12} />
                                        Order Now
                                    </motion.button>

                                </div>

                            </motion.div>

                        ))}

                    </motion.div>

                ) : (

                    /* Empty Products */
                    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white text-center dark:border-slate-800 dark:bg-[#1E293B]">

                        <FaLaptop className="text-5xl text-violet-400" />

                        <h2 className="mt-5 text-xl font-bold text-slate-800 dark:text-white">
                            No Electronics Found
                        </h2>

                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                            There are currently no products in this category.
                        </p>

                        <Link
                            to="/"
                            className="mt-5 flex items-center gap-2 rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
                        >
                            Explore Products
                            <FaArrowRight size={12} />
                        </Link>

                    </div>

                )}

            </div>

        </section>
    );
}

export default Electronics;

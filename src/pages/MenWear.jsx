
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { products } from "../data/products";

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
        y: 40,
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

function MenWear({handleCart}) {
    const menWear = products.filter(product => product.category == 'menWear')
    return (
        <section className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-5 md:px-10">

            {/* Heading */}
            <div className="max-w-6xl mx-auto text-center mb-10">

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-orange-500 font-semibold uppercase tracking-widest text-sm"
                >
                    Modern & Stylish
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-2xl font-bold md:text-2xl text-gray-800 dark:text-white mt-3"
                >
                    Men Wear Collection
                </motion.h1>

                <p className="text-gray-500 dark:text-gray-400 text-sm mt-3">
                    Discover the latest fashion and stylish outfits for men.
                </p>

            </div>

            {/* Products Grid */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
            >

                {menWear.map((item) => (
                    <motion.div
                        key={item.id}
                        variants={cardVariants}
                        whileHover={{ y: -7 }}
                        className="bg-white dark:bg-gray-800 shadow-md hover:shadow-xl rounded-xl overflow-hidden transition-shadow duration-300"
                    >

                        {/* Product Image */}
                        <div className="h-36 sm:h-40 bg-gray-100 dark:bg-gray-700 p-3 overflow-hidden">

                            <motion.img
                                src={item.image}
                                alt={item.title}
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.3 }}
                                className="w-full h-full object-contain"
                            />

                        </div>

                        {/* Product Details */}
                        <div className="p-3 space-y-2">

                            <h2 className="text-sm font-bold text-gray-800 dark:text-white truncate">
                                {item.title}
                            </h2>

                            {/* Rating */}
                            <div className="flex items-center gap-1">

                                <div className="flex text-yellow-400 text-xs">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FaStar key={star} />
                                    ))}
                                </div>

                                <span className="text-xs text-gray-500 dark:text-gray-300">
                                    {item.rating}
                                </span>

                            </div>

                            {/* Price */}
                            <p className="text-lg font-bold text-orange-500">
                                ${item.price}
                            </p>

                            {/* Order Button */}
                            <motion.button
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => handleCart(item)}
                                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors duration-300"
                            >
                                <FaShoppingCart />
                                Order Now
                            </motion.button>

                        </div>

                    </motion.div>
                ))}

            </motion.div>

        </section>
    );
}

export default MenWear;


import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";

function Card({ item }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
            }}
            whileHover={{ y: -7, scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="w-48 sm:w-52 bg-blue-100 dark:bg-gray-800 shadow-md hover:shadow-xl rounded-xl overflow-hidden dark:text-white transition-shadow duration-300"
        >

            {/* Product Image */}
            <div className="h-36 bg-white dark:bg-gray-700 overflow-hidden p-3">
                <motion.img
                    src={item.Image}
                    alt={item.title}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-full object-contain"
                />
            </div>

            {/* Product Details */}
            <div className="p-3 space-y-2">

                <h2 className="text-sm font-bold truncate">
                    {item.title}
                </h2>

                <p className="text-xs text-gray-600 dark:text-gray-300">
                    {item.color}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1">
                    <div className="flex text-yellow-400 text-xs">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} />
                        ))}
                    </div>
                    <span className="text-xs text-gray-600 dark:text-gray-300">
                        {item.star}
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
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                    onClick={() => alert(`You ordered ${item.title}`)}
                >
                    <FaShoppingCart />
                    Order Now
                </motion.button>

            </div>
        </motion.div>
    );
}

export default Card;


import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";

function Card({ item }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
            }}
            whileHover={{
                y: -8,
                scale: 1.03
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-48 sm:w-52 bg-white dark:bg-[#1E293B] border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl hover:shadow-violet-500/10 rounded-2xl overflow-hidden dark:text-white transition-all duration-300"
        >

            {/* Product Image */}
            <div className="relative h-40 bg-slate-50 dark:bg-[#263449] overflow-hidden p-4">

                <motion.img
                    src={item.Image}
                    alt={item.title}
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.4 }}
                    className="h-full w-full object-contain"
                />

                <span className="absolute top-3 left-3 bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-[10px] font-bold px-3 py-1 rounded-full">
                    Popular
                </span>

            </div>

            {/* Product Details */}
            <div className="p-4 space-y-3">

                <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {item.title}
                    </h2>

                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Color: {item.color}
                    </p>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">

                    <div className="flex items-center text-amber-400 text-xs gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <FaStar key={star} />
                        ))}
                    </div>

                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                        {item.star || "5 Stars"}
                    </span>

                </div>

                {/* Price */}
                <div className="flex items-center justify-between">

                    <div>
                        <p className="text-[10px] text-slate-400">
                            Price
                        </p>

                        <p className="text-lg font-extrabold text-violet-600 dark:text-violet-400">
                            ${item.price}
                        </p>
                    </div>

                </div>

                {/* Order Button */}
                <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => alert(`You ordered ${item.title}`)}
                    className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-500 hover:from-violet-700 hover:to-fuchsia-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-violet-500/20 transition-all duration-300"
                >
                    <FaShoppingCart />
                    Order Now
                </motion.button>

            </div>

        </motion.div>
    );
}

export default Card;

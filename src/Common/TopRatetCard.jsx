
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";

function TopRatedCard({ item }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            whileHover={{ y: -8 }}
            className="group relative w-60 min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-md transition-all duration-300 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-500/15 dark:border-slate-700 dark:bg-[#1E293B]"
        >
            {/* Product Image */}
            <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-800">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-100/70 to-fuchsia-100/40 dark:from-violet-900/20 dark:to-fuchsia-900/20" />

                <motion.img
                    src={item.Image}
                    alt={item.title}
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.4 }}
                    className="relative z-10 h-32 w-full object-contain"
                />

                <span className="absolute left-2 top-2 z-20 rounded-full bg-violet-600 px-3 py-1 text-[10px] font-semibold text-white">
                    Top Rated
                </span>
            </div>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-1">
                <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar key={star} size={12} />
                    ))}
                </div>

                <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.star}
                </span>
            </div>

            {/* Product Details */}
            <h2 className="mt-2 line-clamp-1 text-base font-bold text-slate-800 dark:text-white">
                {item.title}
            </h2>

            <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-5 text-slate-500 dark:text-slate-300">
                {item.description}
            </p>

            {/* Order Button */}
            <button className="mt-4 flex h-9 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-xs font-semibold text-white shadow-md shadow-violet-500/20 transition-all duration-300 hover:from-violet-700 hover:to-fuchsia-700 active:scale-95">
                <FaShoppingCart size={12} />
                {item.button}
            </button>
        </motion.div>
    );
}

export default TopRatedCard;

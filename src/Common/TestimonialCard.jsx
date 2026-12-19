
import { motion } from "framer-motion";
import { FaStar, FaQuoteRight } from "react-icons/fa";

function TestimonialCard({ item }) {
    return (
        <motion.div
            whileHover={{ y: -7 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative w-full min-h-[280px] bg-white dark:bg-[#1E293B] border border-slate-100 dark:border-slate-700 rounded-3xl p-6 shadow-md hover:shadow-xl hover:shadow-violet-500/10 transition-shadow duration-300 overflow-hidden"
        >

            {/* Decorative Quote */}
            <FaQuoteRight className="absolute top-6 right-6 text-5xl text-violet-100 dark:text-violet-500/20" />

            {/* Profile Image */}
            <div className="relative w-20 h-20 rounded-full p-1 bg-gradient-to-br from-violet-500 to-fuchsia-500 mb-5">

                <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-slate-700">

                    {item.image ? (
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-3xl font-bold text-violet-600 dark:text-violet-300">
                            {item.name.charAt(0)}
                        </div>
                    )}

                </div>

            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-amber-400 text-sm mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                    <FaStar key={star} />
                ))}
            </div>

            {/* Description */}
            <p className="relative z-10 text-sm leading-7 text-slate-600 dark:text-gray-300">
                {item.description}
            </p>

            {/* Divider */}
            <div className="w-full h-px bg-slate-100 dark:bg-slate-700 my-4" />

            {/* Customer Name */}
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {item.name}
            </h2>

            <p className="text-xs text-violet-600 dark:text-violet-400 mt-1 font-medium">
                Verified Customer
            </p>

            {/* Bottom Decoration */}
            <div className="absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-violet-500/5 dark:bg-violet-400/5" />

        </motion.div>
    );
}

export default TestimonialCard;

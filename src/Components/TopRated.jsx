
import TopRatedCard from "../Common/TopRatetCard";
import { motion } from "framer-motion";

function TopRated() {
    const topRatedInfo = [
        {
            id: 1,
            Image: "/top.png",
            star: "⭐⭐⭐⭐",
            title: "Casual Wear",
            description: "Discover stylish casual wear with a modern and comfortable design.",
            button: "Order Now"
        },
        {
            id: 2,
            Image: "/top2.png",
            star: "⭐⭐⭐⭐",
            title: "Printed Shirt",
            description: "Upgrade your style with our premium printed shirt collection.",
            button: "Order Now"
        },
        {
            id: 3,
            Image: "/top3.png",
            star: "⭐⭐⭐⭐",
            title: "Women Shirt",
            description: "Explore elegant shirts designed for comfort and everyday fashion.",
            button: "Order Now"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3
            }
        }
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50,
            scale: 0.95
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <section className="w-full py-16 px-4 sm:px-6 lg:px-10 bg-white dark:bg-[#080D1B] transition-colors duration-500">

            <div className="max-w-[1400px] mx-auto">

                {/* Section Heading */}
                <div className="flex flex-col items-center text-center gap-3 mb-12">

                    <p className="text-violet-600 dark:text-violet-400 text-sm uppercase font-bold tracking-widest">
                        Trending Products
                    </p>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Top Rated Products
                    </h1>

                    <p className="max-w-2xl text-sm text-slate-500 dark:text-gray-300 leading-7">
                        Explore our highest-rated products, carefully selected
                        to bring you the best quality and modern style.
                    </p>

                    <div className="w-20 h-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 mt-1" />

                </div>

                {/* Product Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center gap-8 lg:gap-10"
                >

                    {topRatedInfo.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            className="w-full max-w-[350px] flex justify-center"
                        >
                            <TopRatedCard item={item} />
                        </motion.div>
                    ))}

                </motion.div>

            </div>

        </section>
    );
}

export default TopRated;

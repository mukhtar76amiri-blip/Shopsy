
import Card from "../Common/card";
import { motion } from "framer-motion";

function TopSelling() {
    const topProductsInfo = [
        {
            id: 1,
            Image: "/women-t (1).png",
            title: "Women T-Shirt",
            color: "Broun",
            star: "⭐⭐⭐⭐",
            price: "23"
        },
        {
            id: 2,
            Image: "/kids waer.png",
            title: "Kids wear",
            color: "Black",
            price: "70"
        },
        {
            id: 3,
            Image: "/t-shirt.png",
            title: "Printed T-Shirt",
            color: "Yellow",
            price: "44"
        },
        {
            id: 4,
            Image: "/ft-shirt.png",
            title: "Fashion T-Shirt",
            color: "Sky Blue",
            price: "56"
        }
    ];

    const imageVariants = {
        hidden: {
            opacity: 0
        },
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
        <section className="w-full py-12 px-4 sm:px-6 lg:px-10 bg-slate-50 dark:bg-[#080D1B] transition-colors duration-500">

            <div className="max-w-[1600px] mx-auto">

                {/* Section Heading */}
                <div className="flex items-center flex-col text-center gap-3 mb-10">

                    <p className="text-violet-600 dark:text-violet-400 font-bold">
                        Top Selling Products For You
                    </p>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Top Selling Products
                    </h1>

                    <p className="text-slate-500 dark:text-gray-300">
                        Discover our most popular products for you.
                    </p>

                    <div className="w-20 h-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />

                </div>

                {/* Products */}
                <motion.div
                    variants={imageVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="w-full"
                >

                    <div className="w-full grid grid-cols-2 lg:grid-cols-4 justify-items-center gap-2">

                        {topProductsInfo.map((item) => (

                            <motion.div
                                key={item.id}
                                variants={cardVariants}
                                className="w-full max-w-[280px] flex justify-center"
                            >
                                <Card item={item} />
                            </motion.div>

                        ))}

                    </div>

                    {/* View All Button */}
                    <div className="flex justify-center">

                        <motion.button
                            variants={cardVariants}
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-10 px-9 py-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white font-bold shadow-lg shadow-violet-500/25"
                        >
                            View All Products →
                        </motion.button>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}

export default TopSelling;

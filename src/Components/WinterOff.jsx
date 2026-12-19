
import { motion } from "framer-motion";
import { CiLock } from "react-icons/ci";
import { FaTruck, FaWallet, FaGift } from "react-icons/fa";

function WinterOff() {
    const futureInfo = [
        {
            id: 1,
            title: "Quality Products",
            icon: <CiLock />,
            color: "from-violet-500 to-purple-600"
        },
        {
            id: 2,
            title: "Fast Delivery",
            icon: <FaTruck />,
            color: "from-amber-400 to-orange-500"
        },
        {
            id: 3,
            title: "Easy Payment",
            icon: <FaWallet />,
            color: "from-emerald-400 to-green-600"
        },
        {
            id: 4,
            title: "Special Offers",
            icon: <FaGift />,
            color: "from-pink-400 to-rose-500"
        }
    ];

    const imageVariants = {
        hidden: {
            opacity: 0,
            scale: 0.85,
            x: -50
        },
        visible: {
            opacity: 1,
            scale: 1,
            x: 0,
            transition: {
                duration: 1,
                ease: "easeOut"
            }
        }
    };

    const textVariants = {
        hidden: {
            opacity: 0,
            y: 40
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                delay: 0.3,
                ease: "easeOut"
            }
        }
    };

    const iconVariants = {
        hidden: {
            opacity: 0,
            y: 25
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: "easeOut"
            }
        }
    };

    return (
        <section className="w-full py-16 px-4 sm:px-6 lg:px-10 bg-slate-50 dark:bg-[#080D1B] transition-colors duration-500">

            <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-20">

                {/* Winter Image */}
                <motion.div
                    variants={imageVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    className="w-full md:w-1/2 flex justify-center"
                >
                    <div className="relative w-full max-w-[480px]">

                        <div className="absolute -inset-3 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-[30px] blur-xl opacity-15" />

                        <motion.img
                            src="/WinterOff.jpg"
                            alt="Winter Sale"
                            whileHover={{ scale: 1.03 }}
                            transition={{ duration: 0.4 }}
                            className="relative w-full h-[300px] sm:h-[380px] object-cover rounded-[25px] shadow-2xl border-4 border-white dark:border-slate-700"
                        />

                        <div className="absolute top-5 left-5 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white px-5 py-3 rounded-2xl shadow-lg">
                            <p className="text-2xl font-extrabold">50%</p>
                            <p className="text-xs font-semibold">OFF</p>
                        </div>

                    </div>
                </motion.div>

                {/* Content */}
                <div className="w-full md:w-1/2 space-y-6">

                    {/* Title and Description */}
                    <motion.div
                        variants={textVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                    >

                        <p className="text-violet-600 dark:text-violet-400 font-bold text-sm uppercase tracking-widest mb-3">
                            Limited Time Offer
                        </p>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
                            Winter Sale Up to{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-fuchsia-500">
                                50% Off
                            </span>
                        </h2>

                        <p className="text-slate-500 dark:text-gray-300 text-sm leading-7 mt-5">
                            Discover amazing winter deals with up to 50% off
                            on your favorite products. Enjoy premium quality,
                            fast delivery, and exclusive offers while shopping
                            your favorite styles this season!
                        </p>

                    </motion.div>

                    {/* Features */}
                    <motion.div
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    delayChildren: 0.5,
                                    staggerChildren: 0.2
                                }
                            }
                        }}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >

                        {futureInfo.map((item) => (

                            <motion.div
                                key={item.id}
                                variants={iconVariants}
                                whileHover={{ y: -5, scale: 1.02 }}
                                className="flex items-center gap-3 p-4 bg-white dark:bg-[#1E293B] rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-violet-500/10 transition-shadow duration-300"
                            >

                                <div className={`w-11 h-11 shrink-0 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white text-xl shadow-md`}>
                                    {item.icon}
                                </div>

                                <p className="text-sm font-bold text-slate-800 dark:text-white">
                                    {item.title}
                                </p>

                            </motion.div>

                        ))}

                    </motion.div>

                </div>

            </div>

        </section>
    );
}

export default WinterOff;


import { motion } from "framer-motion";
import { CiLock } from "react-icons/ci";
import { FaTruck, FaWallet, FaGift } from "react-icons/fa";

function WinterOff() {
    const futureInfo = [
        {
            id: 1,
            title: "Quality Products",
            icon: <CiLock />,
            color: "bg-purple-400"
        },
        {
            id: 2,
            title: "Fast Delivery",
            icon: <FaTruck />,
            color: "bg-amber-500"
        },
        {
            id: 3,
            title: "Easy Payment",
            icon: <FaWallet />,
            color: "bg-green-300"
        },
        {
            id: 4,
            title: "Special Offers",
            icon: <FaGift />,
            color: "bg-yellow-300"
        }
    ];

    // Animation for image
    const imageVariants = {
        hidden: {
            opacity: 0,
            scale: 0
        },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1.5,
                ease: "easeOut"
            }
        }
    };

    // Animation for title and description
    const textVariants = {
        hidden: {
            opacity: 0,
            y: 50
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                delay: 0.8,
                ease: "easeOut"
            }
        }
    };

    // Animation for icons
    const iconVariants = {
        hidden: {
            opacity: 0,
            y: 30
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <div className="flex flex-col md:flex-row justify-center items-center mb-4 md:mb-20 mt-20">
            {/* Image */}
            <motion.div
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{  amount: 0.3 }}
                className="md:ml-20 flex lg:justify-end lg:pr-10 lg:pl-20 items-center mb-4"
            >
                <img
                    src="/WinterOff.jpg"
                    alt="Winter Sale"
                    className="w-80 h-80 rounded-lg"
                />
            </motion.div>

            <div className="md:w-1/2 space-y-2 px-7 dark:text-white">

                {/* Text */}
                <motion.div
                    variants={textVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{  amount: 0.3 }}
                >
                    <h2 className="text-2xl font-bold">
                        Winter Sale Up to 50% Off
                    </h2>

                    <p className="text-gray-500 text-[13px] dark:text-gray-300">
                        Discover amazing winter deals with up to 50% off on your favorite products.
                        Enjoy premium quality, fast delivery, and exclusive offers while shopping your favorite styles this season!
                    </p>
                </motion.div>

                {/* Icons */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{  amount: 0.3 }}
                    variants={{
                        visible: {
                            transition: {
                                delayChildren: 1.6,
                                staggerChildren: 0.3
                            }
                        }
                    }}
                >
                    {futureInfo.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={iconVariants}
                            className="flex justify-start items-center"
                        >
                            <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-white m-2`}>
                                {item.icon}
                            </div>

                            <p className="text-[14px]">
                                {item.title}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </div>
    );
}

export default WinterOff;

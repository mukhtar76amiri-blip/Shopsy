
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";

const sliderItems = [
    {
        id: 1,
        subtitle: "Big Sale This Week",
        title: "30% Off on all Womens Wear",
        description: "Discover the latest fashion trends with our exclusive collection.",
        image: "/women.png",
        button: "Shop Now",
        color: "from-violet-500 to-fuchsia-500",
    },
    {
        id: 2,
        subtitle: "Men's Collection",
        title: "Upto 50% Off on All Men's Wear",
        description: "Discover the latest men's fashion trends with our exclusive collection.",
        image: "/men.png",
        button: "Shop Now",
        color: "from-blue-500 to-violet-600",
    },
    {
        id: 3,
        subtitle: "Special Offers",
        title: "70% Off on All Products Sale",
        description: "Enjoy incredible discounts on all your favorite products!",
        image: "/all.png",
        button: "Shop Now",
        color: "from-fuchsia-500 to-purple-600",
    },
];

function HeroSlider() {
    return (
        <div className="w-full h-[480px] md:h-[430px] lg:h-[480px] overflow-hidden rounded-3xl bg-gradient-to-br from-violet-100 via-purple-100 to-blue-100 dark:from-[#17113B] dark:via-[#151B3D] dark:to-[#101C35] transition-colors duration-500">

            <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                loop={true}
                speed={900}
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                }}
                className="w-full h-full"
            >
                {sliderItems.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="relative flex flex-col-reverse md:flex-row items-center justify-between h-full px-6 md:px-10 lg:px-14 py-6 md:py-8 gap-2 md:gap-8">

                            {/* Decorative Background */}
                            <div className="absolute w-64 h-64 md:w-96 md:h-96 bg-violet-400/20 dark:bg-violet-500/20 rounded-full blur-3xl right-0 top-0 pointer-events-none" />

                            {/* Text Content */}
                            <motion.div
                                key={item.id + "-text"}
                                initial={{ opacity: 0, x: -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="relative z-10 w-full md:w-1/2 space-y-3 md:space-y-5 text-center md:text-left"
                            >
                                <span className={`inline-block bg-gradient-to-r ${item.color} text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full shadow-lg`}>
                                    {item.subtitle}
                                </span>

                                <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
                                    {item.title}
                                </h1>

                                <p className="text-sm sm:text-base lg:text-lg text-slate-600 dark:text-slate-300 max-w-lg mx-auto md:mx-0">
                                    {item.description}
                                </p>

                                <button className={`bg-gradient-to-r ${item.color} hover:scale-105 active:scale-95 transition-all duration-300 px-7 py-3 rounded-full text-white font-bold shadow-lg shadow-violet-500/25`}>
                                    {item.button} →
                                </button>
                            </motion.div>

                            {/* Product Image */}
                            <motion.div
                                key={item.id + "-image"}
                                initial={{ opacity: 0, scale: 0.8, x: 40 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                transition={{ duration: 0.9 }}
                                className="relative z-10 w-full md:w-1/2 h-[210px] md:h-full flex justify-center items-center"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full max-h-[220px] md:max-h-[390px] w-full object-contain drop-shadow-2xl"
                                />
                            </motion.div>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

export default HeroSlider;

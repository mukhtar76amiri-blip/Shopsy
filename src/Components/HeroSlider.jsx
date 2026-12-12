
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const sliderItems = [
    {
        id: 1,
        title: "30% Off on all Womens Wear",
        description: "Discover the latest fashion trends with our exclusive collection.",
        image: "/women.png",
        button: "Order Now"
    },
    {
        id: 2,
        title: "Upto 50% Off on All Men's Wear",
        description: "Discover the latest men's fashion trends with our exclusive collection.",
        image: "/men.png",
        button: "Order Now"
    },
    {
        id: 3,
        title: "70% Off on All Products Sale",
        description: "Enjoy incredible discounts on all your favorite products!",
        image: "/all.png",
        button: "Order Now"
    },
];

function HeroSlider() {
    return (
        <div className="w-full h-155 md:h-100 bg-blue-200 shadow-md rounded-2xl dark:bg-gray-600">

            <Swiper
                modules={[Autoplay]}
                slidesPerView={1}
                loop={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                className="w-full h-full"
            >

                {sliderItems.map((item) => (
                    <SwiperSlide key={item.id}>
                        <div className="flex flex-col md:flex-row-reverse items-center h-full md:px-10  py-6 gap-10 ">
                            {/* Image */}
                            <div className="h-1/2  flex justify-center items-center  ">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-100 h-200 md:w-200 object-contain"
                                />
                            </div>
                            {/* Text Content */}
                            <div className="h-1/2 md:flex flex-col justify-center  px-5 space-y-5">
                                <h1 className="text-2xl  md:text-4xl font-bold dark:text-white">{item.title}</h1>
                                <p className="text-gray-600 dark:text-white">{item.description}</p>
                                <button className=" md:w-40 bg-yellow-400 px-6 py-3  font-semibold rounded-full text-white">{item.button}</button>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}

            </Swiper>
        </div>
    );
}

export default HeroSlider;

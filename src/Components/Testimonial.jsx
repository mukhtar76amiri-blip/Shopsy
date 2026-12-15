
import TestimonialCard from "../Common/TestimonialCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function Testimonial() {

    const TestCard = [
        {
            id: 1,
            image: "/testimonial-3.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
            name: "John Snow",
        },
        {
            id: 2,
            image: "/testimonial-2.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
            name: "Taiwan Lanster",
        },
        {
            id: 3,
            image: "/testimonial-1.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
            name: "Dinires Targaryan",
        },
        {
            id: 4,
            image: "/testimonial-4.jpg",
            description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque reiciendis inventore iste ratione ex alias quis magni at optio.",
            name: "Sansa Stark",
        },
    ];

    return (
        <div className="w-full py-15">

            {/* Heading */}
            <div className="flex flex-col items-center text-center space-y-2 px-5">

                <p className="text-orange-500 font-semibold">
                    What our customers say
                </p>

                <h1 className="text-3xl font-bold dark:text-white">
                    Testimonial
                </h1>

                <p className="text-gray-500 text-sm dark:text-gray-200">
                    Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                    Perspiciatis delectus architecto error nesciunt.
                </p>

            </div>

            {/* Main Swiper Container */}
            <div className="w-full max-w-7xl mx-auto px-6 md:px-10 my-10">

                <Swiper
                    modules={[Autoplay, Pagination]}

                    slidesPerView={1}
                    spaceBetween={25}

                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 25,
                        },

                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 35,
                        },
                    }}

                    autoplay={{
                        delay: 2000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}

                    pagination={{
                        clickable: true,
                    }}

                    loop={true}
                    speed={800}

                    className="testimonial-swiper"
                >

                    {/* Cards */}
                    {TestCard.map((item) => (
                        <SwiperSlide key={item.id}>
                            <TestimonialCard item={item} />
                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

        </div>
    );
}

export default Testimonial;

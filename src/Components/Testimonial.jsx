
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
        <section className="w-full py-16 px-4 sm:px-6 lg:px-10 bg-slate-50 dark:bg-[#080D1B] transition-colors duration-500">

            <div className="max-w-[1400px] mx-auto">

                {/* Heading */}
                <div className="flex flex-col items-center text-center gap-3 mb-12">

                    <p className="text-violet-600 dark:text-violet-400 font-bold text-sm uppercase tracking-widest">
                        What Our Customers Say
                    </p>

                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
                        Customer Testimonials
                    </h1>

                    <p className="max-w-2xl text-sm text-slate-500 dark:text-gray-300 leading-7">
                        Discover what our happy customers say about their
                        shopping experience and the quality of our products.
                    </p>

                    <div className="w-20 h-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 mt-1" />

                </div>

                {/* Swiper */}
                <div className="w-full max-w-7xl mx-auto px-2 sm:px-4">

                    <Swiper
                        modules={[Autoplay, Pagination]}

                        slidesPerView={1}
                        spaceBetween={20}

                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 25,
                            },

                            1024: {
                                slidesPerView: 3,
                                spaceBetween: 30,
                            },
                        }}

                        autoplay={{
                            delay: 2500,
                            disableOnInteraction: false,
                            pauseOnMouseEnter: true,
                        }}

                        pagination={{
                            clickable: true,
                        }}

                        loop={true}
                        speed={800}

                        className="testimonial-swiper !pb-14"
                    >

                        {TestCard.map((item) => (
                            <SwiperSlide key={item.id} className="h-auto">
                                <TestimonialCard item={item} />
                            </SwiperSlide>
                        ))}

                    </Swiper>

                </div>

            </div>

            {/* Pagination Styling */}
            <style>
                {`
                    .testimonial-swiper .swiper-pagination-bullet {
                        background: #8b5cf6;
                        opacity: 0.35;
                        width: 8px;
                        height: 8px;
                        transition: all 0.3s ease;
                    }

                    .testimonial-swiper .swiper-pagination-bullet-active {
                        opacity: 1;
                        width: 24px;
                        border-radius: 10px;
                    }
                `}
            </style>

        </section>
    );
}

export default Testimonial;

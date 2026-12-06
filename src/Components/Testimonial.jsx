import TestimonialCard from "../Common/TestimonialCard";

function Testimonial() {
    const TestCard = [
        {
            id: 1,
            image: "/testimonial-1.jpg",
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
            name: "Hamid",
        },
        {
            id: 2,
            image: "/testimonial-2.jpg",
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
            name: "Ali",
        },
        {
            id: 3,
            image: "/testimonial-3.jpg",
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
            name: "Shafiq",
        },
        {
            id: 4,
            image: "",
            description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
            name: "Mukhtar",
        },
    ]
    return (
        <div>
            <div className="flex items-center flex-col space-y-1 mt-7 px-8">
                <p className="text-amber-500 font-bold">What our Customers Say</p>
                <h1 className="text-2xl font-bold">Testimonials</h1>
                <p className="text-gray-500 text-[12px]">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
            </div>
            <div className="flex flex-row gap-6 my-20">
                {
                    TestCard.map((item) => (
                        <TestimonialCard key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}
export default Testimonial;
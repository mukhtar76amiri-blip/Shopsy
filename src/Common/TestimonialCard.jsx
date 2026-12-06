function TestimonialCard({ item }) {
    return (
        <div className="w-80 h-55 bg-gray-100 rounded-lg space-y-1">
            <img src={item.image} alt="" className="w-18 h-18 rounded-full mt-4 ml-4" />
            <p className="text-[12px] px-4 text-gray-700">{item.description}</p>
            <h1 className="ml-4 font-semibold text-xl">{item.name}</h1>
        </div>
    )
}
export default TestimonialCard;
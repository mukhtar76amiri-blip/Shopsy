function TestimonialCard({ item }) {
    return (
        <div className="relative w-full h-[250px] bg-blue-100 rounded-2xl p-7 shadow-lg dark:bg-gray-600">
            {/* Profile Image */}
            <div className="w-20 h-20 rounded-full overflow-hidden mb-5">
                {item.image ? (
                    <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full bg-amber-200 flex items-center justify-center text-3xl font-bold">
                        {item.name.charAt(0)}
                    </div>
                )}

            </div>
            {/* Description */}
            <p className="relative z-10 text-gray-600 text-[13px] dark:text-gray-100">
                {item.description}
            </p>

            {/* Name */}
            <h2 className="text-xl font-bold mt-1 text-gray-800 dark:text-white">
                {item.name}
            </h2>

        </div>

    );
}

export default TestimonialCard;

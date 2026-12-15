import TopRatedCard from "../Common/TopRatetCard";



function TopRated() {
    const topRatedInfo = [
        {
            id: 1,
            Image: "/top.png",
            star: "⭐⭐⭐⭐",
            title: "Casulal Wear",
            description: "lorem dffjldjkwfwjldsnnwfhwfhff lorem dffjldjkwfwjldsnnwfhwfhff ",
            button: "Order Now"
        },
        {
            id: 2,
            Image: "/top2.png",
            star: "⭐⭐⭐⭐",
            title: "Printed Shirt",
            description: "lorem dffjldjkwfwjldsnnwfhwfhff lorem dffjldjkwfwjldsnnwfhwfhff ",
            button: "Order Now"
        },
        {
            id: 3,
            Image: "/top3.png",
            star: "⭐⭐⭐⭐",
            title: "Women Shirt",
            description: "lorem dffjldjkwfwjldsnnwfhwfhff lorem dffjldjkwfwjldsnnwfhwfhff",
            button: "Order Now"
        }
    ]


    return (
        <div>
            <div className="ml-23 mt-5 space-y-2">
                <p className="text-orange-500 text-[14px] uppercase font-semibold">Trending Products</p>
                <h1 className="text-2xl font-bold dark:text-white">Top Rated Products</h1>
                <p className="text-gray-500 text-[14px] dark:text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Quos libero, obcaecati reprehenderit,
                </p>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-self-center place-content-center gap-35 md:gap-10 py-30 ">
                {
                    topRatedInfo.map((item) => (
                        <TopRatedCard key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}
export default TopRated;
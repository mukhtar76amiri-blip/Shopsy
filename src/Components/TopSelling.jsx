import Card from "../Common/card";


function TopSelling() {
    const topProductsInfo = [

        {
            id: 1,
            Image: "/women-t (1).png",
            title: "Women T-Shirt",
            color: "Broun",
            star: "⭐⭐⭐⭐"
        },
        {
            id: 2,
            Image: "/kids waer.png",
            title: "Kids wear",
            color: "Black",
            star: "⭐⭐⭐⭐"
        },
        {
            id: 3,
            Image: "/t-shirt.png",
            title: "Printed T-Shirt",
            color: "Yellow",
            star: "⭐⭐⭐⭐"
        },
        {
            id: 4,
            Image: "/ft-shirt.png",
            title: "Fashion T-Shirt",
            color: "Sky Blue",
            star: "⭐⭐⭐⭐"
        }
    ]
    return (
        <div>
            <div className="h-27 flex items-center flex-col space-y-2 mt-7 px-8">
                <p className="text-amber-500 font-bold">Top Selling Products For You</p>
                <h1 className="text-2xl font-bold">Top Selling Products</h1>
                <p className="text-gray-500">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
            </div>

            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4  justify-self-center place-content-center gap-10 py-10">
                {topProductsInfo.map((item) => (
                    <Card key={item.id} item={item} />
                ))}
                <button className="w-40 h-10 rounded-lg mt-4 justify-self-center col-span-full bg-yellow-400">
                    <span className="font-semibold text-white">View All Products</span>
                </button>
            </div>


        </div>
    )
}
export default TopSelling;
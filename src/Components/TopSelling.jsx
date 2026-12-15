import Card from "../Common/card";
import { easeOut, motion } from "framer-motion";

function TopSelling() {
    const topProductsInfo = [

        {
            id: 1,
            Image: "/women-t (1).png",
            title: "Women T-Shirt",
            color: "Broun",
            star: "⭐⭐⭐⭐",
            price:"23"
        },
        {
            id: 2,
            Image: "/kids waer.png",
            title: "Kids wear",
            color: "Black",
            price:"70"
        },
        {
            id: 3,
            Image: "/t-shirt.png",
            title: "Printed T-Shirt",
            color: "Yellow",
            price:"44"
        },
        {
            id: 4,
            Image: "/ft-shirt.png",
            title: "Fashion T-Shirt",
            color: "Sky Blue",
            price:"56"
        }
    ]
  const imageVariants = {
        hidden: {
            opacity: 0,
            y:50
        },
        visible: {
            opacity: 1,
            y:0,
            transition: {
                duration: 1.5,
                staggerChildren: 0.5
            }
        }
    };
    return (
        <div>
            <div className="h-27 flex items-center flex-col space-y-2 mt-7 px-8">
                <p className="text-orange-500 font-bold">Top Selling Products For You</p>
                <h1 className="text-2xl font-bold dark:text-white">Top Selling Products</h1>
                <p className="text-gray-500 dark:text-gray-300">Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
            </div>
            <motion.div
                variants={imageVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.3 }}

            >
                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4  justify-self-center place-content-center gap-10 py-10">
                    {topProductsInfo.map((item) => (
                        <Card key={item.id} item={item} />
                    ))}
                    <button className="w-40 h-10 rounded-lg mt-4 justify-self-center col-span-full bg-orange-500">
                        <span className="font-semibold text-white">View All Products</span>
                    </button>
                </div>

            </motion.div>
        </div>
    )
}
export default TopSelling;
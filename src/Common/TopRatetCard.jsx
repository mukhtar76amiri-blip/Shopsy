import { div } from "framer-motion/client"

function TopRatedCard({ item }) {
    return (
        <div className="relative w-60 h-60 bg-blue-100 dark:bg-gray-600 shadow-md rounded-lg flex flex-col items-center space-y-1 hover:bg-gray-800 dark:hover:bg-gray-950 duration-300 hover:text-white">
            <img src={item.Image} alt="" className="w-35 -mt-30" />
            <p>{item.star}</p>
            <h1 className="text-[17px] font-bold dark:text-white">{item.title}</h1>
            <p className="text-gray-400 text-[14px] px-4.5 dark:text-gray-100">{item.description}</p>
            <button className="w-25 h-7 bg-amber-400 text-[13px] font-semibold text-white rounded-full mt-4">{item.button}</button>
        </div>
    )
}
export default TopRatedCard;
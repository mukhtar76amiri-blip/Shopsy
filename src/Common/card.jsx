import { motion } from "framer-motion"
function Card({ item }) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 50 },
                visible: { opacity: 1, y: 0 }
            }}
            className="w-60 h-90 bg-blue-100 shadow-md rounded-xl overflow-hidden space-y-2 dark:text-white dark:bg-gray-500"
        >
            <img src={item.Image} alt={item.title} className="h-60 w-full object-contain" />
            <h2 className="text-[16px] font-bold pl-4 pt-2">{item.title}</h2>
            <p className="text-[13px] font-bold pl-4">{item.color}</p>
            <p className="pl-4">{item.star}</p>

        </motion.div>

    )
}
export default Card;
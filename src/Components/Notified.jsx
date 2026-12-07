import { motion } from "framer-motion";

function Notified() {


    const bgVariant = {
        hidden: {
            opacity: 0,
            scale: 0
        },

        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 1.5,
                ease: "easeOut"
            }

        }
    };


    return (
        <motion.div
            variants={bgVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{  amount: 0.3 }}

        >
            <div className="bg-linear-to-r from-amber-600 to-amber-300 flex flex-col justify-center items-center py-6  md:py-10 ">
                <h2 className="text-3xl font-bold text-white sm:text-1xl px-4">Get Notified About New Products</h2>
                <input type="email" placeholder="Enter Your Email" className="md:w-118 h-10 bg-white mt-6 rounded-md px-2" />
            </div>
        </motion.div>
    )
}
export default Notified;
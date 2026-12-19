
import { motion } from "framer-motion";
import HeroSlider from "./HeroSlider";

function Hero() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-8 py-5 bg-slate-50 dark:bg-[#080D1B] transition-colors duration-500">

            <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="w-full max-w-[1600px] mx-auto min-h-[300px] md:min-h-[450px] lg:min-h-[500px] flex justify-center items-center overflow-hidden rounded-3xl bg-white dark:bg-[#111A30] shadow-lg shadow-violet-500/5 dark:shadow-violet-950/20 border border-violet-100 dark:border-white/5 transition-all duration-500"
            >
                <div className="w-full h-full">
                    <HeroSlider />
                </div>
            </motion.div>

        </section>
    );
}

export default Hero;

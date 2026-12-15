
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";
import { products } from "../data/products";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function Electronics({handleCart}) {
  const electronics = products.filter(product => product.category == 'electronics')
  return (
    <section className="bg-gray-50 dark:bg-gray-950 min-h-screen py-12 px-5 md:px-10">

      {/* Heading */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-orange-500 font-semibold tracking-widest uppercase text-sm"
        >
          Our Collection
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl  md:text-2xl font-bold text-gray-800 dark:text-white mt-3"
        >
          Explore Electronics
        </motion.h1>

        <p className="text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto text-sm">
          Discover the latest technology and premium electronic products
          at amazing prices.
        </p>
      </div>

      {/* Products Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
      >
        {electronics.map((product) => (
          <motion.div
            key={product.id}
            variants={cardVariants}
            whileHover={{ y: -8 }}
            className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 group"
          >

            {/* Product Image */}
            <div className="h-36 sm:h-40 bg-gray-100 dark:bg-gray-800 overflow-hidden flex items-center justify-center p-4">
              <motion.img
                src={product.image}
                alt={product.title}
                whileHover={{ scale: 1.12 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="p-3">

              <h2 className="text-sm sm:text-base font-bold text-gray-800 dark:text-white truncate">
                {product.title}
              </h2>

              {/* Rating */}
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar
                    key={star}
                    className={`text-xs ${
                      star <= Math.round(product.rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}

                <span className="text-xs text-gray-500 ml-1">
                  ({product.rating})
                </span>
              </div>

              {/* Price */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-lg font-bold text-orange-500">
                  ${product.price}
                </span>

                <span className="text-[10px] text-green-600 font-medium">
                  In Stock
                </span>
              </div>

              {/* Order Button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="w-full mt-3 bg-orange-500 hover:bg-orange-600 text-white py-2 text-sm rounded-lg font-semibold flex items-center justify-center gap-2 transition-colors duration-300"
                onClick={() => handleCart(product)}
              >
                <FaShoppingCart />
                Order Now
              </motion.button>

            </div>
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}

export default Electronics;

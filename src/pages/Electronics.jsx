
import { motion } from "framer-motion";
import { FaStar, FaShoppingCart } from "react-icons/fa";

const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 89,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    title: "Smart Watch Series 9",
    price: 129,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    title: "Premium Camera",
    price: 499,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600",
  },
  {
    id: 4,
    title: "Modern Smartphone",
    price: 699,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600",
  },
  {
    id: 5,
    title: "Gaming Headphones",
    price: 149,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600",
  },
  {
    id: 6,
    title: "Digital Smart Watch",
    price: 199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=600",
  },
  {
    id: 7,
    title: "Professional Camera",
    price: 899,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600",
  },
  {
    id: 8,
    title: "Wireless Speaker",
    price: 79,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
];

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

function Electronics() {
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
          className="text-3xl md:text-5xl font-bold text-gray-800 dark:text-white mt-3"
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
        {products.map((product) => (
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
                onClick={() => alert(`You ordered ${product.title}`)}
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

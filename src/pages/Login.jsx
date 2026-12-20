
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaArrowRight,
} from "react-icons/fa";

function Login({ handleLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  function submitLogin(e) {
    e.preventDefault();

    if (
      email === "admin@gmail.com" &&
      password === "123456"
    ) {
      handleLogin();
      navigate("/cartPage");
    } else {
      setError("Email or Password is incorrect!");
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8F9FF] dark:bg-[#080D1B] transition-colors duration-300">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl grid md:grid-cols-2 overflow-hidden rounded-3xl shadow-xl bg-white dark:bg-[#1E293B] border border-purple-100 dark:border-gray-700"
      >

        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center items-center text-center p-10 bg-gradient-to-br from-[#6D28D9] via-[#7C3AED] to-[#A855F7] text-white relative overflow-hidden">

          <div className="absolute w-64 h-64 bg-white/10 rounded-full -top-20 -left-20 blur-2xl" />
          <div className="absolute w-72 h-72 bg-purple-300/20 rounded-full -bottom-24 -right-20 blur-2xl" />

          <div className="relative z-10">
            <h1 className="text-4xl lg:text-5xl font-bold mb-5">
              Welcome to Shopsy
            </h1>

            <p className="text-purple-100 text-lg leading-8">
              Discover amazing products and enjoy
              a better shopping experience with us.
            </p>

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="mt-10 text-8xl"
            >
              🛍️
            </motion.div>

            <p className="mt-8 text-sm text-purple-100">
              Your favorite online shopping destination
            </p>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 sm:p-12">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Welcome Back!
            </h2>

            <p className="mt-2 text-gray-500 dark:text-gray-400">
              Please login to your account
            </p>
          </div>

          <form onSubmit={submitLogin} className="space-y-6">

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your email"
                  required
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F8F9FF] dark:bg-[#0F172A] text-gray-800 dark:text-white outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900 transition duration-300"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-500" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-11 pr-12 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-[#F8F9FF] dark:bg-[#0F172A] text-gray-800 dark:text-white outline-none focus:border-[#8B5CF6] focus:ring-2 focus:ring-purple-100 dark:focus:ring-purple-900 transition duration-300"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#8B5CF6] transition"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-500"
              >
                {error}
              </motion.p>
            )}

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-gradient-to-r from-[#6D28D9] to-[#A855F7] hover:from-[#5B21B6] hover:to-[#9333EA] text-white font-semibold shadow-lg shadow-purple-500/25 transition duration-300"
            >
              Login
              <FaArrowRight />
            </motion.button>

          </form>

          <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
            Shopping made simple with{" "}
            <span className="font-bold text-[#7C3AED] dark:text-[#A78BFA]">
              Shopsy
            </span>
          </p>

        </div>
      </motion.div>
    </div>
  );
}

export default Login;

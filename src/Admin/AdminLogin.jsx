
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaLock, FaEnvelope } from "react-icons/fa";

function AdminLogin({ handleAdminLogin }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (localStorage.getItem("shopsy-admin-login") === "true") {
    return <Navigate to="/admin" replace />;
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const success = handleAdminLogin(
      email.trim().toLowerCase(),
      password.trim()
    );

    if (success) {
      setEmail("");
      setPassword("");
      navigate("/admin", { replace: true });
    } else {
      setError("Email or Password is incorrect!");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F9FF] dark:bg-[#080D1B] px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl bg-white dark:bg-[#111827] p-8 shadow-xl border border-purple-100 dark:border-gray-700"
      >
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-2xl">
            <FaLock />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Admin Login
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Sign in to your Shopsy dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 px-4 bg-gray-50 dark:bg-gray-800">
              <FaEnvelope className="text-purple-500" />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                required
                className="w-full py-3 bg-transparent outline-none text-gray-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-sm font-semibold text-gray-700 dark:text-gray-300">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-700 px-4 bg-gray-50 dark:bg-gray-800">
              <FaLock className="text-purple-500" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className="w-full py-3 bg-transparent outline-none text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-500 text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 py-3 font-bold text-white shadow-lg shadow-purple-500/20 hover:opacity-90 transition"
          >
            Login to Dashboard
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export default AdminLogin;

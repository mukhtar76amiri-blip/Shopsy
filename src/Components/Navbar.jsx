
import { FaShoppingCart } from "react-icons/fa";
import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import Search from "./Search";

function Navbar({ darkMode, toggleTheme, isLogin, handleLogout,products }) {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-violet-100/70 dark:border-white/10 bg-white/85 dark:bg-[#0B1020]/90 backdrop-blur-xl transition-colors duration-500">

            <div className="max-w-[1600px] mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-10 py-3">

                {/* Logo */}
                <NavLink to="/" className="flex items-center gap-2 group shrink-0">
                    <img
                        className="w-11 h-11 object-contain group-hover:scale-110 transition duration-300"
                        src="/logo.png"
                        alt="Shopsy logo"
                    />

                    <span className="font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
                        Shopsy
                        <span className="text-violet-600 dark:text-violet-400">.</span>
                    </span>
                </NavLink>

                {/* Right Side Actions */}
                <div className="flex items-center gap-2 sm:gap-4">

                    {/* Search */}
                    <div className="hidden sm:block">
                        <Search products={products} />
                    </div>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className="w-10 h-10 flex items-center justify-center rounded-full border border-violet-100 dark:border-white/10 bg-violet-50 dark:bg-[#1B2540] text-violet-700 dark:text-yellow-300 hover:bg-violet-100 dark:hover:bg-[#273353] hover:scale-110 active:rotate-45 transition-all duration-300"
                    >
                        {darkMode ? (
                            <IoSunnyOutline size={22} />
                        ) : (
                            <IoMoonOutline size={22} />
                        )}
                    </button>

                    {/* Shopping Cart */}
                    <NavLink
                        to="/cartPage"
                        aria-label="Shopping cart"
                        className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-110 active:scale-95 transition-all duration-300"
                    >
                        <FaShoppingCart size={18} />
                    </NavLink>

                    {/* User Icon */}
                    {isLogin ? (
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition"
                        >
                            Logout
                        </button>
                    ) : (
                        <NavLink
                            to="/login"
                            className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-[#1B2540] text-slate-700 dark:text-white"
                        >
                            <FiUser size={21} />
                        </NavLink>
                    )}

                </div>
            </div>

            {/* Mobile Search */}
            <div className="sm:hidden px-4 pb-3">
                <Search products={products} />
            </div>

        </header>
    );
}

export default Navbar;

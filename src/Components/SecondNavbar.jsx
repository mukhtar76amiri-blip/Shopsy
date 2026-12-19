
import { useState } from "react";
import { IoMenu, IoClose } from "react-icons/io5";
import { TiArrowSortedDown } from "react-icons/ti";
import { Link, NavLink } from "react-router-dom";

const navbarItems = [
    { name: "Home", path: "/" },
    { name: "Top Rated", path: "/topRated" },
    { name: "Kids Wear", path: "/kidsWear" },
    { name: "Men Wear", path: "/menWear" },
    { name: "Electronics", path: "/electronics" },
];

const dropDown = [
    "Trending Books",
    "Best Selling",
    "Authors",
];

function SecondNavbar() {
    const [openDropDown, setOpenDropDown] = useState(false);
    const [openMenu, setOpenMenu] = useState(false);

    return (
        <nav className="relative z-40 w-full bg-white/90 dark:bg-[#0B1020]/95 backdrop-blur-xl border-b border-violet-100 dark:border-white/5 transition-colors duration-500">

            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">

                {/* Desktop Navbar */}
                <ul className="hidden md:flex items-center justify-center gap-2 lg:gap-5 py-3">

                    {navbarItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) =>
                                    `px-4 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 ${
                                        isActive
                                            ? "bg-violet-600 text-white shadow-lg shadow-violet-500/25"
                                            : "text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 hover:bg-violet-50 dark:hover:bg-white/5"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}

                    {/* Dropdown */}
                    <li
                        onMouseEnter={() => setOpenDropDown(true)}
                        onMouseLeave={() => setOpenDropDown(false)}
                        className="relative"
                    >
                        <button
                            onClick={() => setOpenDropDown(prev => !prev)}
                            className={`flex items-center gap-1 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                openDropDown
                                    ? "text-violet-600 bg-violet-50 dark:text-violet-400 dark:bg-white/5"
                                    : "text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400"
                            }`}
                        >
                            Trending Items

                            <TiArrowSortedDown
                                className={`transition-transform duration-300 ${
                                    openDropDown ? "rotate-180" : ""
                                }`}
                                size={18}
                            />
                        </button>

                        {openDropDown && (
                            <div className="absolute top-full left-0 pt-3 w-48">
                                <ul className="bg-white dark:bg-[#17213A] border border-violet-100 dark:border-white/10 rounded-2xl shadow-xl shadow-violet-500/10 overflow-hidden p-2">

                                    {dropDown.map((item, index) => (
                                        <li key={item}>
                                            <button
                                                onClick={() => setOpenDropDown(false)}
                                                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-violet-500/15 hover:text-violet-600 dark:hover:text-violet-400 transition-all duration-200"
                                            >
                                                {item}
                                            </button>
                                        </li>
                                    ))}

                                </ul>
                            </div>
                        )}
                    </li>
                </ul>

                {/* Mobile Header */}
                <div className="md:hidden flex items-center justify-between py-3">

                    <span className="font-bold text-violet-700 dark:text-violet-400">
                        Explore Categories
                    </span>

                    <button
                        onClick={() => setOpenMenu(prev => !prev)}
                        aria-label="Toggle navigation menu"
                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-violet-50 dark:bg-[#1B2540] text-violet-700 dark:text-white hover:bg-violet-100 dark:hover:bg-violet-900/40 transition-all"
                    >
                        {openMenu ? (
                            <IoClose size={25} />
                        ) : (
                            <IoMenu size={25} />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Sidebar */}
            {openMenu && (
                <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#111A30] shadow-2xl border-t border-violet-100 dark:border-white/5 p-4 animate-in slide-in-from-top duration-300">

                    <ul className="flex flex-col gap-2">

                        {navbarItems.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    onClick={() => setOpenMenu(false)}
                                    className={({ isActive }) =>
                                        `block px-5 py-3 rounded-xl font-semibold transition-all ${
                                            isActive
                                                ? "bg-violet-600 text-white"
                                                : "text-slate-600 dark:text-slate-200 hover:bg-violet-50 dark:hover:bg-white/5"
                                        }`
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            </li>
                        ))}

                        <li className="border-t border-slate-100 dark:border-white/10 pt-2">

                            <button
                                onClick={() => setOpenDropDown(prev => !prev)}
                                className="w-full flex justify-between items-center px-5 py-3 font-semibold text-slate-600 dark:text-white"
                            >
                                Trending Items
                                <TiArrowSortedDown
                                    className={`transition-transform duration-300 ${
                                        openDropDown ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {openDropDown && (
                                <div className="pl-5 flex flex-col gap-1">
                                    {dropDown.map(item => (
                                        <button
                                            key={item}
                                            onClick={() => {
                                                setOpenDropDown(false);
                                                setOpenMenu(false);
                                            }}
                                            className="text-left px-5 py-3 text-sm text-slate-500 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400"
                                        >
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
}

export default SecondNavbar;

import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { IoMoonOutline } from "react-icons/io5";
import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleTheme }) {
    const [open, setOpen] = useState(false);

    function OpenSearch() {
        setOpen(!open)
    }
    return (
        <div>

            <div className="flex justify-between p-2 md:px-18 bg-blue-300 dark:bg-gray-500">
                <div className="flex items-center">
                    <NavLink to="/">
                        <img className="w-10 hover:scale-125 duration-200" src="/logo.svg" alt="logo" />
                    </NavLink>
                    <span className="font-bold text-2xl hidden md:block dark:text-white">Shopsy</span>
                </div>

                <div className="flex justify-between items-center gap-4 relative">

                    <input type="text" placeholder="Search" className="hidden w-40 hover:w-50 duration-200 md:block border-none rounded-full px-3 py-0.5 pr-10 outline-none bg-white dark:bg-gray-800 dark:placeholder-white dark:text-white" />

                    <FaSearch onClick={OpenSearch} className="absolute right-28 md:dark:text-white" />

                    {open && (<input type="text" placeholder="Search" className="md:hidden border-none  rounded-full px-3 py-0.5 pr-10 outline-none bg-white  dark:placeholder-white" />)}
                    <NavLink to="/cartPage" className="bg-orange-500  w-12 h-6  rounded-full cursor-pointer hover:scale-120 duration-200 flex items-center justify-center">
                        <span className="flex  justify-center text-white"><FaShoppingCart /></span>
                    </NavLink>

                    <button onClick={toggleTheme} className="transition duration-900 active:rotate-90">{darkMode ? <IoSunnyOutline size={22} className="dark:text-white" /> : <IoMoonOutline size={22} className="dark:text-white" />}</button>

                </div>
            </div>
        </div>
    )
}
export default Navbar;
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { IoSunnyOutline } from "react-icons/io5";
import { IoMoonOutline } from "react-icons/io5";
import { IoMenu } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
function Navbar() {


    const [open, setOpen] = useState(false);
    const [darkMode, setDarkmode] = useState(false);
    

    function OpenSearch() {
        setOpen(!open)
    }


    function toggleTheme() {
        setDarkmode(!darkMode)
    }



    return (
        <div>

            <div className="flex justify-between p-2 md:px-18 bg-blue-200">
                <div className="flex  items-center">
                    <a href="">
                        <img className="w-10" src="/logo.svg" alt="logo" />
                    </a>
                    <span className="font-bold text-2xl hidden md:block">Shopsy</span>
                </div>

                <div className="flex justify-between items-center gap-3 relative">

                    <input type="text" placeholder="Search" className="hidden md:block border border-gray-400 rounded-full px-3 py-0.5 pr-10 outline-none " />

                    <FaSearch onClick={OpenSearch} className="absolute right-26" />

                    {open && (<input type="text" placeholder="Search" className="md:hidden border border-gray-400 rounded-full px-3 py-0.5 pr-10 outline-none" />)}

                    <button onClick={""} className="bg-amber-300 w-12 h-6 rounded-full cursor-pointer">
                        <span className="flex justify-center"><FaShoppingCart /></span>
                    </button>

                    <button onClick={toggleTheme} className="transition duration-900 active:rotate-90">{darkMode ? <IoSunnyOutline size={22} /> : <IoMoonOutline size={22} />}</button>

                </div>
            </div>
        </div>
    )
}
export default Navbar;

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

  function changeMenu() {
    setOpenMenu(prev => !prev);
  }

  return (
    <div className="dark:bg-gray-800">

      {/* Desktop Navbar */}
      <ul className="hidden md:flex items-center justify-center gap-8 shadow-md py-2 dark:text-white">

        {navbarItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className="hover:text-orange-500"
            >
              {item.name}
            </NavLink>
          </li>
        ))}

        {/* Dropdown Parent */}
        <li
          onMouseEnter={() => setOpenDropDown(true)}
          onMouseLeave={() => setOpenDropDown(false)}
          className="flex items-end gap-1 cursor-pointer relative"
        >
          Trending Items

          <TiArrowSortedDown
            className={`transition-all duration-200 ${
              openDropDown ? "rotate-180" : ""
            }`}
          />

          {/* Dropdown */}
          {openDropDown && (
            <div className="absolute top-full left-0 pt-2 z-50">

              <ul className="w-40 border border-gray-200 dark:border-gray-950 rounded-lg shadow-md bg-white dark:bg-gray-800">

                {dropDown.map((item) => (
                  <li
                    key={item}
                    className="px-2 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    {item}
                  </li>
                ))}

              </ul>
            </div>
          )}
        </li>

      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={changeMenu}
        className="md:hidden pl-2 dark:text-white"
      >
        {openMenu ? (
          <IoClose size={25} />
        ) : (
          <IoMenu size={25} />
        )}
      </button>

      {/* Mobile Navbar */}
      {openMenu && (
        <ul className="absolute z-50 bg-white dark:bg-gray-800 dark:text-white h-screen w-55 flex flex-col gap-5 p-3 pl-10">

          {navbarItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setOpenMenu(false)}
                className="hover:text-amber-400"
              >
                {item.name}
              </Link>
            </li>
          ))}

        </ul>
      )}

    </div>
  );
}

export default SecondNavbar;

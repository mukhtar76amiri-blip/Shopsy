import { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { TiArrowSortedDown } from "react-icons/ti";
import { IoClose } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom"

const navbarItems = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'Top Rated',
    path: '/topRated'
  },
  {
    name: 'Kids Wear',
    path: '/kidsWear'
  },
  {
    name: 'Men Wear',
    path: '/menWear'
  },
  {
    name: 'Electronics',
    path: '/electronics'
  },
]
const dropDown = ['Trending Books', 'Best Selling', 'Authors'];

function SecondNavbar() {
  const [openDropDown, setOpenDropDown] = useState(false);
  const [openMenu, setOpenmenu] = useState(false);

  function changeMenu() {
    setOpenmenu(!openMenu)
  }
  return (
    <div className="dark:bg-gray-800 ">
      <ul className="hidden md:flex items-center justify-center gap-8 shadow-md py-2 dark:text-white">
        {navbarItems.map((item) => (
          <NavLink to={item.path} className="hover:text-amber-400">
            {item.name}
          </NavLink>
        ))}

        {/* Dropdown Parent */}
        <li
          onMouseEnter={() => setOpenDropDown(true)}
          onMouseLeave={() => setOpenDropDown(false)}
          className="flex items-end gap-1 cursor-pointer group relative"
        >
          Trending Items

          <TiArrowSortedDown className={`transition-all duration-200 ${openDropDown ? "rotate-180" : ""}`} />

          {/* Dropdown Wrapper */}

          {openDropDown &&
            (
              <div className="absolute top-full left-0 pt-2 z-50">
                <ul className="w-40 border border-gray-200 dark:border-gray-950 rounded-lg shadow-md bg-white dark:bg-gray-800">
                  {dropDown.map((item) => (
                    <a href="">
                      <li key={item} className="px-2 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-700 ">
                        {item}
                      </li>
                    </a>
                  ))}
                </ul>
              </div>)
          }
        </li>
      </ul>

      {/* mobile navbar */}


      <button onClick={changeMenu} className="md:hidden pl-2">
        {openMenu ? <IoClose size={25} /> : <IoMenu size={25} />}
      </button>

      {openMenu &&
        (<ul className="absolute z-10 bg-white h-screen w-55 flex flex-col  gap-5 p-3 pl-10">
          {navbarItems.map((item) =>
            (<Link><li key={item}>{item}</li></Link>))
          }
        </ul>)
      }

    </div>
  );
}

export default SecondNavbar;
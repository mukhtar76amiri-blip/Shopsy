import { useState } from "react";
import { products } from "../data/products";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Search() {

    const [search, setSearch] = useState('')
    const searchFilter = products.filter(product => product.title.toLocaleLowerCase().includes(search.toLowerCase()))
    const [open, setOpen] = useState(false);
    const navigate = useNavigate()

    function handleProductClick(product) {
        navigate(`/detailOffSearched/${product.id}`);
        setSearch("");

    }
    

    function OpenSearch() {
        setOpen(!open)
    }
    return (
        <div className="relative">
            <div>
                <input onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search" className="hidden w-40 hover:w-50 duration-200 md:block border-none rounded-full px-3 py-0.5 pr-10 outline-none bg-white dark:bg-gray-800 dark:placeholder-white dark:text-white" />
                <FaSearch onClick={OpenSearch} className="absolute right-2 top-2 md:dark:text-white" />
                {open && (<input onChange={(e) => setSearch(e.target.value)} type="text" placeholder="Search" className="md:hidden border-none  rounded-full px-3 py-0.5 pr-10 outline-none bg-white  dark:placeholder-white" />)}
            </div>
            {/* dropdown */}
            {search.length > 0 && (
                <div className="w-50 absolute mt-2 rounded-md bg-white dark:bg-gray-800 dark:text-white z-20">
                    <ul className="flex flex-col gap-1">
                        {searchFilter.map(product => (
                            <li
                                key={product.id}
                                onClick={() => handleProductClick(product)}
                                className="cursor-pointer hover:bg-gray-200 dark:text-white hover:text-black p-2"
                            >
                                {product.title}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}
export default Search;
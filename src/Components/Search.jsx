
import { useState } from "react";
import { products } from "../data/products";
import { FaSearch, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Search() {
    const [search, setSearch] = useState("");
    const [open, setOpen] = useState(false);

    const navigate = useNavigate();

    // Filter Products
    const searchFilter = products.filter((product) =>
        product.title.toLowerCase().includes(search.trim().toLowerCase())
    );

    // Navigate to Product Details
    function handleProductClick(product) {
        navigate(`/detailOffSearched/${product.id}`);
        setSearch("");
        setOpen(false);
    }

    // Search with Enter Key
    function handleKeyDown(e) {
        if (e.key === "Enter" && searchFilter.length > 0) {
            handleProductClick(searchFilter[0]);
        }
    }

    // Open and Close Mobile Search
    function OpenSearch() {
        setOpen(!open);
        setSearch("");
    }

    return (
        <div className="relative w-full md:w-auto">

            {/* Desktop Search */}
            <div className="hidden md:block relative">

                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onKeyDown={handleKeyDown}
                    type="text"
                    placeholder="Search products..."
                    className="w-40 lg:w-52 focus:w-64 duration-300 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 pr-10 outline-none bg-slate-100 dark:bg-[#1E293B] text-slate-800 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition-all"
                />

                <FaSearch className="absolute right-4 top-3 text-violet-500 pointer-events-none" />

            </div>

            {/* Mobile Search Button */}
            <button
                type="button"
                onClick={OpenSearch}
                aria-label="Toggle search"
                className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 hover:bg-violet-200 dark:hover:bg-violet-500/30 transition-colors"
            >
                {open ? <FaTimes /> : <FaSearch />}
            </button>

            {/* Mobile Search Input */}
            {open && (
                <div className="absolute top-12 right-0 w-64 sm:w-72 md:hidden z-30">

                    <input
                        autoFocus
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        type="text"
                        placeholder="Search products..."
                        className="w-full border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 outline-none bg-white dark:bg-[#1E293B] text-slate-800 dark:text-white placeholder:text-slate-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 shadow-lg"
                    />

                </div>
            )}

            {/* Search Results */}
            {search.trim().length > 0 && (

                <div className="absolute top-full mt-3 left-0 w-full min-w-52 max-h-72 overflow-y-auto rounded-2xl bg-white dark:bg-[#1E293B] border border-slate-100 dark:border-slate-700 shadow-xl shadow-slate-900/10 dark:shadow-black/30 z-40 p-2">

                    {searchFilter.length > 0 ? (

                        <ul className="flex flex-col gap-1">

                            {searchFilter.map((product) => (

                                <li
                                    key={product.id}
                                    onClick={() => handleProductClick(product)}
                                    className="cursor-pointer rounded-xl px-3 py-3 text-sm text-slate-700 dark:text-gray-200 hover:bg-violet-50 dark:hover:bg-violet-500/20 hover:text-violet-700 dark:hover:text-violet-300 transition-colors duration-200"
                                >
                                    <div className="flex items-center gap-2">

                                        <FaSearch className="text-xs text-violet-500" />

                                        <span>{product.title}</span>

                                    </div>

                                </li>

                            ))}

                        </ul>

                    ) : (

                        <p className="text-sm text-center text-slate-500 dark:text-gray-400 py-5">
                            No products found!
                        </p>

                    )}

                </div>

            )}

        </div>
    );
}

export default Search;

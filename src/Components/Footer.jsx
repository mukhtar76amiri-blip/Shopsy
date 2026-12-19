
import { CiLinkedin } from "react-icons/ci";
import {
    FaFacebook,
    FaInstagram,
    FaLocationArrow,
    FaPhone,
    FaArrowRight
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="relative w-full overflow-hidden bg-[#111827] dark:bg-[#050916] text-white">

            {/* Background Decoration */}
            <div className="absolute -top-32 -left-32 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-fuchsia-600/20 rounded-full blur-3xl" />

            <div className="relative max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-16 pb-10">

                {/* Main Footer */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">

                    {/* Logo and Description */}
                    <div className="flex flex-col gap-5">

                        <Link to="/" className="flex items-center gap-2 w-fit">
                            <img
                                className="w-12"
                                src="/logo.svg"
                                alt="Shopsy Logo"
                            />

                            <span className="font-extrabold text-3xl tracking-wide">
                                Shopsy
                                <span className="text-violet-400">.</span>
                            </span>
                        </Link>

                        <p className="text-gray-300 text-sm leading-7 max-w-sm">
                            Discover amazing deals on your favorite products.
                            Enjoy premium quality, modern styles, fast delivery,
                            and an excellent shopping experience with Shopsy.
                        </p>

                        <div className="flex items-center gap-2 text-violet-300 text-sm font-semibold">
                            <FaArrowRight />
                            <span>Your Style, Your Choice!</span>
                        </div>

                    </div>

                    {/* Important Links */}
                    <div className="flex flex-col gap-5">

                        <h2 className="text-xl font-bold">
                            Important Links
                        </h2>

                        <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />

                        <div className="flex flex-col gap-4 text-gray-300 text-sm">

                            <Link
                                to="/"
                                className="hover:text-violet-400 hover:translate-x-2 transition-all duration-300 w-fit"
                            >
                                Home
                            </Link>

                            <Link
                                to="/about"
                                className="hover:text-violet-400 hover:translate-x-2 transition-all duration-300 w-fit"
                            >
                                About
                            </Link>

                            <Link
                                to="/contact"
                                className="hover:text-violet-400 hover:translate-x-2 transition-all duration-300 w-fit"
                            >
                                Contact
                            </Link>

                            <Link
                                to="/blog"
                                className="hover:text-violet-400 hover:translate-x-2 transition-all duration-300 w-fit"
                            >
                                Blog
                            </Link>

                        </div>

                    </div>

                    {/* Social Links and Contact */}
                    <div className="flex flex-col gap-5">

                        <h2 className="text-xl font-bold">
                            Contact Us
                        </h2>

                        <div className="w-12 h-1 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" />

                        {/* Social Icons */}
                        <div className="flex items-center gap-4">

                            <a
                                href="#"
                                aria-label="Instagram"
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-violet-500 hover:to-fuchsia-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaInstagram size={21} />
                            </a>

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-violet-500 hover:to-fuchsia-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <FaFacebook size={21} />
                            </a>

                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/10 hover:bg-gradient-to-br hover:from-violet-500 hover:to-fuchsia-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                <CiLinkedin size={24} />
                            </a>

                        </div>

                        {/* Contact Information */}
                        <div className="flex flex-col gap-4 mt-2 text-gray-300 text-sm">

                            <p className="flex items-center gap-3">
                                <span className="w-9 h-9 flex items-center justify-center bg-violet-500/20 text-violet-300 rounded-lg">
                                    <FaLocationArrow />
                                </span>
                                Kabul, Afghanistan
                            </p>

                            <p className="flex items-center gap-3">
                                <span className="w-9 h-9 flex items-center justify-center bg-violet-500/20 text-violet-300 rounded-lg">
                                    <FaPhone />
                                </span>
                                +93 778209415
                            </p>

                        </div>

                    </div>

                </div>

                {/* Divider */}
                <div className="w-full h-px bg-white/10 my-10" />

                {/* Copyright */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-gray-400">

                    <p>
                        © {new Date().getFullYear()} Shopsy. All rights reserved.
                    </p>

                    <p>
                        Designed for a better shopping experience.
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;

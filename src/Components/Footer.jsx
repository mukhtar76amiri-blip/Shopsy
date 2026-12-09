import { CiLinkedin } from "react-icons/ci";
import { FaFacebook, FaInstagram, FaLocationArrow } from "react-icons/fa";
import { MdOutlinePhoneIphone } from "react-icons/md";


function Footer() {
    return (
        <div className="md:w-full md:h-95 h-[100vh]  bg-[url('/bg-footer.png')] bg-cover bg-center bg-no-repeat px-5  md:flex justify-center gap-40 py-10">
            {/* logo and pragraph */}
            <div className="w-80 flex flex-col justify-start">
                <div className="flex items-center">
                    <a href="">
                        <img className="w-15" src="/logo.svg" alt="logo" />
                    </a>
                    <span className="text-white font-bold text-3xl md:block ">Shopsy</span>
                </div>
                <p className="text-white">Discover amazing winter deals with up to 50% off on your favorite products.
                    Enjoy premium quality, fast delivery.
                </p>
            </div>

            {/* iportent links */}
            <div className="flex flex-col space-y-2 text-white mt-6">
                <h1 className="font-bold text-xl">Importent Links</h1>
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Contact</a>
                <a href="">Blog</a>
            </div>
            {/* social Links and Address*/}
            <div className="flex flex-col gap-2 text-white mt-6">
                <div className="flex gap-3 ">
                    <a href=""><FaInstagram size={30} /></a>
                    <a href=""><FaFacebook size={30} /></a>
                    <a href=""><CiLinkedin size={30} /></a>
                </div>
                <div className="mt-4">
                    <p className="flex gap-1  items-center"><span><FaLocationArrow size={12} /></span>Kabul Afghanistan</p>
                    <p className="flex gap-1  items-center"><span><MdOutlinePhoneIphone /></span>+93 778209415</p>
                </div>
            </div>
        </div>
    )
}
export default Footer;
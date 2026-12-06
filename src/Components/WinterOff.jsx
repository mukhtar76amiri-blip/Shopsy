import { div } from "framer-motion/client";
import { CiLock } from "react-icons/ci";
import { FaTruck } from "react-icons/fa";
import { FaWallet } from "react-icons/fa";
import { FaGift } from "react-icons/fa";




function WinterOff() {
    const futureInfo = [
        {
            id: 1,
            title: "Quality Products",
            icon: <CiLock />,
            color: "bg-purple-400"
        },
        {
            id: 2,
            title: "Quality Products",
            icon: <FaTruck />,
            color: "bg-amber-500"
        },
        {
            id: 3,
            title: "Quality Products",
            icon: <FaWallet />,
            color: "bg-green-300"
        },
        {
            id: 4,
            title: "Quality Products",
            icon: <FaGift />,
            color: "bg-yellow-300"
        }
    ]



    return (
        <div className="flex flex-col md:flex-row justify-center items-center mb-4 md:mb-20">
            <div className="md:ml-20 flex lg:justify-end lg:pr-10 lg:pl-20 items-center mb-4">
                <img src="/WinterOff.jpg" alt="" className="w-80 h-80 rounded-lg " />
            </div>
            <div className="md:w-1/2 space-y-2 px-7">
                <h2 className="text-2xl font-bold">Winter Sale Up to 50% Off</h2>
                <p className="text-gray-500 text-[13px]">Discover amazing winter deals with up to 50% off on your favorite products.
                    Enjoy premium quality, fast delivery, and exclusive offers while shopping your favorite styles this season!
                </p>
                <div className="">
                    {futureInfo.map((item) => (
                        <div className="flex justify-start items-center">
                            <div className={`w-10 h-10 ${item.color} rounded-full flex items-center justify-center text-white m-2`}>
                                {item.icon}
                            </div>
                            <p className="text-[14px]">{item.title}</p>
                        </div>
                    ))}

                </div>
            </div>
        </div>

    )
}

export default WinterOff;

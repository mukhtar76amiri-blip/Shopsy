function TopRatedCard({item}) {
    return (
        <div className="w-60 h-60 bg-gray-100 shadow-md rounded-lg flex flex-col items-center space-y-1 hover:bg-gray-800 duration-300 hover:text-white">
            <img src={item.Image} alt="" className="w-35 -mt-30"/>
            <p>{item.star}</p>
            <h1 className="text-[17px] font-bold">{item.title}</h1>
            <p className="text-gray-400 text-[14px] px-4.5">{item.description}</p>
            <button className="w-25 h-7 bg-amber-400 text-[13px] font-semibold text-white rounded-full mt-4">{item.button}</button>
        </div>
    )
}
export default TopRatedCard;
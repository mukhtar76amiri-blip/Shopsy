function Card({item}) {
    return (
        <div className="w-60 h-90 bg-gray-100 shadow-md rounded-xl overflow-hidden space-y-2" >
            <img src={item.Image} alt={item.title} className="h-60 w-full object-contain" />
            <h2 className="text-[16px] font-bold pl-4 pt-2">{item.title}</h2>
            <p className="text-[13px] font-bold pl-4">{item.color}</p>
            <p className="pl-4">{item.star}</p>
        </div>
    )
}
export default Card;
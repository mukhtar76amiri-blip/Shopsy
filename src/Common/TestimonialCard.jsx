function TestimonialCard({item}) {
    return (
        <div className="w-80 h-50 bg-amber-300">
            <img src={item.image} alt="" />     
            <p>{item.description}</p>
            <h1>{item.name}</h1> 
        </div>
    )
}
export default TestimonialCard;
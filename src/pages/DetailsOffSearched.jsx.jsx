import { useParams } from "react-router-dom";
import { products } from "../data/products";

function DetailsOffSearched() {

    const { id } = useParams();

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {
        return <h1>Product Not Found!</h1>;
    }

    return (
        <div>
            <h1>{product.title}</h1>
            <img src={product.image} alt={product.title} />
            <h2>${product.price}</h2>
            <p>⭐ {product.rating}</p>
            <p>{product.category}</p>
        </div>
    );
}

export default DetailsOffSearched;
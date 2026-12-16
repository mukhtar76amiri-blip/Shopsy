
import { useParams } from "react-router-dom";
import { products } from "../data/products";

function DetailsOffSearched({ handleCart }) {

    const { id } = useParams();

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {
        return <h1>Product Not Found!</h1>;
    }

    return (
        <div className="w-full md:h-127 flex justify-center items-center mx-auto p-6">
            <div className="w-200 h-screen md:h-100  dark:bg-gray-900 dark:text-white text-gray-950 bg-blue-100 rounded-xl flex flex-col md:flex-row gap-8 items-center">

                {/* Product Image */}
                <div className="w-full md:w-1/2 md:ml-6">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-80  object-contain"
                    />
                </div>

                {/* Product Information */}
                <div className="w-full md:w-1/2 space-y-4">

                    <h1 className="text-3xl font-bold dark:text-white">
                        {product.title}
                    </h1>

                    <p className="text-2xl font-semibold text-orange-500">
                        ${product.price}
                    </p>

                    <p className="text-lg dark:text-white">
                        ⭐ {product.rating}
                    </p>

                    <p className="dark:text-white">
                        Category: {product.category}
                    </p>

                    <button
                        onClick={() => handleCart(product)}
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600"
                    >
                        Add To Cart
                    </button>

                </div>
            </div>
        </div>
    );
}

export default DetailsOffSearched;

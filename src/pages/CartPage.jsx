
function CartPage({cart, setCart}) {
  // Increase Quantity
  function increaseQuantity(id) {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  }

  // Decrease Quantity
  function decreaseQuantity(id) {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1)
            }
          : item
      )
    );
  }

  // Remove Product
  function removeProduct(id) {
    setCart(prev =>
      prev.filter(item => item.id !== id)
    );
  }

  // Calculate Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  

  return (
    <div className="md:h-127 h-screen bg-gray-100 dark:bg-gray-950 p-5 md:p-10">

      <h1 className="text-3xl font-bold mb-8 dark:text-white">
        Shopping Cart
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">

        {/* Products */}
        <div className="md:col-span-2 space-y-4">

          {cart.map(item => (

            <div
              key={item.id}
              className="bg-white dark:bg-gray-800 rounded-xl p-4 flex items-center gap-4 shadow"
            >

              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              <div className="flex-1">

                <h2 className="font-semibold dark:text-white">
                  {item.title}
                </h2>

                <p className="text-amber-500 font-bold">
                  ${item.price}
                </p>

                <div className="flex items-center gap-3 mt-3">

                  <button
                    onClick={() => decreaseQuantity(item.id)}
                    className="bg-gray-200 dark:bg-gray-700 px-3 rounded"
                  >
                    -
                  </button>

                  <span className="dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQuantity(item.id)}
                    className="bg-gray-200 dark:bg-gray-700 px-3 rounded"
                  >
                    +
                  </button>

                </div>

              </div>

              <button
                onClick={() => removeProduct(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>

            </div>

          ))}

          {cart.length === 0 && (
            <p className="text-center text-gray-500 dark:text-white">
              Your cart is empty!
            </p>
          )}

        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow h-fit">

          <h2 className="text-xl font-bold mb-5 dark:text-white">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4 dark:text-white">
            <span>Products:</span>
            <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
          </div>

          <div className="flex justify-between mb-5 dark:text-white">
            <span>Total:</span>
            <span className="font-bold text-amber-500">
              ${totalPrice}
            </span>
          </div>

          <button
            disabled={cart.length === 0}
            className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white py-3 rounded-lg"
          >
            Checkout
          </button>

        </div>

      </div>

    </div>
  );
}
export default CartPage

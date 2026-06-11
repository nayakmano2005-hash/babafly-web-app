import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart } =
    useContext(CartContext);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div>
      <h1 className="text-4xl font-bold mt-10 mb-5">
        Cart Page
      </h1>

      {cartItems.length === 0 ? (
        <p>No products in cart</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="border p-4 mb-3 rounded flex justify-between items-center"
            >
              <div>
                <h2 className="font-bold">
                  {item.title}
                </h2>

                <p>₹ {item.price}</p>
              </div>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
                className="bg-red-600 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total Section */}
          <div className="mt-6 p-4 border-t">
            <h2 className="text-2xl font-bold">
              Total: ₹ {totalPrice}
            </h2>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function Checkout() {
  const { cartItems } = useContext(CartContext);
  const [address, setAddress] = useState("");

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  const placeOrder = () => {
    if (!address) {
      alert("Please enter address");
      return;
    }

    alert("Order Placed Successfully!");
  };

  return (
    <div>
      <h1 className="text-4xl font-bold mt-10 mb-5">
        Checkout Page
      </h1>

      <textarea
        placeholder="Enter your address"
        className="border p-3 w-full mb-4"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <div className="border p-4 mb-4">
        <h2 className="font-bold mb-2">
          Order Summary
        </h2>

        {cartItems.map((item) => (
          <p key={item.id}>
            {item.title} - ₹ {item.price}
          </p>
        ))}

        <h3 className="mt-3 font-bold">
          Total: ₹ {totalPrice}
        </h3>
      </div>

      <button
        onClick={placeOrder}
        className="bg-green-600 text-white px-5 py-2 rounded"
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
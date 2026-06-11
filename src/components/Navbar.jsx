import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const { cartItems } = useContext(CartContext);

  return (
    <nav className="bg-blue-600 text-white p-4 rounded-lg">
      <div className="flex justify-between items-center">

        <div className="flex flex-col">
          <h1 className="text-2xl font-bold">
            BabaFly
          </h1>

          <span className="text-xs text-white/80">
            By Manoranjan Nayak
          </span>
        </div>

        <ul className="flex gap-6 items-center">

          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/cart">Cart ({cartItems.length})</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/checkout">Checkout</Link></li>

        </ul>

      </div>
    </nav>
  );
}

export default Navbar;
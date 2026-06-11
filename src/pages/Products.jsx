import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const [products, setProducts] = useState([]);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
      });
  }, []);

  return (
    <div>
      <h1 className="text-4xl font-bold mt-10 mb-5">
        Products Page
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="border rounded-lg p-4 shadow"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-48 object-cover rounded"
            />

            <h2 className="font-bold mt-3">
              {product.title}
            </h2>

            <p className="text-green-600 font-semibold">
              ₹ {product.price}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
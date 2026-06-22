import { useNavigate } from "react-router-dom";

function Products() {
  const navigate = useNavigate();

  const addToCart = () => {
    navigate("/cart");
  };

  return (
    <div>
      <h1>Products</h1>

      <h3>Laptop</h3>
      <p>₹50000</p>
      <button onClick={addToCart}>
        Add to Cart
      </button>

      <hr />

      <h3>Mobile</h3>
      <p>₹20000</p>
      <button onClick={addToCart}>
        Add to Cart
      </button>
    </div>
  );
}

export default Products;
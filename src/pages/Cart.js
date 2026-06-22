import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const checkout = () => {
    navigate("/orders");
  };

  return (
    <div>
      <h1>Cart</h1>

      <p>Laptop - ₹50000</p>

      <button onClick={checkout}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;
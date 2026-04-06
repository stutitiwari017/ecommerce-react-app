import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import { fetchProducts } from "../redux/productSlice";
import { useEffect } from "react";

export default function Cart() {
  const cart = useSelector((state) => state.cart.items);
  const products = useSelector((state) => state.products.items);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const cartItems = products.filter((p) => cart[p.id]);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * cart[item.id],
    0,
  );

  return (
    <div style={{ padding: "10px" }}>
      {cartItems.map((p) => (
        <div
          key={p.id}
          style={{
            display: "flex",
            alignItems: "center",
            borderBottom: "1px solid #ddd",
            padding: "10px 0",
          }}
        >
          <img src={p.image} width="60" />

          <div style={{ flex: 1, marginLeft: "10px" }}>
            <h4>{p.title.slice(0, 30)}</h4>
            <p>₹{p.price}</p>
          </div>

          <div>
            <button onClick={() => dispatch(removeFromCart(p.id))}>-</button>
            {cart[p.id]}
            <button onClick={() => dispatch(addToCart(p.id))}>+</button>
          </div>
        </div>
      ))}

      <h2 style={{ marginTop: "20px" }}>Total: ₹{total.toFixed(2)}</h2>
    </div>
  );
}

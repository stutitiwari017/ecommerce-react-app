import { fetchProducts } from "../redux/productSlice";
import { addToCart, removeFromCart } from "../redux/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
export default function Home() {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const cart = useSelector((state) => state.cart.items);

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "10px",
        padding: "10px",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
            textAlign: "center",
            background: "#fff",
          }}
        >
          <img
            src={p.image}
            style={{ width: "100%", height: "150px", objectFit: "contain" }}
          />

          <h4 style={{ fontSize: "14px" }}>{p.title.slice(0, 40)}...</h4>

          <p style={{ fontWeight: "bold" }}>₹{p.price}</p>

          <div>
            <button onClick={() => dispatch(removeFromCart(p.id))}>-</button>
            <span style={{ margin: "0 10px" }}>{cart[p.id] || 0}</span>
            <button onClick={() => dispatch(addToCart(p.id))}>+</button>
          </div>
        </div>
      ))}
    </div>
  );
}

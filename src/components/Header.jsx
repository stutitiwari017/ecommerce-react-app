import { useSelector } from "react-redux";

export default function Header() {
  const cart = useSelector((state) => state.cart.items);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px",
        background: "#222",
        color: "#fff",
      }}
    >
      <h2>MyShop</h2>
      <h3> Cart : {count}</h3>
    </div>
  );
}

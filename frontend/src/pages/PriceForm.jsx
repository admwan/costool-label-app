import { useProduct } from "../context/ProductContext.jsx";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PriceForm() {
  const { setPrice, setProductName } = useProduct();
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [priceValue, setPriceValue] = useState("");

  const handleSubmit = () => {
    setPrice(priceValue);
    setProductName(name);
    nav("/summary");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Product Details</h2>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Price in EUR"
        value={priceValue}
        onChange={(e) => setPriceValue(e.target.value)}
      />

      <br /><br />
      <button onClick={handleSubmit}>Next</button>
    </div>
  );
}

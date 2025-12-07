import { useEffect, useState } from "react";
import { useProduct } from "../context/ProductContext.jsx";

export default function Summary() {
  const { country, ingredients, claims, recycling, price, productName } =
    useProduct();

  const [svg, setSvg] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/label/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        country,
        ingredients,
        claims,
        recycling,
        price,
        productName
      })
    })
      .then((res) => res.json())
      .then((data) => setSvg(data.svg));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Summary</h2>

      <p><strong>Country:</strong> {country}</p>
      <p><strong>Name:</strong> {productName}</p>
      <p><strong>Price:</strong> {price} EUR</p>
      <p><strong>Recycling:</strong> {recycling}</p>

      <h3>Ingredients:</h3>
      <ul>{ingredients.map((i) => <li key={i}>{i}</li>)}</ul>

      <h3>Claims:</h3>
      <ul>{claims.map((c) => <li key={c}>{c}</li>)}</ul>

      <h3>Generated Label:</h3>
      <div dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  );
}

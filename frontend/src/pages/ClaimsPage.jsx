import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useProduct } from "../context/ProductContext.jsx";

export default function ClaimsPage() {
  const { ingredients, claims, setClaims } = useProduct();
  const nav = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/api/claims/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ingredients)
    })
      .then((res) => res.json())
      .then((data) => setClaims(data));
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h2>Generated Claims</h2>
      <ul>
        {claims.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>

      <button onClick={() => nav("/recycling")}>Next</button>
    </div>
  );
}

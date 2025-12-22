import { useState } from "react";
import { useProduct } from "../context/ProductContext.jsx";
import { useNavigate } from "react-router-dom";

export default function IngredientForm() {

		console.log("IngredientForm rendered");

  const [input, setInput] = useState("");
  const [known, setKnown] = useState([]);
  const [unknown, setUnknown] = useState([]);
  const [error, setError] = useState("");

  const { setIngredients } = useProduct();
  const nav = useNavigate();

  const checkIngredients = async () => {
    setError("");

    const list = input
      .split(/[,;\n]/)
      .map((s) => s.trim())
      .filter(Boolean);

    console.log("Validate clicked. Parsed list:", list);

    if (list.length === 0) {
      setKnown([]);
      setUnknown([]);
      setError("Please enter at least one ingredient.");
      return;
    }

    try {
      const res = await fetch("/api/ingredients/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients: list }),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Backend returned ${res.status}: ${text}`);
      }

      const data = await res.json();
      console.log("Validation response:", data);

      setKnown(data.known ?? []);
      setUnknown(data.unknown ?? []);

      if ((data.unknown ?? []).length === 0) {
        setIngredients(list);
        nav("/claims");
      }
    } catch (e) {
      console.error("Validation failed:", e);
      setError(String(e.message ?? e));
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Enter Ingredients</h2>

      <textarea
        rows={6}
        cols={70}
        placeholder="Aqua, Glycerin, Retinol..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />
      <button type="button" onClick={checkIngredients}>Validate</button>

      {error && (
        <p style={{ color: "red", marginTop: 12 }}>
          {error}
        </p>
      )}

      {known.length > 0 && (
        <div>
          <h4>Known:</h4>
          <ul>{known.map((k) => <li key={k}>{k}</li>)}</ul>
        </div>
      )}

      {unknown.length > 0 && (
        <div>
          <h4 style={{ color: "red" }}>Unknown:</h4>
          <ul>{unknown.map((u) => <li key={u}>{u}</li>)}</ul>
          <p>Please correct the unknown ingredients to continue.</p>
        </div>
      )}
    </div>
  );
}

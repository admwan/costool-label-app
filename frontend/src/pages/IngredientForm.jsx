import { useState } from "react";
import { useProduct } from "../context/ProductContext.jsx";
import { useNavigate } from "react-router-dom";

export default function IngredientForm() {
  const [input, setInput] = useState("");
  const [known, setKnown] = useState([]);
  const [unknown, setUnknown] = useState([]);

  const { setIngredients } = useProduct();
  const nav = useNavigate();

  const checkIngredients = async () => {
    const list = input.split(",").map((s) => s.trim()).filter((s) => s.length > 0);

    const res = await fetch("http://localhost:8080/api/ingredients/check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ingredients: list })
    });
	if (list.length === 0) {
	    setKnown([]);
	    setUnknown(["Please enter at least one ingredient"]);
	    return;
	  }
    const data = await res.json();
    setKnown(data.known);
    setUnknown(data.unknown);

    if (data.unknown.length === 0) {
      setIngredients(list);
      nav("/claims");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Enter Ingredients</h2>

      <textarea
        rows={4}
        cols={60}
        placeholder="Aqua, Glycerin, Retinol..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />
      <button onClick={checkIngredients}>Validate</button>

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

import { useProduct } from "../context/ProductContext.jsx";
import { useNavigate } from "react-router-dom";

export default function RecyclingSelect() {
  const { country, recycling, setRecycling } = useProduct();
  const nav = useNavigate();

  const options = {
    France: ["Triman Logo"],
    Spain: ["Yellow Container", "Blue Container"],
    EU: ["Generic Recycling Symbol"],
    Germany: ["Green Dot"],
    Italy: ["Generic Recycling Symbol"]
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Select Recycling Symbol</h2>

      <select
        value={recycling}
        onChange={(e) => setRecycling(e.target.value)}
      >
        <option value="">Choose...</option>
        {options[country]?.map((opt) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>

      <br /><br />
      <button onClick={() => nav("/price")}>Next</button>
    </div>
  );
}

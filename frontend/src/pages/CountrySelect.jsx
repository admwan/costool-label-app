import { useProduct } from "../context/ProductContext.jsx";
import { useNavigate } from "react-router-dom";

export default function CountrySelect() {
  // This tells us the EXACT file Vite is loading
  console.log("🔥 Loaded CountrySelect from:", import.meta.url);

  const { country, setCountry } = useProduct();
  const navigate = useNavigate();

  const handleSelect = (event) => {
    console.log("👉 handleSelect fired, event type:", event.type);
    console.log("👉 Selected value:", event.target.value);

    const value = event.target.value;
    setCountry(value);

    if (value !== "") {
      console.log("➡️ Navigating to /ingredients ...");
      navigate("/ingredients");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1 style={{ color: "red" }}>COUNTRY SELECT TEST MARKER</h1>

      <h2>Select Country</h2>

      <select
        value={country}
        onChange={handleSelect}
        onInput={handleSelect}
      >
        <option value="">Choose...</option>
        <option value="France">France</option>
        <option value="Spain">Spain</option>
        <option value="Germany">Germany</option>
        <option value="Italy">Italy</option>
        <option value="EU">Other EU Country</option>
      </select>
    </div>
  );
}

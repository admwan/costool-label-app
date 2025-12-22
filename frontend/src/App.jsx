import { BrowserRouter, Routes, Route } from "react-router-dom";

import Welcome from "./pages/Welcome.jsx";
import CountrySelect from "./pages/CountrySelect.jsx";
import IngredientForm from "./pages/IngredientForm.jsx";
import ClaimsPage from "./pages/ClaimsPage.jsx";
import RecyclingSelect from "./pages/RecyclingSelect.jsx";
import PriceForm from "./pages/PriceForm.jsx";
import Summary from "./pages/Summary.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/country" element={<CountrySelect />} />
        <Route path="/ingredients" element={<IngredientForm />} />
        <Route path="/claims" element={<ClaimsPage />} />
        <Route path="/recycling" element={<RecyclingSelect />} />
        <Route path="/price" element={<PriceForm />} />
        <Route path="/summary" element={<Summary />} />
      </Routes>
    </BrowserRouter>
  );
}

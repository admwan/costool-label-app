import { createContext, useContext, useState } from "react";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [country, setCountry] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [claims, setClaims] = useState([]);
  const [recycling, setRecycling] = useState("");
  const [price, setPrice] = useState("");
  const [productName, setProductName] = useState("");

  return (
    <ProductContext.Provider
      value={{
        country,
        setCountry,
        ingredients,
        setIngredients,
        claims,
        setClaims,
        recycling,
        setRecycling,
        price,
        setPrice,
        productName,
        setProductName
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export const useProduct = () => useContext(ProductContext);

import { useState } from "react";
import "../styles/priceRange.css";
const brands = ["Nike", "Puma", "Adidas", "Vans", "Lotto"];
const Colors = ["black", "white", "gray", "red"];
// const Prices = [
//   "All",
//   "$0 - $50",
//   "$50 - $100",
//   "$100 - $150",
//   "$150 -$200",
//   "Over 200+",
// ];

function SelectBrands({ selectBrand }) {
  return (
    <div className="Brands">
      <h3>Select Brands</h3>
      {brands.map((b, i) => (
        <label key={i}>
          <input
            onChange={selectBrand}
            value={b}
            name="BrandsCheckbox"
            type="checkbox"
          />
          {b}
        </label>
      ))}
    </div>
  );
}
function Selectcolor({ applyFilterOnColor }) {
  return (
    <div className="selectColor">
      <h3>Select colors</h3>
      {Colors.map((c, i) => (
        <label key={i}>
          <input
            onChange={applyFilterOnColor}
            value={c}
            name="ColorsCheckbox"
            type="checkbox"
          />
          {c}
        </label>
      ))}
    </div>
  );
}

function PriceRangeFilter({ applyFilterOnPrice }) {
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState(580);
  return (
    <div className="pricingCategory">
      <h3>Type price range</h3>
      <div className="priceInput">
        <input
          onChange={(e) => {
            setMinPrice(e.target.value);
          }}
          value={minPrice}
          name="min price"
          type="number"
          placeholder="min price"
        />
        <input
          onChange={(e) => {
            setMaxPrice(e.target.value);
          }}
          value={maxPrice}
          name="max price"
          type="number"
          placeholder="max price"
        />
      </div>
      <div className="priceMessage">
        <p>Min ${minPrice === "" ? 0 : minPrice}</p>
        <p>Max ${maxPrice}</p>
      </div>
      <button
        onClick={() => {
          applyFilterOnPrice(minPrice, maxPrice);
        }}
        className="goButton"
      >
        Go
      </button>
    </div>
  );
}

export default PriceRangeFilter;

export { PriceRangeFilter, Selectcolor, SelectBrands };

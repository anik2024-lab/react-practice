import Navbar from "./components/navbar";
import Product from "./components/product";
import mainProductsData from "./dataBase/product";
import { useEffect, useState } from "react";
import {
  SelectBrands,
  Selectcolor,
  PriceRangeFilter,
} from "./components/allCategory";
function App() {
  // main data imported form data base
  const productsData = mainProductsData;

  // main data state
  const [data, setdata] = useState(productsData);

  // filter ui data like color , price base and without main data modify
  const [filteriedUiData, setFilteriedUiData] = useState(data);

  // active class recommended Btn
  const [activeBrand, setActiveBrand] = useState("All products");

  //recommended brand selection
  const [selectedBrand, setSelectedBrand] = useState([]);

  // filter on search query base
  function filterOnSearch(searchQuery) {
    let filteriedProduct = productsData.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );
    setdata(filteriedProduct);
  }

  // reset all checkbox
  const allInput = document.querySelectorAll(
    '.allCategory input[type="checkbox"]'
  );

  function resetCheckbox() {
    allInput.forEach((input) => {
      if (input.checked) {
        input.checked = false;
      }
    });
  }

  // filter recommended btn base
  function searchOnBrand(brandQuery) {
    setActiveBrand(brandQuery);
    if (brandQuery.toLowerCase() === "all products") {
      setdata(productsData);
      resetCheckbox();
      setFilteriedUiData(productsData);
      return;
    }

    let filteriedProduct = productsData.filter((product) =>
      product.brand.toLowerCase().includes(brandQuery.trim().toLowerCase())
    );
    setdata(filteriedProduct);
    setFilteriedUiData(filteriedProduct);
    setFilteriedUiData(filteriedProduct);
    resetCheckbox();
  }

  useEffect(() => {
    if (selectedBrand.length === 0) {
      setdata(productsData);
      setActiveBrand("All products");
    } else {
      const updatedData = productsData.filter((product) =>
        selectedBrand.includes(product.brand.toLowerCase())
      );
      setdata(updatedData);
      setFilteriedUiData(updatedData);
      setActiveBrand(false);
    }
  }, [selectedBrand]);

  // handle multiple checkbox brand category selection
  function handleBrandCheckboxChange(event) {
    const isChecked = event.target.checked;

    if (isChecked) {
      const updatedBrandSelection = [
        ...selectedBrand,
        event.target.value.toLowerCase(),
      ];
      setSelectedBrand(updatedBrandSelection);
    } else {
      const removedBrand = selectedBrand.filter(
        (value) => value !== event.target.value.toLowerCase()
      );
      setSelectedBrand(removedBrand);
    }
  }

  // handle price change
  const applyFilterOnPrice = (minPrice, maxPrice) => {
    if (maxPrice < minPrice) {
      alert("max price can't < min price");
      return;
    }
    const filteriedProduct = filteriedUiData.filter(
      (d) => d.sellPrice >= minPrice && d.sellPrice <= maxPrice
    );
    setdata(filteriedProduct);
  };

  // handle color change , user can find multiple colors product
  const [selectedColor, setSelectedColor] = useState([]);

  function handleColorCheckboxChange(event) {
    const isChecked = event.target.checked;

    if (isChecked) {
      const updatedColorSelection = [
        ...selectedColor,
        event.target.value.toLowerCase(),
      ];
      setSelectedColor(updatedColorSelection);
      console.log(updatedColorSelection);
    } else {
      const removedColor = selectedColor.filter(
        (value) => value !== event.target.value.toLowerCase()
      );
      setSelectedColor(removedColor);
      console.log(removedColor);
    }
  }

  // handle color change useEffect
  useEffect(() => {
    if (selectedColor.length === 0) {
      return;
    } else {
      const updatedData = filteriedUiData.filter((d) =>
        selectedColor.includes(d.color.toLowerCase())
      );
      setdata(updatedData);
    }
  }, [selectedColor]);

  return (
    <section className="productSection">
      <div>
        <Navbar searchFunc={filterOnSearch} />
        <Product
          productData={data}
          searchOnBrandBase={searchOnBrand}
          activeBrand={activeBrand}
        />
      </div>

      <div className="allCategory">
        <SelectBrands selectBrand={handleBrandCheckboxChange} />
        <PriceRangeFilter applyFilterOnPrice={applyFilterOnPrice} />
        <Selectcolor applyFilterOnColor={handleColorCheckboxChange} />
      </div>
    </section>
  );
}

export default App;

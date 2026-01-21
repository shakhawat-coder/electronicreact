import React, { useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa6";

const ProductSidebar = ({ brands, selectedBrands, setSelectedBrands }) => {
  const [isOpen, setIsOpen] = useState(true);
  // console.log("Brands in sidebar:", brands);

  const handleCheckboxChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };
  return (
    <>
      <div
        className="flex justify-between items-center mb-5"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-2xl font-medium leading-8">Brands</span>
        {isOpen ? <FaAngleUp /> : <FaAngleDown />}
      </div>
      {isOpen && (
        <div className="flex flex-col gap-2">
          {brands && brands.length > 0 ? (
            brands.map((brand, index) => (
              <label key={index} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  value={brand}
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleCheckboxChange(brand)}
                />
                <span>{brand}</span>
              </label>
            ))
          ) : (
            <p>No brands found.</p>
          )}
        </div>
      )}
    </>
  );
};

export default ProductSidebar;

import React, { useEffect, useState } from "react";
import { useGetSingleCategoryProductsQuery } from "../../Features/Api/Elecronics.Api";
import { useParams } from "react-router-dom";
import ProductSidebar from "../../components/ShopPage/ProductSidebar";
import DisplayProducts from "../../components/ShopPage/DisplayProducts";
import { FiFilter } from "react-icons/fi";
const Shop = () => {
  // Get query params
  const queryParams = new URLSearchParams(location.search);
  const initialBrand = queryParams.get("brand");

  const [selectedBrands, setSelectedBrands] = useState(
    initialBrand ? [initialBrand] : []
  );
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { slug } = useParams();
  const { data, isLoading, isError } = useGetSingleCategoryProductsQuery(slug);
  // Get unique brands from products
  const uniqueBrands = [
    ...new Set(data?.products?.map((product) => product.brand)),
  ];
  // All products from API
  const allProducts = data?.products || [];

  // Filter products based on selected brands
  const filteredProducts =
    selectedBrands.length > 0
      ? allProducts.filter((product) => selectedBrands.includes(product.brand))
      : allProducts;

  useEffect(() => {
    if (sidebarOpen) {
      document.body.classList.add('overflow-hidden')
    } else {
      document.body.classList.remove('overflow-hidden')
    }
  }, [sidebarOpen])
  return (
    <>
      <div className="container mx-auto section_gap">
        <div className="px-3 flex justify-between items-center mb-6 lg:hidden">
          <h2 className="text-2xl font-semibold capitalize">{slug}</h2>
          <button
            onClick={() => setSidebarOpen(true)}
            className="flex items-center gap-2 bg-gray-200 px-4 py-2 rounded-md text-gray-700 hover:bg-gray-300 transition"
          >
            <FiFilter className="text-lg" />
            <span>Filter</span>
          </button>
        </div>
        <div className="grid grid-cols-12 lg:gap-10 px-3">
          <div className="hidden lg:block col-span-3">
            <ProductSidebar
              brands={uniqueBrands}
              selectedBrands={selectedBrands}
              setSelectedBrands={setSelectedBrands}
            />
          </div>
          <div className="col-span-12 lg:col-span-9">
            <DisplayProducts
              products={filteredProducts}
              isLoading={isLoading}
            />
          </div>
        </div>
      </div>

      {/* ===============sidebar offcanvas=============== */}
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${sidebarOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex justify-between items-center px-4 py-3 border-b">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-gray-600 hover:text-black text-xl"
          >
            ✕
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-3rem)]">
          <ProductSidebar
            brands={uniqueBrands}
            selectedBrands={selectedBrands}
            setSelectedBrands={setSelectedBrands}
          />
        </div>
      </div>
    </>
  );
};

export default Shop;

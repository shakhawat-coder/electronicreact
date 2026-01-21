import React, { useEffect, useState } from "react";
import Pagination from "rc-pagination";
import "rc-pagination/assets/index.css";

import ProductCard from "../commonComponents/ProductCard";
import ProductCardSkeleton from "../commonComponents/ProductCardSkeleton";

const DisplayProducts = ({ products, isLoading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const productPerPage = 9; // products per page

  //  Whenever products change (due to filtering), reset to page 1
  useEffect(() => {
    setCurrentPage(1);
  }, [products]);
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Pagination logic
  const startIndex = (currentPage - 1) * productPerPage;
  const endIndex = startIndex + productPerPage;
  const currentProducts = products?.slice(startIndex, endIndex) || [];

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 lg:gap-5">
        {(isLoading
          ? Array.from({ length: productPerPage })
          : currentProducts
        ).map((item, i) =>
          isLoading ? (
            <ProductCardSkeleton key={i} />
          ) : (
            <ProductCard product={item} key={item.id} />
          )
        )}
      </div>

      {/* Pagination controls */}
      {!isLoading && products?.length > productPerPage && (
        <div className="mt-6 flex justify-center">
          <Pagination
            current={currentPage}
            pageSize={productPerPage}
            total={products.length}
            onChange={handlePageChange}
            className="flex gap-2"
          />
        </div>
      )}
    </>
  );
};

export default DisplayProducts;

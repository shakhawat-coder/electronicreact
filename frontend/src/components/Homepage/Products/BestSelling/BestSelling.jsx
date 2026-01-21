import React from "react";
import { useGetBestSellingProductsQuery } from "../../../../Features/Api/Elecronics.Api";
import ProductCard from "../../../commonComponents/ProductCard";
import ProductCardSkeleton from "../../../commonComponents/ProductCardSkeleton";

const BestSelling = () => {
  const { data, isLoading, isError } = useGetBestSellingProductsQuery();
  const bestSelling = data?.products;
  // console.log(bestSelling);
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
        {(isLoading ? Array.from({ length: 8 }) : bestSelling).map((item, i) =>
          isLoading ? (
            <ProductCardSkeleton key={i} />
          ) : (
            <ProductCard product={item} key={item.id} />
          )
        )}
      </div>
    </>
  );
};

export default BestSelling;

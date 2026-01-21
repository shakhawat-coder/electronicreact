import React from "react";
import { useGetFeaturedProductsQuery } from "../../../../Features/Api/Elecronics.Api";
import ProductCardSkeleton from "../../../commonComponents/ProductCardSkeleton";
import ProductCard from "../../../commonComponents/ProductCard";

const Featured = () => {
  const { data, isLoading, isError } = useGetFeaturedProductsQuery();
  const featured = data?.products;
  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
        {(isLoading ? Array.from({ length: 8 }) : featured).map((item, i) =>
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

export default Featured;

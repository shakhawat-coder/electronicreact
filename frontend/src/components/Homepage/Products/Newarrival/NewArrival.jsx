import React from "react";
import { useGetNewArrivalQuery } from "../../../../Features/Api/Elecronics.Api";
import ProductCard from "../../../commonComponents/ProductCard";
import ProductCardSkeleton from "../../../commonComponents/ProductCardSkeleton";

const NewArrival = () => {
  const { data, isLoading, isError } = useGetNewArrivalQuery();
  const newarrival = data?.products;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6">
        {(isLoading ? Array.from({ length: 8 }) : newarrival).map((item, i) =>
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

export default NewArrival;

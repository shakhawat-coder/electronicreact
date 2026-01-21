import React from "react";
import {
  useGetNewArrivalQuery,
  useGetSingleCategoryProductsQuery,
} from "../../Features/Api/Elecronics.Api";
import ProductCardSkeleton from "../commonComponents/ProductCardSkeleton";
import ProductCard from "../commonComponents/ProductCard";

const RelatedProduct = ({ relatedProductCategory, excludeProductId }) => {
  console.log("relatedProductCategory", relatedProductCategory);
  const { data, error, isLoading } = useGetSingleCategoryProductsQuery(
    relatedProductCategory
  );
  const relatedProducts =
    data?.products?.filter(
      (product) => String(product.id) !== String(excludeProductId)
    ) || [];
  console.log("RelatedProduct data", relatedProducts);
  const shuffleArray = (array) => {
    return array
      .map((item) => ({ item, sort: Math.random() }))
      .sort((a, b) => a.sort - b.sort)
      .map(({ item }) => item);
  };
  const displayedProducts = isLoading
    ? Array.from({ length: 8 })
    : shuffleArray(relatedProducts).slice(0, 4);
  return (
    <>
      <div className="section_gap">
        <div className="container mx-auto px-5">
          <h2 className="text-2xl font-bold mb-4">Related Product</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
            {displayedProducts.map((item, i) =>
              isLoading ? (
                <ProductCardSkeleton key={i} />
              ) : (
                <ProductCard product={item} key={item.id} />
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default RelatedProduct;

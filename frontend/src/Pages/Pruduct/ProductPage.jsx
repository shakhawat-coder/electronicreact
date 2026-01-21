import React from "react";
import { useGetSingleProductQuery } from "../../Features/Api/Elecronics.Api";
import { useParams } from "react-router-dom";
import ProductGallery from "../../components/PruductPage/ProductGallery";
import PruductDetails from "../../components/PruductPage/PruductDetails";
import ProductDescription from "../../components/PruductPage/ProductDescription";
import ProductReview from "../../components/PruductPage/ProductReview";
import ProductDetailsSkeleton from "../../components/commonComponents/ProductDetailsSkeleton";
import RelatedProduct from "../../components/PruductPage/RelatedProduct";



const ProductPage = () => {
  const { id } = useParams();

  const { data, error, isLoading } = useGetSingleProductQuery(id);
  console.log("data", data);
  const pruductImage = data?.images || [];
  const pruductDescription = { ...(data || {}) };
  delete pruductDescription.images;
  const productReview = data?.reviews || [];
  const relatedProductCategory = data?.category || "";



  return (
    <>
      {isLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <>
          <div className="container mx-auto section_gap ">
            <div className="grid grid-cols-12 gap-5 px-5">
              <div className="col-span-12 md:col-span-6">
                <ProductGallery pruductImage={pruductImage} />
              </div>
              <div className="col-span-12 md:col-span-6">
                <PruductDetails product={data} />
              </div>
            </div>
          </div>
          <div className="my-10 bg-blue-50 section_gap">
            <div className="container mx-auto bg-white py-12 px-10 rounded">
              <ProductDescription />
            </div>
          </div>
          <ProductReview productReview={productReview} />
          <RelatedProduct
            relatedProductCategory={relatedProductCategory}
            excludedProductId={id}
          />
        </>
      )}
    </>
  );
};

export default ProductPage;

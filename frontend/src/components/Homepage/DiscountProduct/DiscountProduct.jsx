import React from 'react'
import { useGetFeaturedProductsQuery } from '../../../Features/Api/Elecronics.Api';
import ProductCardSkeleton from '../../commonComponents/ProductCardSkeleton';
import ProductCard from '../../commonComponents/ProductCard';

const DiscountProduct = () => {
    const { data, isLoading, isError } = useGetFeaturedProductsQuery();
    const discountProduct = data?.products;
    // console.log("discountProduct", discountProduct);
    return (
        <>
            <div className="section_gap">
                <div className="container mx-auto">
                    <h2 className="text-2xl font-bold mb-4">Discount Up to -50%</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
                        {(isLoading ? Array.from({ length: 8 }) : discountProduct)?.slice(0, 4).map((item, i) =>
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

    )
}

export default DiscountProduct
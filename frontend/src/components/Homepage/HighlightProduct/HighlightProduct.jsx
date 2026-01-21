import React from 'react'
import HighlightCard from './HighlightCard'
import { useGetFeaturedProductsQuery } from '../../../Features/Api/Elecronics.Api';


const HighlightProduct = ({ highlightProduct }) => {
    const { data, isLoading, isError } = useGetFeaturedProductsQuery();
    const featured = data?.products;
    // console.log("featured", featured);
    return (
        <>
            <div className="section_gap">
                <div className="max-w-[1500px] mx-auto">
                    <HighlightCard highlightProduct={featured} />
                </div>
            </div>
        </>
    )
}

export default HighlightProduct
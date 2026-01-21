import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom';
import Button from '../../components/commonComponents/Button';
import ProductCard from '../../components/commonComponents/ProductCard';
import { removeWishList } from '../../Features/allslice/wishListSlice';
import { FaXmark } from "react-icons/fa6";

const WishList = () => {
    const dispatch = useDispatch()
    const wishListItems = useSelector((state) => state?.wishlist?.value);
    console.log("wishListItems in WishList:", wishListItems);

    const handleRemoveWishlist = (item) => {
        dispatch(removeWishList(item));
        const updatedItems = wishListItems.filter(i => i.id !== item.id);
        localStorage.setItem("wishlistItems", JSON.stringify(updatedItems));
        localStorage.setItem("wishlistQuantity", (updatedItems.length).toString());
    };
    return (
        <>
            <div className='container mx-auto section_gap'>
                <div className="px-3">
                    <h2 className='text-3xl font-semibold mb-6'>My Wishlist</h2>
                    {wishListItems.length === 0 ? (
                        <p className='text-lg text-gray-600'>Your wishlist is empty.</p>
                    ) : (
                        <div className='grid grid-cols-2  md:grid-cols-4 gap-3 lg:gap-6'>
                            {wishListItems.map((item, i) => (
                                <div key={i} className="col-span-1 relative">
                                    <ProductCard product={item} hideWishlistButton={true} />
                                    <button
                                        title="Remove"
                                        className="absolute -top-5 -right-3 mt-2 mr-2 bg-red-600 rounded-full p-1 text-white hover:bg-red-700 transition duration-300"
                                        onClick={() => handleRemoveWishlist(item)}
                                    >
                                        <FaXmark className="text-xl" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default WishList
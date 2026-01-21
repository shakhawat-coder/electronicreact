import React from "react";
// import Button from "../commonComponents/Button";
import { FaRegHeart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Features/allslice/cartSlice";
import Button from "./Button";
import {
  addWishList,
  removeWishList,
} from "../../Features/allslice/wishListSlice";
const ProductCard = ({ product, hideWishlistButton }) => {
  const dispatch = useDispatch();
  // console.log(product);

  const cartItem = useSelector((state) => state?.cart?.value);
  const wishListItems = useSelector((state) => state?.wishlist?.value);
  // console.log("Cart items:", cartItem);

  const handleAddtoCart = (item) => {
    const isWishlisted = wishListItems.some(
      (wishItem) => wishItem.id === item.id
    );
    if (isWishlisted) {
      dispatch(removeWishList(item));
    }
    dispatch(addToCart(item));
    console.log("Product added to cart:", item);
  };
  const handleWishlist = (item) => {
    dispatch(addWishList(item));
    console.log("Wishlist clicked for item:", item);
  };

  return (
    <>
      <div className="bg-gray-200 p-4 rounded-lg ">
        <div className="flex justify-between">
          <div>
            {product.discountPercentage > 0 && (
              <span className="bg-red-500 text-white text-xs md:text-sm px-2 py-1 rounded">
                - {product.discountPercentage}%
              </span>
            )}
          </div>
          <div>
            {!hideWishlistButton && (
              <div className="mb-2">
                <FaRegHeart
                  className="ms-auto text-gray-500 text-3xl hover:text-red-500 cursor-pointer"
                  onClick={() => handleWishlist(product)}
                />
              </div>
            )}
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <div className="aspect-w-1 aspect-h-1 mx-auto">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-full object-contain mb-4"
            />
          </div>
        </Link>

        <div className="text-center">
          <Link
            to={`/product/${product.id}`}
            className="text-base md:text-lg font-semibold mb-2 truncate block"
          >
            {product.title}
          </Link>
          <p className="text-gray-800 text-lg md:text-2xl leading-6 font-semibold my-2 md:my-4">
            ${product.price}
          </p>
        </div>
        <Button
          name="Add to Cart"
          className="text-white bg-black w-full py-2 sm:py-3"
          onClick={() => handleAddtoCart(product)}
        />
        {/* <button
          className="text-white bg-black w-full py-3"
          onClick={() => handleAddtoCart(product)}
        >
          Add to Cart
        </button> */}
      </div>
    </>
  );
};

export default ProductCard;

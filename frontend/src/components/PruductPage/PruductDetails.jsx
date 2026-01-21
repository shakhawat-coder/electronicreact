import React, { useState } from "react";
import useCalculateDiscount from "../../hooks/useCalculateDiscount";
import Button from "../commonComponents/Button";
import { FaShippingFast } from "react-icons/fa";
import { GoVerified } from "react-icons/go";
import { CiShop } from "react-icons/ci";

import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../Features/allslice/cartSlice";
import { addWishList } from "../../Features/allslice/wishListSlice";

const PruductDetails = ({ product }) => {
  const colors = ["#f6fe", "#000000"];
  const [color, setColor] = useState(colors[0]);
  const [isShowMore, setIsShowMore] = useState(false);
  const text = product.description || "";
  const maxLength = 100;
  console.log("pruductDescription", product);

  const dispatch = useDispatch();

  const handleAddtoCart = (item) => {
    dispatch(addToCart(item));
    console.log("Product added to cart:", item);
    console.log("clicked");
  };
  const handleWishlist = (item) => {
    dispatch(addWishList(item));
  }
  return (
    <>
      <div className="">
        <h3 className="text-3xl md:text-[40px] font-bold leading-10 pb-5">
          {product.title}
        </h3>
        <div className="flex items-center gap-x-3 cursor-pointer">
          <span className="text-lg text-red-500 font-medium inline-block">
            $
            {useCalculateDiscount(
              product?.price,
              product?.discountPercentage
            ).toFixed(2)}
          </span>
          <span className="text-lg text-gray-400 line-through">
            {product ? product.price : "00.00"}
          </span>
        </div>
        {colors ? (
          <div className="flex gap-4 mt-4 items-center">
            <span>Select Color:</span>
            <div className="flex items-center gap-3 ">
              {colors.map((color, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-full"
                  style={{ backgroundColor: color }}
                  onClick={setColor}
                ></div>
              ))}
              {/* <div className={`w-8 h-8 rounded-full bg-${colors[0]}`}></div> */}
              {/* <div className="w-8 h-8 rounded-full bg-yellow-700"></div>
              <div className="w-8 h-8 rounded-full bg-blue-500"></div> */}
            </div>
          </div>
        ) : (
          ""
        )}

        <div className="flex flex-wrap gap-4 mt-4 items-center">
          {product.dimensions &&
            Object.entries(product.dimensions).map(
              ([key, value]) => (
                <div key={key} className="flex gap-4 mt-4 items-center">
                  <div className="bg-gray-200 py-2 px-6 rounded">
                    <p className="capitalize">{key}</p>
                    <p>{value} cm</p>
                  </div>
                </div>
              )
            )}
        </div>

        <div className="mt-4">
          <p className="text-gray-700">
            {isShowMore ? text : text.slice(0, maxLength)}
            {text.length > maxLength && (
              <span
                className="text-blue-600 cursor-pointer ml-2 hover:underline"
                onClick={() => setIsShowMore(!isShowMore)}
              >
                {isShowMore ? " Show less" : "... Show more"}
              </span>
            )}
          </p>
        </div>
        <div className="flex gap-5 mt-8">
          <Button
            name="Add to Wishlist"
            className="border text-black py-4 w-full hover:bg-black hover:text-white "
            onClick={() => handleWishlist(product)}
          />
          <Button
            name="Add to Cart"
            className="border bg-black text-white py-4 w-full hover:bg-white hover:text-black"
            onClick={() => handleAddtoCart(product)}
          />
        </div>
        <div className="flex flex-wrap gap-4 md:gap-8 mt-8">
          <div className="bg-gray-100 py-2 px-4 rounded flex gap-4 items-center">
            <FaShippingFast className="text-2xl" />
            <div>
              <p className="capitalize">Free Shipping</p>
              <p>{product.shippingInformation}</p>
            </div>
          </div>
          <div className="bg-gray-100 py-2 px-6 rounded  flex gap-4 items-center">
            <CiShop className="text-2xl" />
            <div>
              <p className="capitalize">Availability</p>
              <p>{product.availabilityStatus}</p>
            </div>
          </div>
          <div className="bg-gray-100 py-2 px-6 rounded  flex gap-4 items-center">
            <GoVerified className="text-2xl" />
            <div>
              <p className="capitalize">Warranty</p>
              <p>{product.warrantyInformation}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PruductDetails;

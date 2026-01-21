import React from "react";
import Button from "../../commonComponents/Button";
import bannerimag from "/bannerImage.png";
import { useGetSingleProductQuery } from "../../../Features/Api/Elecronics.Api";
import { Link } from "react-router-dom";
const Banner = () => {
  const { data, isLoading, isError } = useGetSingleProductQuery(123);
  console.log("Banner product data:", data);

  return (
    <>
      <div className="flex flex-col items-center relative justify-center overflow-hidden py-20 lg:py-44 bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-12">
            <div className="col-span-8 lg:col-span-7 z-10">
              <div className=" ">
                <h6 className="text-lg sm:text-xl md:text-2xl text-white font-semibold">
                  Pro.Beyond.
                </h6>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl text-white font-thin leading-tight">
                  iPhone 14 <span className="font-bold">Pro</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-[#909090] font-medium max-w-md mx-auto md:mx-0">
                  Created to change everything for the better. For everyone.
                </p>
                <div>
                  <Link to={`/product/${data?.id || ""}`}>
                    <Button name="Shop Now" className="py-3 mt-3 px-8 border-white  text-white hover:bg-gray-200" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-span-4 lg:col-span-5">
              <div className="absolute bottom-0 -right-6 sm:right-1/12">
                <picture>
                  <img
                    src={bannerimag}
                    alt={bannerimag}
                    className="object-contain w-50 md:w-70 lg:w-100 "
                  />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;

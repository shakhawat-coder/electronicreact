import React from "react";

const ProductDetailsSkeleton = () => {
  return (
    <div className="container mx-auto py-20 animate-pulse">
      <div className="grid grid-cols-12 gap-10">
        {/* Left - Product Images */}
        <div className="col-span-7 flex gap-6">
          {/* Thumbnail list */}
          <div className="w-32 space-y-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 w-32 bg-gray-300 rounded-md"></div>
            ))}
          </div>
          {/* Main Image */}
          <div className="flex-1">
            <div className="w-[500px] h-[500px] bg-gray-300 rounded-md"></div>
          </div>
        </div>

        {/* Right - Product Details */}
        <div className="col-span-5 space-y-6">
          {/* Title */}
          <div className="h-8 bg-gray-300 w-3/4 rounded"></div>

          {/* Price */}
          <div className="flex gap-3">
            <div className="h-6 w-24 bg-gray-300 rounded"></div>
            <div className="h-6 w-16 bg-gray-200 rounded"></div>
          </div>

          {/* Color Options */}
          <div className="flex items-center gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-8 h-8 bg-gray-300 rounded-full"></div>
            ))}
          </div>

          {/* Dimensions */}
          <div className="flex flex-wrap gap-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-24 h-14 bg-gray-300 rounded"></div>
            ))}
          </div>

          {/* Description */}
          <div className="space-y-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-4 bg-gray-300 rounded w-full"></div>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <div className="h-12 w-full bg-gray-300 rounded"></div>
            <div className="h-12 w-full bg-gray-400 rounded"></div>
          </div>

          {/* Extra Info */}
          <div className="flex gap-6 mt-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex-1 h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsSkeleton;

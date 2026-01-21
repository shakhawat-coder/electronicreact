import React from "react";

const ProductCardSkeleton = () => {
  return (
    <div className="bg-gray-200 p-4 rounded-lg animate-pulse">
      {/* Heart Icon */}
      <div className="mb-2 flex justify-end">
        <div className="w-8 h-8 rounded-full bg-gray-300"></div>
      </div>

      {/* Product Image */}
      <div className="aspect-square mx-auto mb-4 bg-gray-300 rounded"></div>

      {/* Title */}
      <div className="text-center">
        <div className="h-5 w-28 bg-gray-300 mx-auto mb-2 rounded"></div>
        <div className="h-6 w-20 bg-gray-300 mx-auto my-4 rounded"></div>
      </div>

      {/* Button */}
      <div className="h-10 w-full bg-gray-300 rounded"></div>
    </div>
  );
};

export default ProductCardSkeleton;

import React, { useEffect, useState } from "react";
import "react-inner-image-zoom/lib/styles.min.css";
import InnerImageZoom from "react-inner-image-zoom";
const ProductGallery = ({ pruductImage }) => {
  console.log("pruductImage", pruductImage);
  const [initialImage, setInitialImage] = useState(pruductImage?.[0]);
  useEffect(() => {
    if (pruductImage && pruductImage.length > 0) {
      setInitialImage(pruductImage[0]);
    }
  }, [pruductImage]);
  return (
    <>
      <div className="flex gap-5 lg:gap-10">
        <div className="lg:w-32">
          {pruductImage?.map((image, index) => (
            <div key={index} className="w-16 lg:h-32 lg:w-32 border border-gray-300 mb-3 lg:mb-5">
              <img
                src={image}
                alt={`Product ${index + 1}`}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => setInitialImage(image)}
              />
            </div>
          ))}
        </div>
        <div className="w-full">
          <InnerImageZoom
            src={initialImage}
            zoomSrc={initialImage}
            // height={500}
            imgAttributes={{ className: "w-[500px] max-h-[500px]" }}
          // className="w-full max-h-[500px]"
          />
        </div>
      </div>
    </>
  );
};

export default ProductGallery;

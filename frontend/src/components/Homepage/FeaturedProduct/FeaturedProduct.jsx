import React from "react";
import Button from "../../commonComponents/Button";
import macbook from "/macbook_air.png";
import playstation from "/PlayStation.png";
import appleairpods from "/appleairpods.png";
import rolex from "/rolex.webp";
import { Link } from "react-router-dom";

const FeaturedProduct = () => {
  return (
    <>
      <div className="max-w-[1500px] mx-auto hidden md:block overflow-x-hidden">
        <div className="grid grid-cols-12">
          <div className="col-span-12 md:col-span-6">
            <Link
              to={""}
              className="relative bg-white flex items-center gap-10 p-10 overflow-hidden"
            >
              <div className="max-w-[340px] z-10 ms-auto me-5">
                <h3 className="text-[49px] font-medium pb-4">Playstation 5</h3>
                <p className="text-sm text-gray-600 font-normal pb-6">
                  Incredibly powerful CPUs, GPUs, and an SSD with integrated I/O
                  will redefine your PlayStation experience.
                </p>
              </div>
              <div className="absolute -left-10 w-[300px]">
                <picture>
                  <img
                    src={playstation}
                    alt="Playstation 5"
                    className="w-full h-auto object-cover"
                  />
                </picture>
              </div>
            </Link>
            <div className="grid grid-cols-2">
              <div className="col-span-1">
                <Link
                  to={`/shop/mobile-accessories?brand=Apple`}
                  className="relative bg-gray-200 flex items-center gap-10 p-10 overflow-hidden"
                >
                  <div className="max-w-[140px] ms-auto me-5">
                    <h2 className="text-[29px] font-medium pb-4">
                      Apple AirPods Max
                    </h2>
                    <p className="text-sm text-gray-600 font-normal pb-6">
                      Computational audio. Listen, it's powerful
                    </p>
                  </div>
                  <div className="absolute -left-24 w-[200px]">
                    <picture>
                      <img
                        src={appleairpods}
                        alt="Apple Airpods"
                        className="w-full h-auto object-cover"
                      />
                    </picture>
                  </div>
                </Link>
              </div>
              <div className="col-span-1">
                <Link
                  to={`/shop/mens-watches?brand=Rolex`}
                  className="relative h-full bg-gray-700 flex items-center gap-10 p-10 overflow-hidden"
                >
                  <div className="max-w-[140px] text-white ms-auto me-5">
                    <h2 className="text-[29px] font-medium pb-4">
                      Rolex
                    </h2>
                    <p className="text-sm text-white font-normal pb-6">
                      Rolex, where precision meets luxury
                    </p>
                  </div>
                  <div className="absolute -left-32 w-[300px]">
                    <picture>
                      <img
                        src={rolex}
                        alt="Apple Vision Pro"
                        className="w-full h-auto object-cover"
                      />
                    </picture>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <div className="col-span-12 md:col-span-6 bg-gray-200 flex items-center gap-10 p-10 overflow-hidden relative">
            <div className="max-w-[340px]">
              <h2 className="text-[64px] font-thin pb-4">
                Macbook <span className="font-bold">Air</span>
              </h2>
              <p className="text-sm text-gray-600 font-normal pb-6">
                The new 15‑inch MacBook Air makes room for more of what you love
                with a spacious Liquid Retina display.
              </p>
              <Link to={"/product/78"}>
                {" "}
                <Button
                  name="Shop Now"
                  className="border border-black text-black"
                />
              </Link>
            </div>
            <div className="absolute -right-60 w-[600px]">
              <picture>
                <img
                  src={macbook}
                  alt="Macbook Air"
                  className="w-full h-auto object-cover"
                />
              </picture>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FeaturedProduct;

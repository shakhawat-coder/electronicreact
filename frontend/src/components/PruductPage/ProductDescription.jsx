import React from "react";

const ProductDescription = () => {
  return (
    <>
      <div className="">
        <span className="text-2xl font-medium leading-8">Details</span>
        <p className="text-sm font-medium leading-4 text-black/50 py-8">
          Just as a book is judged by its cover, the first thing you notice when
          you pick up a modern smartphone is the display. Nothing surprising,
          because advanced technologies allow you to practically level the
          display frames and cutouts for the front camera and speaker, leaving
          no room for bold design solutions. And how good that in such realities
          Apple everything is fine with displays. Both critics and mass
          consumers always praise the quality of the picture provided by the
          products of the Californian brand. And last year's 6.7-inch Retina
          panels, which had ProMotion, caused real admiration for many.
        </p>
        <span className="text-xl font-medium leading-8">Screen</span>
        <ul className="mb-8">
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>Screen diagonal</span> <span>6.7"</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>The screen resolution</span> <span>2796x1290</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>The screen refresh rate</span> <span>120 Hz</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>The pixel density</span> <span>460ppi</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>Screen type</span> <span>OLED</span>
          </li>
        </ul>
        <span className="text-xl font-medium leading-8 ">CPU</span>
        <ul>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>Chipset</span> <span>Apple A15 Bionic</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>Number of cores</span> <span>6</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>Number of threads</span> <span>12</span>
          </li>
          <li className="flex justify-between border-b border-black/10 py-4">
            <span>GPU</span> <span>Apple GPU</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default ProductDescription;

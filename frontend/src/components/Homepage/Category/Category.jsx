import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import camera from "/category/camera.png"
import smartwatch from "/category/smartwatch.png"
import smartphone from "/category/smartphone.png"
import monitor from "/category/monitor.png"
import headphones from "/category/headphones.png"
import accessories from "/category/accessories.png"
import Console from "/category/console.png"
import { Link } from "react-router-dom";
import { useGetAllCategoriesQuery } from "../../../Features/Api/Elecronics.Api";
const Category = () => {
  const { data, isLoading, isError } = useGetAllCategoriesQuery();
  console.log("category", data);

  const electronicsKeywords = ["smartphones", "laptops", "mens-watches", "mobile-accessories", "tablets", "womens-watches"];


  const category = [
    { id: 1, name: "Mobile", image: smartphone, slug: "smartphones" },
    { id: 2, name: "Smart Watch", image: smartwatch, slug: "mens-watches" },
    { id: 3, name: "Camera", image: camera, slug: "tablets" },
    { id: 4, name: "Computer", image: monitor, slug: "laptops" },
    { id: 5, name: "Headphone", image: headphones, slug: "mobile-accessories" },
    { id: 6, name: "Accessories", image: accessories, slug: "mobile-accessories" },
    { id: 7, name: "Gaming", image: Console, slug: "mobile-accessories" },

  ]
  let sliderRef = useRef(null);
  const next = () => {
    sliderRef.slickNext();
  };
  const previous = () => {
    sliderRef.slickPrev();
  };
  var settings = {
    // dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 400,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (

    <>
      <div className="section_gap container mx-auto">
        <div className="flex justify-between px-4">
          <h2 className="text-2xl font-semibold mb-6">Brows by Category</h2>
          <div className="flex gap-5">
            <button className="" onClick={previous}><FaChevronLeft /> </button>
            <button className="" onClick={next}> <FaChevronRight /></button>
          </div>
        </div>

        <Slider ref={slider => {
          sliderRef = slider;
        }} {...settings}>
          {category.map((item) => (
            <div key={item.id} className="p-1 lg:p-3">
              <Link to={`/shop/${item.slug}`} className="border p-3 sm:p-4 rounded-lg flex flex-col items-center">
                <img src={item.image} alt={item.name} className="w-12 h-12" />
                <p className="text-xs md:text-base font-medium leading-6 mt-2">{item.name}</p>
              </Link>
            </div>
          ))}
        </Slider>
      </div>
    </>
  );
};

export default Category;

import React from "react";
import Banner from "../../components/Homepage/Banner/Banner";
import FeaturedProduct from "../../components/Homepage/FeaturedProduct/FeaturedProduct";
import Category from "../../components/Homepage/Category/Category";
import Products from "../../components/Homepage/Products/Products";
import HighlightProduct from "../../components/Homepage/HighlightProduct/HighlightProduct";
import DiscountProduct from "../../components/Homepage/DiscountProduct/DiscountProduct";
import FooterBanner from "../../components/Homepage/FooterBanner/FooterBanner";

const Home = () => {
  return (
    <>
      <Banner />
      <FeaturedProduct />
      <Category />
      <Products />
      <HighlightProduct />
      <DiscountProduct />
      <FooterBanner />
    </>
  );
};

export default Home;

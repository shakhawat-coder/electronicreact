// src/components/common/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaXTwitter } from "react-icons/fa6";
import { FaFacebookF, FaTiktok, FaInstagram } from "react-icons/fa";

const buyerAssistanceLinks = [
  {
    name: "Find an order",
    link: "/track-order",
  },
  {
    name: "Shipping and delivery",
    link: "/shipping-delivery",
  },
  {
    name: "Returns and refunds",
    link: "/returns-refunds",
  },
  {
    name: "Contact us",
    link: "/contact",
  }
];
const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-6 md:px-10 lg:px-16">
      <div className="container mx-auto">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 text-center sm:text-left">
          {/* Brand Info */}
          <div className="sm:col-span-2 md:col-span-5 flex flex-col items-center sm:items-start">
            <Link to="/" className="text-3xl font-semibold">
              cyber
            </Link>
            <p className="text-sm pt-4 max-w-xs sm:max-w-sm md:max-w-md text-gray-300 leading-relaxed">
              We are a residential interior design firm located in Portland. Our boutique-studio offers more than.
            </p>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="text-xl md:text-2xl font-semibold">Services</h4>
            <ul className="flex flex-col gap-2 pt-4">
              {[
                "Bonus program",
                "Gift cards",
                "Credit and payment",
                "Service contracts",
                "Non-cash account",
                "Payment",
              ].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Assistance */}
          <div className="md:col-span-4">
            <h4 className="text-xl md:text-2xl font-semibold">Assistance to the buyer</h4>
            <ul className="flex flex-col gap-2 pt-4">
              {buyerAssistanceLinks.map((item) => (
                <li key={item.name}>
                  <Link to={item.link} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-start gap-6 pt-10">
          <Link to="#" className="text-2xl hover:text-gray-400 transition-colors">
            <FaXTwitter />
          </Link>
          <Link to="#" className="text-2xl hover:text-gray-400 transition-colors">
            <FaFacebookF />
          </Link>
          <Link to="#" className="text-2xl hover:text-gray-400 transition-colors">
            <FaTiktok />
          </Link>
          <Link to="#" className="text-2xl hover:text-gray-400 transition-colors">
            <FaInstagram />
          </Link>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Cyber Store. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

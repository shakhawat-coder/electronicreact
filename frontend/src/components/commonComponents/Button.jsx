import React from "react";

const Button = ({ className = "text-white", name = "Shop Now", onClick }) => {
  return (
    <>
      <button
        className={`${className} rounded font-medium py-3 px-2 sm:px-4 border cursor-pointer  transition-all duration-300 `}
        onClick={onClick}
      >
        {name}
      </button>
    </>
  );
};

export default Button;

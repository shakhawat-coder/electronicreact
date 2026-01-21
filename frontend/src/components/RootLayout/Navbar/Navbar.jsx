import React, { useState, useEffect } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaRegHeart, FaRegUser, FaBars, FaTimes } from "react-icons/fa";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useSelector } from "react-redux";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navlink = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "Blog", path: "/blog" },
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    const trimmed = value.trim();
    if (trimmed !== "") navigate(`/search?q=${encodeURIComponent(value)}`);
    else navigate(`/search`);
  };

  const cartItems = useSelector((state) => state?.cart?.totalQuantity);
  const wishListItems = useSelector((state) => state?.wishlist?.totalWishlist);

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const userName = loggedInUser?.name || "User";
  const userImage = loggedInUser?.image;

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
    alert("Logged out successfully!");
  };

  // Close menu on path change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Close menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Disable scroll behind menu
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="py-3 sticky top-0 w-full z-50 bg-white shadow">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between gap-3">
            {/* Logo */}
            <Link to="/" className="text-3xl font-bold">
              cyber
            </Link>

            {/* Search bar (always visible) */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative flex-1 max-w-md  sm:block"
            >
              <IoSearchOutline className="absolute top-1/2 left-3 transform -translate-y-1/2 text-gray-700" />
              <input
                className="pl-10 w-full py-2 bg-gray-200 rounded-md focus:outline-none"
                type="text"
                placeholder="Search"
                value={search}
                onChange={handleSearchChange}
              />
            </form>

            {/* Hamburger (mobile) */}
            <button
              className="md:hidden text-lg ml-2 z-50"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <FaTimes /> : <FaBars />}
            </button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-x-8">
              {navlink.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-base font-medium text-black opacity-70 hover:opacity-100 transition"
                >
                  {link.name}
                </Link>
              ))}

              <div className="flex gap-x-5 items-center">
                <Link to="/wishlist" className="relative">
                  <FaRegHeart className="text-lg" />
                  {wishListItems > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {wishListItems > 9 ? "9+" : wishListItems}
                    </span>
                  )}
                </Link>

                <Link to="/cart" className="relative">
                  <MdOutlineShoppingCart className="text-lg" />
                  {cartItems > 0 && (
                    <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                      {cartItems > 9 ? "9+" : cartItems}
                    </span>
                  )}
                </Link>

                {loggedInUser ? (
                  <div className="relative">
                    <button
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 text-black text-base font-bold"
                    >
                      {userImage ? (
                        <img
                          src={userImage}
                          alt="Profile"
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      ) : (
                        <span>
                          {userName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .substring(0, 2)
                            .toUpperCase()}
                        </span>
                      )}
                    </button>

                    {dropdownOpen && (
                      <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-50">
                        <Link
                          to="/profile"
                          className="block px-4 py-2 text-black hover:bg-gray-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Profile
                        </Link>
                        <button
                          onClick={() => {
                            setDropdownOpen(false);
                            handleLogout();
                          }}
                          className="block w-full text-left px-4 py-2 text-black hover:bg-gray-100"
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link to="/login">
                    <FaRegUser className="text-lg" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu - Slides Down Below Navbar */}
        <div
          className={`absolute left-0 w-full  bg-white z-40 transform transition-all duration-500 ease-in-out md:hidden overflow-hidden ${menuOpen ? "max-h-[calc(100vh-52px)]  overflow-y-scroll opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className=" flex flex-col items-center justify-center py-6 pb-10 space-y-6 text-lg font-medium">
            {navlink.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="text-gray-800 hover:text-black transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Bottom Navbar for Mobile */}
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-inner border-t md:hidden z-50">
        <div className="flex justify-around items-center py-2">
          <Link to="/wishlist" className="relative flex flex-col items-center">
            <FaRegHeart className="text-xl" />
            {wishListItems > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {wishListItems > 9 ? "9+" : wishListItems}
              </span>
            )}
            <span className="text-xs">Wishlist</span>
          </Link>

          <Link to="/cart" className="relative flex flex-col items-center">
            <MdOutlineShoppingCart className="text-xl" />
            {cartItems > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
                {cartItems > 9 ? "9+" : cartItems}
              </span>
            )}
            <span className="text-xs">Cart</span>
          </Link>

          {loggedInUser ? (
            <Link to="/profile" className="flex flex-col items-center">
              <FaRegUser className="text-xl" />
              <span className="text-xs">Profile</span>
            </Link>
          ) : (
            <Link to="/login" className="flex flex-col items-center">
              <FaRegUser className="text-xl" />
              <span className="text-xs">Login</span>
            </Link>
          )}
        </div>
      </div>
    </>
  );
};

export default Navbar;

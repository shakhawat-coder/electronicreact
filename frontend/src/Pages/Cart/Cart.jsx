import React from "react";
import { RxCross2 } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
// import Button from "../../components/CommonComponents/Button";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  decreaseCart,
  removeCart,
  getTotal,
} from "../../Features/allslice/cartSlice";
import useCalculateDiscount from "../../hooks/useCalculateDiscount";
import Button from "../../components/commonComponents/Button";
const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state?.cart);
  const cartItems = cart?.value;
  console.log("cartItems in Cart page:", cartItems);

  const handleIncrease = (item) => {
    dispatch(addToCart(item));
    dispatch(getTotal());
  };
  const handleDecrease = (item) => {
    dispatch(decreaseCart(item));
    dispatch(getTotal());
  };
  const handleRemoveCart = (item) => {
    dispatch(removeCart(item));
    dispatch(getTotal());
  };
  const navigate = useNavigate();

  const handleProceed = () => {
    try {
      const loggedIn = JSON.parse(localStorage.getItem('loggedInUser'));
      if (loggedIn && loggedIn.email) {
        navigate('/checkout');
      } else {
        navigate('/login');
      }
    } catch (e) {
      navigate('/login');
    }
  };
  return (
    <>
      <div className="container mx-auto section_gap">
        <div className="grid grid-cols-2 gap-10 px-3">
          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-3xl font-semibold mb-4">Shopping Cart</h2>
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center mt-20">
                <p className="text-gray-600 pb-5">Your cart is empty.</p>
                <Link to="/">
                  <Button
                    name="Continue Shopping"
                    className="bg-black text-white"
                  />
                </Link>
              </div>
            ) : (
              <ul>
                {cartItems.map((item) => (
                  <li
                    key={item.id}
                    className="mb-4 border-b border-gray-200 pb-4"
                  >
                    <div className="flex gap-4 items-center">
                      <Link
                        to={`/product/${item.id}`}
                        className="flex items-center gap-4 group"
                      >
                        <div className="w-22 h-22">
                          <picture>
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </picture>
                        </div>
                      </Link>


                      <div className="flex justify-between w-full">
                        <div className="sm:flex lg:block xl:flex w-full items-center justify-between">
                          <Link
                            to={`/product/${item.id}`}
                            className="line-clamp-1"
                          >

                            <p className="text-gray-600 text-base group-hover:text-blue-600">
                              {item.title}
                            </p>
                          </Link>
                          <div className="sm:flex lg:block xl:flex items-center  gap-6">
                            <div className="flex py-2 t">
                              <button
                                className="cursor-pointer text-2xl"
                                onClick={() => handleDecrease(item)}
                              >
                                -
                              </button>
                              <span className="mx-2 py-2 px-4 rounded border border-gray-200">
                                {item.quantity}
                              </span>
                              <button
                                className="cursor-pointer text-2xl"
                                onClick={() => handleIncrease(item)}
                              >
                                +
                              </button>
                            </div>

                            <p className="text-gray-600 text-base">
                              $
                              {(
                                useCalculateDiscount(
                                  item.price,
                                  item.discountPercentage
                                ) * item.quantity
                              ).toFixed(2)}
                            </p>

                          </div>


                        </div>
                        <button
                          className="text-red-500 sm:ps-5 float-end cursor-pointer"
                          onClick={() => handleRemoveCart(item)}
                        >
                          <RxCross2 />
                        </button>
                      </div>

                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="col-span-2 lg:col-span-1">
            <div className="border border-gray-200 rounded p-10">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Quntity</span>
                <span className="text-gray-600">{cart?.totalQuantity}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-600">
                  ${cart?.totalAmount.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Tax</span>
                <span className="text-gray-600">$0</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Shipping</span>
                <span className="text-gray-600">$0</span>
              </div>
              <hr className="my-4 bg-gray-300" />
              <div className="flex justify-between mb-4">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-semibold">
                  ${cart?.totalAmount.toFixed(2)}
                </span>
              </div>
              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={handleProceed}
                  className="w-full px-3 bg-black text-white py-3 rounded hover:bg-gray-800 transition duration-300"
                >
                  Proceed to Checkout
                </button>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;

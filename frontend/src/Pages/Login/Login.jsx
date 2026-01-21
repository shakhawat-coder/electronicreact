import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import Button from "../../components/commonComponents/Button";
import LoginImage from "/login.jpg";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate(); // For redirecting after login

  // Formik setup for form handling and validation
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .matches(
          /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
          "Enter a valid email address",
        )
        .required("Required"),
      password: Yup.string().required("Required"),
    }),
    onSubmit: (values) => {
      // Retrieve users from localStorage
      const users = JSON.parse(localStorage.getItem("users")) || [];

      // Find user with matching email
      const user = users.find((user) => user.email === values.email);

      if (!user) {
        // User not found
        formik.setErrors({ email: "No account found with this email" });
        return;
      }

      // Check if password matches
      if (user.password !== values.password) {
        formik.setErrors({ password: "Incorrect password" });
        return;
      }
      // Successful login
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          email: user.email,
          name: user.fullName,
          image: user.image,
        }),
      );
      navigate("/checkout");
    },
  });

  return (
    <div className="container mx-auto section_gap">
      <div className="border border-gray-300 overflow-hidden rounded-lg mx-3 sm:mx-0">
        <div className="grid grid-cols-2 items-center">
          <div className="col-span-2 md:col-span-1">
            <div className=" p-5 md:p-10">
              <h2 className="text-3xl font-semibold mb-6">Login</h2>
              <p className="text-lg text-gray-400">
                Do not have an account,{" "}
                <Link to="/register" className="text-black underline font-bold">
                  Create an account
                </Link>
              </p>

              <form onSubmit={formik.handleSubmit} className="mt-6">
                {/* Email */}
                <div className="mb-4">
                  <label className="block text-gray-700 mb-2" htmlFor="email">
                    Enter Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full border border-gray-300 p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Your Email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                  />
                  {formik.touched.email && formik.errors.email && (
                    <span className="block mt-2 text-red-500">
                      {formik.errors.email}
                    </span>
                  )}
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label
                    className="block text-gray-700 mb-2"
                    htmlFor="password"
                  >
                    Enter Your Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      className="w-full border border-gray-300 p-3 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Your Password"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.password}
                    />
                    {showPassword ? (
                      <FaRegEyeSlash
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    ) : (
                      <FaRegEye
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    )}
                  </div>
                  {formik.touched.password && formik.errors.password && (
                    <span className="block mt-2 text-red-500">
                      {formik.errors.password}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <div className="w-full">
                  <Button
                    type="submit"
                    className="text-white bg-black w-full rounded-full"
                    name="Login"
                  />
                </div>

                {/* Forgot Password */}
                <p className="text-center mt-6">
                  <Link
                    to="/forgot-password"
                    className="text-black underline font-bold"
                  >
                    Forgot Password ?
                  </Link>
                </p>
              </form>
            </div>
          </div>
          <div className="col-span-1 hidden md:block">
            <img src={LoginImage} alt="Loginimage" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

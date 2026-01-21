import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import Button from "../../components/commonComponents/Button";
import RegisterImage from "/register.jpg";

const Register = () => {
  // one object state for both fields
  const [showPassword, setShowPassword] = useState({
    password: false,
    confirmPassword: false,
  });

  const navigate = useNavigate();

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validationSchema: Yup.object({
      fullName: Yup.string()
        .min(3, "Too Short!")
        .max(50, "Too Long!")
        .required("Required"),
      email: Yup.string()
        .email("Invalid email address")
        .matches(
          /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
          "Enter a valid email address"
        )
        .required("Required"),
      password: Yup.string()
        .min(
          8,
          "Password must contain uppercase, lowercase, number, and special character"
        )
        .max(15, "Password must not exceed 15 characters")
        .matches(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          "Must include uppercase, lowercase, number, and special character"
        )
        .required("Required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Required"),
      terms: Yup.boolean().oneOf([true], "You must accept the terms"),
    }),
    onSubmit: (values, { resetForm }) => {
      // Prepare the data to store (excluding confirmPassword)
      const userData = {
        fullName: values.fullName,
        email: values.email,
        password: values.password, // In a real app, hash the password before storing
        terms: values.terms,
      };

      // Retrieve existing users from localStorage or initialize an empty array
      const existingUsers = JSON.parse(localStorage.getItem("users")) || [];

      // Check for duplicate email (optional)
      const emailExists = existingUsers.some(
        (user) => user.email === values.email
      );
      if (emailExists) {
        alert("Email already registered!");
        return;
      }

      // Add new user to the array
      existingUsers.push(userData);

      // Save updated array to localStorage
      localStorage.setItem("users", JSON.stringify(existingUsers));

      // Log the data (for debugging)
      console.log("Stored in localStorage:", JSON.stringify(userData, null, 2));

      // Reset the form after submission
      resetForm();

      // Optional: Notify user of successful registration
      alert("Registration successful!");
      navigate("/login");
    },
  });

  return (
    <div className="container mx-auto section_gap">
      <div className="border border-gray-300 overflow-hidden rounded-lg mx-3 sm:mx-0">
        <div className="grid grid-cols-2 items-center">
          <div className="col-span-2 md:col-span-1">
            <div className="p-5 lg:p-10">
              <h2 className="text-3xl font-semibold mb-6">Register</h2>
              <p className="text-lg text-gray-400">
                Already have an account?{" "}
                <Link to="/login" className="text-black underline font-bold">
                  Login
                </Link>
              </p>

              <form className="mt-6" onSubmit={formik.handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="fullName"
                      className="block text-gray-700 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      className="w-full border border-gray-300 p-3 rounded-full focus:ring-2 focus:ring-blue-500"
                      placeholder="Your Full Name"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      value={formik.values.fullName}
                    />
                    {formik.touched.fullName && formik.errors.fullName && (
                      <span className="block mt-2 text-red-500">
                        {formik.errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="col-span-2 sm:col-span-1">
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full border border-gray-300 p-3 rounded-full focus:ring-2 focus:ring-blue-500"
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
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="password"
                      className="block text-gray-700 mb-2"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword.password ? "text" : "password"}
                        id="password"
                        name="password"
                        className="w-full border border-gray-300 p-3 rounded-full focus:ring-2 focus:ring-blue-500"
                        placeholder="Your Password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.password}
                      />
                      {showPassword.password ? (
                        <FaRegEyeSlash
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                          onClick={() => togglePasswordVisibility("password")}
                        />
                      ) : (
                        <FaRegEye
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                          onClick={() => togglePasswordVisibility("password")}
                        />
                      )}
                    </div>
                    {formik.touched.password && formik.errors.password && (
                      <span className="block mt-2 text-red-500">
                        {formik.errors.password}
                      </span>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div className="col-span-2 sm:col-span-1">
                    <label
                      htmlFor="confirmPassword"
                      className="block text-gray-700 mb-2"
                    >
                      Confirm Password
                    </label>
                    <div className="relative">
                      <input
                        type={
                          showPassword.confirmPassword ? "text" : "password"
                        }
                        id="confirmPassword"
                        name="confirmPassword"
                        className="w-full border border-gray-300 p-3 rounded-full focus:ring-2 focus:ring-blue-500"
                        placeholder="Confirm Your Password"
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.confirmPassword}
                      />
                      {showPassword.confirmPassword ? (
                        <FaRegEyeSlash
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                          onClick={() =>
                            togglePasswordVisibility("confirmPassword")
                          }
                        />
                      ) : (
                        <FaRegEye
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer"
                          onClick={() =>
                            togglePasswordVisibility("confirmPassword")
                          }
                        />
                      )}

                    </div>
                    {formik.touched.confirmPassword &&
                      formik.errors.confirmPassword && (
                        <span className="block mt-2 text-red-500">
                          {formik.errors.confirmPassword}
                        </span>
                      )}
                  </div>
                </div>

                {/* Checkbox */}
                <div className="mt-4">
                  <label className="inline-flex items-center">
                    <input
                      type="checkbox"
                      name="terms"
                      checked={formik.values.terms}
                      onChange={formik.handleChange}
                      className="form-checkbox h-5 w-5 text-blue-600"
                    />
                    <span className="ml-2 text-gray-700">
                      I agree to the{" "}
                      <Link to="#" className="text-blue-600 underline">
                        Terms and Conditions
                      </Link>
                    </span>
                  </label>
                  {formik.touched.terms && formik.errors.terms && (
                    <span className="block text-red-500 text-sm mt-2">
                      {formik.errors.terms}
                    </span>
                  )}
                </div>

                <Button
                  name="Register"
                  type="submit"
                  className={`mt-6 w-full rounded-full text-white ${formik.values.terms &&
                    Object.keys(formik.errors).length === 0
                    ? "bg-black hover:bg-gray-800"
                    : "bg-gray-400 cursor-not-allowed"
                    }`}
                  disabled={
                    !formik.values.terms ||
                    Object.keys(formik.errors).length > 0
                  }
                />
              </form>
            </div>
          </div>
          <div className="md:col-span-1 hidden md:block">
            <div>
              <img src={RegisterImage} alt="Registerimage" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

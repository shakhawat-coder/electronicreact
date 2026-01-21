import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../Features/allslice/cartSlice";
import { useNavigate } from 'react-router-dom';
import { placeOrder } from '../../Features/allslice/orderSlice';
import useCalculateDiscount from '../../hooks/useCalculateDiscount';
// import './Checkout.css';
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));


const Checkout = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const cart = useSelector((state) => state?.cart);
    const cartItems = cart?.value;
    const totalQuantity = cart.totalQuantity;
    const [currentStep, setCurrentStep] = useState(1);


    // Validation schemas for each step
    const step1Validation = Yup.object({
        fullName: Yup.string()
            .required('Name is required')
            .min(2, 'Name must be at least 2 characters'),
        email: Yup.string()
            .email('Invalid email address')
            .required('Email is required'),
        phone: Yup.string()
            .required('Phone number is required')
            .matches(/^[0-9+\-\s()]+$/, 'Invalid phone number format')
    });

    const step2Validation = Yup.object({
        streetAddress: Yup.string()
            .required('Street address is required')
            .min(5, 'Address must be at least 5 characters'),
        townCity: Yup.string()
            .required('Town/City is required'),
        country: Yup.string()
            .required('Country is required'),
        postcode: Yup.string()
            .required('Postcode is required')
            .min(3, 'Postcode must be at least 3 characters')
    });

    const step3Validation = Yup.object({
        cardHolder: Yup.string()
            .required('Card holder name is required')
            .min(2, 'Card holder name must be at least 2 characters'),
        cardNumber: Yup.string()
            .required('Card number is required')
            .matches(/^\d{16}$/, 'Card number must be 16 digits'),
        expiryDate: Yup.string()
            .required('Expiry date is required'),
        //   .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format must be MM/YY'),
        cvv: Yup.string()
            .required('CVV is required')
            .matches(/^\d{3,4}$/, 'CVV must be 3 or 4 digits')
    });

    // Initial values
    const initialValues = {
        // Step 1: Personal Information
        fullName: '',
        email: '',
        phone: '',

        // Step 2: Billing Address
        streetAddress: '',
        townCity: '',
        country: '',
        postcode: '',

        // Step 3: Payment
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        cardHolder: ''
    };

    // Load from localStorage
    const getInitialValues = () => {
        const savedData = localStorage.getItem('checkoutData');
        const baseValues = savedData ? JSON.parse(savedData) : { ...initialValues };

        // If a user is logged in, prefill name/email if not already set
        try {
            if (loggedInUser) {
                if (!baseValues.fullName && (loggedInUser.name || loggedInUser.fullName)) {
                    baseValues.fullName = loggedInUser.name || loggedInUser.fullName;
                }
                if (!baseValues.email && loggedInUser.email) {
                    baseValues.email = loggedInUser.email;
                }
            }
        } catch (e) {
            // ignore parsing errors
        }

        return baseValues;
    };

    const handleNext = (values, errors, setTouched) => {
        let fieldsToValidate = [];

        switch (currentStep) {
            case 1:
                fieldsToValidate = ['fullName', 'email', 'phone'];
                break;
            case 2:
                fieldsToValidate = ['streetAddress', 'townCity', 'country', 'postcode'];
                break;
            case 3:
                fieldsToValidate = ['cardHolder', 'cardNumber', 'expiryDate', 'cvv'];
                break;
            default:
                fieldsToValidate = [];
        }

        // Mark all fields as touched to show errors
        const touchedFields = {};
        fieldsToValidate.forEach(field => {
            touchedFields[field] = true;
        });
        setTouched(touchedFields);

        // Check if current step has any errors or empty fields
        const hasStepErrors = fieldsToValidate.some(field => errors[field] || !values[field]);

        if (!hasStepErrors) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = async (values, { setSubmitting, resetForm }) => {
        console.log('Submitting order:', values, cartItems);
        const orderId = Date.now();
        const orderData = {
            id: orderId,
            userData: values,
            items: cartItems,
            quantity: totalQuantity,
            totalAmount: cart.totalAmount,
            createdAt: new Date().toISOString(),
        };

        setSubmitting(true);

        try {
            // Save order locally (Redux)
            dispatch(placeOrder(orderData));
            dispatch(clearCart());
            const orders = cartItems.map((item) => ({
                name: item.title,
                image_url: item.images[0],
                units: item.qty,
                price: item.price,
            }));

            // Send to your email (notification)
            await emailjs.send(
                'service_vxwcpkc', // from EmailJS
                'template_gp5v137', // template name you created
                {
                    order_id: orderId,
                    user: {
                        name: values.fullName,
                        email: values.email,
                        phone: values.phone,
                        address: `${values.streetAddress}, ${values.townCity}, ${values.country}`,
                    },
                    orders,
                    cost: {
                        subtotal: cart.totalAmount - 5,
                        shipping: 5,
                        tax: 0,
                        total: cart.totalAmount,
                    },
                    createdAt: new Date().toLocaleString(),
                },
                'vAhjwd6HzSa-grOa6'
            );

            alert('Order placed! You will receive a notification email.');
            resetForm({ values: initialValues });
            navigate('/order-summary');
        } catch (error) {
            console.error('Email send failed:', error);
            alert('Order placed, but email failed to send.');
        } finally {
            setSubmitting(false);
        }
    };
    const renderStepIndicator = () => (
        <div className="step-indicator">
            <div className={`step ${currentStep >= 1 ? 'active' : ''}`}>
                <span>1</span>
                <p>Personal</p>
            </div>
            <div className={`step ${currentStep >= 2 ? 'active' : ''}`}>
                <span>2</span>
                <p>Billing</p>
            </div>
            <div className={`step ${currentStep >= 3 ? 'active' : ''}`}>
                <span>3</span>
                <p>Confirmation</p>
            </div>
        </div>
    );


    return (
        <div className="checkout-container">
            <div className="checkout-header">
                <h1>Checkout</h1>
                {renderStepIndicator()}
            </div>

            <div className="checkout-content">
                <div className="form-section">
                    <Formik
                        initialValues={getInitialValues()}
                        validationSchema={Yup.object().shape({
                            ...step1Validation.fields,
                            ...step2Validation.fields,
                            ...step3Validation.fields
                        })}
                        onSubmit={handleSubmit}
                        validateOnMount={false}
                    >
                        {({
                            values,
                            errors,
                            touched,
                            isSubmitting,
                            setTouched,
                            handleBlur,
                            handleChange
                        }) => (
                            <Form>
                                {/* Save form data to localStorage whenever values change */}
                                {useEffect(() => {
                                    localStorage.setItem('checkoutData', JSON.stringify(values));
                                }, [values])}

                                {/* Step 1: Personal Information */}
                                {currentStep === 1 && (
                                    <div className="step-content">
                                        <h2>Personal Information</h2>

                                        <div className="form-group">
                                            <label htmlFor="fullName">Name*</label>
                                            <Field
                                                readOnly
                                                required
                                                type="text"
                                                id="fullName"
                                                name="fullName"
                                                placeholder="Enter your first name"
                                                className={touched.fullName && errors.fullName ? 'error' : ''}
                                            />
                                            <ErrorMessage name="fullName" component="div" className="error-message" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="email">Email Address*</label>
                                            <Field
                                                readOnly
                                                type="email"
                                                id="email"
                                                name="email"
                                                placeholder="Enter your email"
                                                className={touched.email && errors.email ? 'error' : ''}
                                            />
                                            <ErrorMessage name="email" component="div" className="error-message" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="phone">Phone Number*</label>
                                            <Field
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                placeholder="Enter your phone number"
                                                className={touched.phone && errors.phone ? 'error' : ''}
                                            />
                                            <ErrorMessage name="phone" component="div" className="error-message" />
                                        </div>

                                        <div className="button-group">
                                            <button
                                                type="button"
                                                onClick={() => handleNext(values, errors, setTouched)}
                                                className="btn-primary"
                                            >
                                                Next: Billing Address
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 2: Billing Address */}
                                {currentStep === 2 && (
                                    <div className="step-content">
                                        <h2>Billing Address</h2>

                                        <div className="form-group">
                                            <label htmlFor="streetAddress">Street Address*</label>
                                            <Field
                                                type="text"
                                                id="streetAddress"
                                                name="streetAddress"
                                                placeholder="Enter your street address"
                                                className={touched.streetAddress && errors.streetAddress ? 'error' : ''}
                                            />
                                            <ErrorMessage name="streetAddress" component="div" className="error-message" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="townCity">Town / City*</label>
                                            <Field
                                                type="text"
                                                id="townCity"
                                                name="townCity"
                                                placeholder="Enter your town/city"
                                                className={touched.townCity && errors.townCity ? 'error' : ''}
                                            />
                                            <ErrorMessage name="townCity" component="div" className="error-message" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="country">Country*</label>
                                            <Field
                                                type="text"
                                                id="country"
                                                name="country"
                                                placeholder="Enter your country"
                                                className={touched.country && errors.country ? 'error' : ''}
                                            />
                                            <ErrorMessage name="country" component="div" className="error-message" />
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="postcode">Postcode / Zip*</label>
                                            <Field
                                                type="text"
                                                id="postcode"
                                                name="postcode"
                                                placeholder="Enter your postcode"
                                                className={touched.postcode && errors.postcode ? 'error' : ''}
                                            />
                                            <ErrorMessage name="postcode" component="div" className="error-message" />
                                        </div>

                                        <div className="button-group">
                                            <button type="button" onClick={handleBack} className="btn-secondary">
                                                Back
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleNext(values, errors, setTouched)}
                                                className="btn-primary"
                                            >
                                                Next: Payment
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Step 3: Payment & Confirmation */}
                                {currentStep === 3 && (
                                    <div className="step-content">
                                        <h2>Payment & Confirmation</h2>

                                        <div className="payment-section">
                                            <h3>Card Details</h3>

                                            <div className="form-group">
                                                <label htmlFor="cardHolder">Card Holder Name*</label>
                                                <Field
                                                    type="text"
                                                    id="cardHolder"
                                                    name="cardHolder"
                                                    placeholder="Enter card holder name"
                                                    className={touched.cardHolder && errors.cardHolder ? 'error' : ''}
                                                />
                                                <ErrorMessage name="cardHolder" component="div" className="error-message" />
                                            </div>

                                            <div className="form-group">
                                                <label htmlFor="cardNumber">Card Number*</label>
                                                <Field
                                                    type="text"
                                                    id="cardNumber"
                                                    name="cardNumber"
                                                    placeholder="1234 5678 9012 3456"
                                                    className={touched.cardNumber && errors.cardNumber ? 'error' : ''}
                                                />
                                                <ErrorMessage name="cardNumber" component="div" className="error-message" />
                                            </div>

                                            <div className="form-row">
                                                <div className="form-group">
                                                    <label htmlFor="expiryDate">Expiry Date*</label>
                                                    <Field
                                                        type="text"
                                                        id="expiryDate"
                                                        name="expiryDate"
                                                        placeholder="MM/YY"
                                                        className={touched.expiryDate && errors.expiryDate ? 'error' : ''}
                                                    />
                                                    <ErrorMessage name="expiryDate" component="div" className="error-message" />
                                                </div>
                                                <div className="form-group">
                                                    <label htmlFor="cvv">CVV*</label>
                                                    <Field
                                                        type="text"
                                                        id="cvv"
                                                        name="cvv"
                                                        placeholder="123"
                                                        className={touched.cvv && errors.cvv ? 'error' : ''}
                                                    />
                                                    <ErrorMessage name="cvv" component="div" className="error-message" />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="confirmation-section">
                                            <h3>Order Confirmation</h3>
                                            <div className="order-details">
                                                <p><strong>Name:</strong> {values.fullName}</p>
                                                <p><strong>Email:</strong> {values.email}</p>
                                                <p><strong>Phone:</strong> {values.phone}</p>
                                                <p><strong>Address:</strong> {values.streetAddress}, {values.townCity}, {values.country}, {values.postcode}</p>
                                            </div>
                                        </div>

                                        <div className="button-group">
                                            <button type="button" onClick={handleBack} className="btn-secondary">
                                                Back
                                            </button>
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="btn-primary"
                                            >
                                                {isSubmitting ? 'Processing...' : `Place Order`}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </Form>
                        )}
                    </Formik>
                </div>

                <div className="summary-section">
                    <div className=" rounded">
                        <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                        <div className="flex flex-col mb-4">
                            {cartItems?.map((item) => (
                                <div key={item.id} className="flex justify-between mb-2">
                                    <span className="text-gray-800 w-40 truncate">{item.title}  </span>
                                    <div className="flex justify-between w-24">
                                        <span>{item.quantity}</span>
                                        <span className="text-gray-600">$
                                            {(
                                                useCalculateDiscount(
                                                    item.price,
                                                    item.discountPercentage
                                                ) * item.quantity
                                            ).toFixed(2)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
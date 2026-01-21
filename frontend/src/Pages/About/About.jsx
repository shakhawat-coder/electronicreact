import React from "react";
import { FaLeaf, FaShippingFast, FaHeadset, FaRecycle } from "react-icons/fa";

const About = () => {
    return (
        <div className="bg-white text-gray-900">
            {/* Hero */}
            <header className="container mx-auto px-4 py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div>
                        <h1 className="text-3xl lg:text-4xl font-extrabold leading-tight">
                            We build sustainable electronics, for people and the planet
                        </h1>
                        <p className="mt-6 text-lg text-gray-600">
                            At Cyber, we believe great gadgets shouldn't cost the Earth. We source
                            responsibly, design for longevity, and offer affordable products
                            backed by thoughtful support.
                        </p>
                    </div>

                    <div>
                        <img
                            src="https://plus.unsplash.com/premium_photo-1679079456083-9f288e224e96?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870"
                            alt="About - sustainable electronics"
                            className="w-full rounded-lg object-cover shadow-md max-h-96 mx-auto"
                        />
                    </div>
                </div>
            </header>

            {/* Mission & Values */}
            <section id="mission" className="border-t py-12">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold">Our Mission</h2>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                            We design and curate electronics that last. From careful supplier
                            selection to repair-friendly designs, our goal is to reduce waste
                            and give customers great value over time.
                        </p>

                        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <li className="flex items-start gap-3">
                                <FaLeaf className="text-green-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold">Sustainable Sourcing</h4>
                                    <p className="text-gray-600 text-sm">Materials chosen for lower impact.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <FaRecycle className="text-indigo-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold">Repair Friendly</h4>
                                    <p className="text-gray-600 text-sm">We make parts and guides available.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <FaShippingFast className="text-blue-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold">Fast Delivery</h4>
                                    <p className="text-gray-600 text-sm">Reliable shipping, tracked every step.</p>
                                </div>
                            </li>

                            <li className="flex items-start gap-3">
                                <FaHeadset className="text-yellow-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold">Human Support</h4>
                                    <p className="text-gray-600 text-sm">Real people, helpful answers.</p>
                                </div>
                            </li>
                        </ul>
                    </div>

                    <aside className="bg-gray-50 p-6 rounded-lg">
                        <h3 className="font-semibold text-lg">Why customers choose us</h3>
                        <p className="mt-3 text-gray-600 text-sm">
                            Transparent warranties, fair pricing, and a focus on longevity help
                            our customers get the most out of every purchase.
                        </p>
                        <ul className="mt-4 text-sm text-gray-700 space-y-2">
                            <li>30-day returns</li>
                            <li>2-year limited warranty</li>
                            <li>Free technical support</li>
                        </ul>
                    </aside>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-3 gap-3 sm:gap-6 text-center">
                        <div className="p-1 sm:p-6 bg-gray-50 rounded-lg">
                            <div className="text-3xl font-bold">1M+</div>
                            <div className="text-gray-600 mt-2">Products sold</div>
                        </div>
                        <div className="p-1 sm:p-6 bg-gray-50 rounded-lg">
                            <div className="text-3xl font-bold">25K</div>
                            <div className="text-gray-600 mt-2">Happy customers</div>
                        </div>
                        <div className="p-1 sm:p-6 bg-gray-50 rounded-lg">
                            <div className="text-3xl font-bold">98%</div>
                            <div className="text-gray-600 mt-2">Satisfaction</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
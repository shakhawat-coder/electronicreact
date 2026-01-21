import React from 'react'
import Button from '../../components/commonComponents/Button'

const Contact = () => {
    return (
        <>
            <div className="container mx-auto section_gap">
                <div className="border border-gray-300 overflow-hidden rounded-t-lg mx-3 sm:mx-0">
                    <h2 className='text-2xl sm:text-3xl font-semibold bg-gray-400 p-5 text-white '>Get in Touch with Us</h2>
                    <div className="py-5 md:py-15 px-3 md:px-10">
                        <div className='grid grid-cols-12 gap-6'>
                            <div className="col-span-12 md:col-span-5">
                                <div className='mb-6'>
                                    <span className='block font-bold'>Phone</span>
                                    <a href="tel:+8801780551403" className='text-black hover:text-blue-600 transition duration-300'>+8801780551403</a>
                                </div>
                                <div className='mb-6'>
                                    <span className='block font-bold'>Email</span>
                                    <a href="mailto:shakhawathossen188@gmail.com" className='text-black hover:text-blue-600 transition duration-300'>shakhawathossen188@gmail.com</a>
                                </div>
                            </div>
                            <div className="col-span-12 md:col-span-7">
                                <form action="" className="flex gap-5">
                                    <div className="w-full">
                                        <label htmlFor="name" className='block mb-2 font-medium'>Name</label>
                                        <input type="text" id='name' className='w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Your Name' />
                                    </div>
                                    <div className="w-full">
                                        <label htmlFor="email" className='block mb-2 font-medium'>Email</label>
                                        <input type="email" id='email' className='w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Your Email' />
                                    </div>
                                </form>
                                <div className="flex gap-5">
                                    <div className="w-full">
                                        <label htmlFor="phone" className='block mb-2 font-medium'>Phone</label>
                                        <input type="tel" id='phone' className='w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Your Phone Number' />
                                    </div><div className="w-full">
                                        <label htmlFor="subject" className='block mb-2 font-medium'>Subject</label>
                                        <input type="text" id='subject' className='w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Subject' />
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="message" className='block mb-2 font-medium'>Message</label>
                                    <textarea id="message" rows="5" className='w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500' placeholder='Your Message'></textarea>
                                </div>
                                <Button name="Send Message" className='bg-black text-white px-6 py-3 rounded-md hover:bg-gray-800 transition duration-300' />

                            </div>


                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Contact
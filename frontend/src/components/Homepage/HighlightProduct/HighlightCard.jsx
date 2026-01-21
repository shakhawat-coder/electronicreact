import React from 'react'
import Button from '../../commonComponents/Button';
import { Link } from 'react-router-dom';

const HighlightCard = ({ highlightProduct }) => {
    // console.log("highlightProduct", highlightProduct);
    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) {
            return text;
        }
        return text.substring(0, maxLength) + '...';
    };
    return (
        <>
            <div className="">
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-3 md:gap-5">

                    {highlightProduct?.slice(0, 4).map((item, i) => (
                        <div key={i} className="col-span-1">
                            <div className="bg-gray-200 group col-span-1 p-3 mb-4 transition duration-300 hover:bg-gray-600 ">
                                <div className="aspect-square mx-auto">
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="w-full h-full object-contain mb-4"
                                    />
                                </div>
                                <h2 className="text-lg font-semibold mb-2 truncate group-hover:text-white">{item.title}</h2>
                                <p className="text-gray-600 mb-2 group-hover:text-white">{truncateText(item.description, 50)}{item.description.length > 120 && '...'}</p>
                                <Link to={`/product/${item.id}`} >
                                    <Button name="Shop Now" className="text-white group-hover:bg-transparent bg-black w-full py-3 mt-4" />
                                </Link>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </>
    )
}

export default HighlightCard
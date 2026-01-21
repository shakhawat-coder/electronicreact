import React from 'react'
import bannerImg from '/Banner2.png'
import Button from '../../commonComponents/Button'

const FooterBanner = () => {
    return (
        <>
            <div className="section_gap" style={{ backgroundImage: `url(${bannerImg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
                <div className="mx-auto px-2 lg:max-w-2/4 text-center">
                    <h3 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-thin mb-2 leading-tight text-white">
                        Big Summer <span className="font-bold">Sale</span>
                    </h3>
                    <p className="text-base leading-8 text-white pb-10">Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
                    <Button text="Shop Now" className="py-3 px-8 bg-white text-black hover:bg-gray-200" />

                </div>
            </div>
        </>
    )
}

export default FooterBanner
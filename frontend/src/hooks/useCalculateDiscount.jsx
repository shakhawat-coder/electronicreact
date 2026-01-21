import React from 'react'

const useCalculateDiscount = (price = 0, discountPercentage = 0) => {
    const discountAmount = price * (discountPercentage / 100);
    const discountedPrice = price - discountAmount;

    return discountedPrice;


}

export default useCalculateDiscount
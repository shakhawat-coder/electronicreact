import React, { useState } from "react";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
const ProductReview = ({ productReview }) => {
  const [showAll, setShowAll] = useState(false);
  console.log(productReview);
  const totalReviews = productReview.length;

  const average =
    productReview.reduce((sum, r) => sum + r.rating, 0) / totalReviews;
  console.log(average.toFixed(2));

  const renderStars = (value) => {
    const full = Math.floor(value);
    const half = value % 1 >= 0.5;
    return (
      <div className="flex items-center gap-1 text-yellow-500">
        {Array.from({ length: full }).map((_, i) => (
          <FaStar key={`full-${i}`} />
        ))}
        {half && <FaStarHalfAlt />}
        {Array.from({ length: 5 - full - (half ? 1 : 0) }).map((_, i) => (
          <FaRegStar key={`empty-${i}`} />
        ))}
      </div>
    );
  };

  // count ratings 1-5
  const ratingCounts = [1, 2, 3, 4, 5].reduce((acc, rating) => {
    acc[rating] = productReview.filter((r) => r.rating === rating).length;
    return acc;
  }, {});

  const visibleReviews = showAll ? productReview : productReview.slice(0, 2);

  return (
    <>
      <div className="section_gap">
        <div className="container mx-auto px-5">
          <h2 className="text-2xl font-medium mb-5">Reviews</h2>
          <div className="bg-white lg:p-10 rounded">
            <div className="sm:flex items-center gap-x-15 gap-y-5">
              <div className="w-40 h-40 mb-5">
                <div className=" p-10 bg-blue-50 rounded text-center">
                  <span className="text-5xl font-bold">
                    {average.toFixed(2)}
                  </span>
                  <p className="text-sm font-medium text-black/50">
                    of {totalReviews} reviews
                  </p>
                  {renderStars(average)}
                </div>
              </div>
              {/* Right side - breakdown */}
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = ratingCounts[rating] || 0;
                  const percentage = ((count / totalReviews) * 100).toFixed(0);
                  return (
                    <div key={rating} className="flex items-center gap-3">
                      <span className="w-20 text-sm">
                        {rating === 5
                          ? "Excellent"
                          : rating === 4
                          ? "Good"
                          : rating === 3
                          ? "Average"
                          : rating === 2
                          ? "Below Avg"
                          : "Poor"}
                      </span>
                      <div className="flex-1 h-2 bg-gray-200 rounded">
                        <div
                          className="h-2 bg-yellow-500 rounded"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-10 text-sm text-gray-500">
                        {count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
          <form action="">
            <div className="my-10">
              <div className="flex flex-col gap-5">
                <input
                  type="text"
                  placeholder="Leave Comment"
                  className="border p-3 rounded border-gray-300 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          </form>
          <div className="mt-10">
            {visibleReviews.map((review, index) => (
              <div key={index} className="mb-5">
                <div className="bg-gray-200 p-5 rounded mb-2">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-blue-400 rounded-full"></div>
                    <div>
                      {review.reviewerName.toUpperCase()}
                      <div>{renderStars(review.rating)}</div>
                    </div>
                  </div>
                  <p className="text-sm text-black/70 ps-13 pt-5">
                    {review.comment}
                  </p>
                </div>
              </div>
            ))}
            {totalReviews > 2 && (
              <div className="flex items-center justify-center">
                <button
                  className="text-black border p-3 rounded hover:bg-black hover:text-white transition-all duration-300 ease-in-out "
                  onClick={() => setShowAll(!showAll)}
                >
                  {showAll ? "Show Less" : "Show More"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductReview;

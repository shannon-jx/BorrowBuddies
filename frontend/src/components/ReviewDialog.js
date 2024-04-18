import React, { useState } from "react";

const ReviewDialog = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState(""); 

  const openDialog = () => {
    setIsOpen(true);
  };

  const handleCancel = () => {
    setIsOpen(false);
    onClose();
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    // Close the dialog
    setIsOpen(false);
    onClose(); // Call the onClose callback when dialog is closed
  };

  return (
    <>
      {(
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
          <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto ">
            <h2 className="text-lg font-semibold mb-4 flex justify-center">
              Submit a Review!
            </h2>
            <form className="flex flex-col" onSubmit={handleSubmitReview}>
              {/* Star Rating Selector */}
              <div className="flex items-center mb-4 justify-center">
                <span className="mr-2">Rate:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`text-2xl ${
                      star <= rating ? "text-yellow-500" : "text-gray-300"
                    } focus:outline-none`}
                  >
                    ★
                  </button>
                ))}
              </div>

              {/* Review Text Input */}
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                className="border p-2 mb-4"
                rows="4"
                placeholder="Write your review..."
              ></textarea>

              <div className="flex flex-row justify-center pt-10 text-[12px]">
                <button
                  onClick={handleCancel}
                  className="bg-white shadow px-3 py-2 rounded-md ml-2 mr-2"
                >
                  Cancel
                </button>
                <button
                  
                  className="bg-black text-white shadow px-5 py-2 rounded-md ml-2 mr-2"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ReviewDialog;
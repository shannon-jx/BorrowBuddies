import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "../api/axios.js";
import { useAuth } from "../context/AuthContext.js";

const ReviewDialog = ({ orderId, onClose }) => {

    const { user } = useAuth();

    const [rating, setRating] = useState(0);

    const [reviewText, setReviewText] = useState("");

    const handleCancel = () => {
        onClose();
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log(rating, reviewText);
        try {
            const response = await axios.post('/reviews', {
                orderId,
                reviewerId: user.id,
                rating,
                comment: reviewText,
            });
            console.log("Review created:", response.data);
            toast.success('Review submitted successfully!');
            onClose();
        } catch (error) {
            console.error("Error creating review:", error);
            toast.error(error.response.data.message || 'Failed to submit review');
        }
    };

    return (
        <>
            {(
                <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex justify-center items-center">
                    <div className="w-[50%] bg-white p-6 rounded-xl shadow-lg font-poppins mx-auto ">
                        <h2 className="text-lg font-semibold mb-4 flex justify-center">
                            Submit a Review!
                        </h2>
                        <form className="flex flex-col" onSubmit={handleSubmit}>
                            {/* Star Rating Selector */}
                            <div className="flex items-center mb-4 justify-center">
                                <span className="mr-2">Rate:</span>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        type="button"
                                        onClick={() => setRating(star)}
                                        className={`text-2xl ${star <= rating ? "text-yellow-500" : "text-gray-300"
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
                                required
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
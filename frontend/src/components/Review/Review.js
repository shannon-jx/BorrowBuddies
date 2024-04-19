import { useEffect, useState } from "react";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import Avatar from "../Avatar";
import axios from "../../api/axios";

const Review = ({ review }) => {

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    useEffect(() => {
        const fetchReviewerProfilePicture = async () => {
            try {
                const response = await axios.get(`/images/users/${review.reviewer.id}`);
                setProfilePictureURL(response.data.image);
            } catch (error) {
            }
        }
        fetchReviewerProfilePicture();
    }, [review]);

    return (
        <div className="mt-6 flex items-start border-b border-#E4E4E4 h-full ml-4">
            <Avatar src={profilePictureURL} alt={review.reviewer.username} />
            <div className="ml-4 flex flex-col flex-grow">
                {/* Render stars based on review.rating */}
                <div className="flex items-center mb-2">
                    {[...Array(Math.floor(review.rating))].map((_, index) => (
                        <svg
                            key={index}
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 fill-current"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M18.2885 7.64918C18.2362 7.4949 18.1397 7.35934 18.0112 7.25923C17.8827 7.15912 17.7276 7.09884 17.5652 7.08584L12.8144 6.70834L10.7585 2.15751C10.6931 2.01094 10.5866 1.88645 10.4519 1.79906C10.3172 1.71167 10.1602 1.66513 9.99964 1.66504C9.83911 1.66495 9.68198 1.71132 9.54723 1.79856C9.41247 1.8858 9.30584 2.01018 9.2402 2.15668L7.18437 6.70834L2.43354 7.08584C2.27392 7.09849 2.12132 7.15685 1.994 7.25395C1.86668 7.35105 1.77003 7.48278 1.71562 7.63337C1.6612 7.78396 1.65132 7.94704 1.68716 8.1031C1.723 8.25916 1.80304 8.40158 1.9177 8.51334L5.42854 11.9358L4.18687 17.3125C4.14917 17.4753 4.16125 17.6456 4.22155 17.8014C4.28186 17.9572 4.38759 18.0913 4.52504 18.1862C4.66249 18.2812 4.8253 18.3326 4.99236 18.3339C5.15941 18.3352 5.32299 18.2862 5.46187 18.1933L9.99937 15.1683L14.5369 18.1933C14.6788 18.2876 14.8462 18.3361 15.0166 18.3324C15.1869 18.3286 15.352 18.2728 15.4897 18.1724C15.6274 18.0721 15.731 17.9319 15.7867 17.7709C15.8423 17.6099 15.8473 17.4356 15.801 17.2717L14.2769 11.9383L18.0569 8.53668C18.3044 8.31334 18.3952 7.96501 18.2885 7.64918Z"
                                fill="#23856D"
                                clipRule="evenodd"
                            />
                        </svg>
                    ))}
                </div>
                {/* Display username */}
                <div className="flex items-center">
                    <div className="text-sm font-poppins font-medium text-gray-700 mr-1">by @{review.reviewer.username}</div>
                    {/* Display time ago */}
                    <div className="text-xs font-poppins font-normal text-gray-500 mt-0.5">on {new Date(review.createdAt).toLocaleDateString('en-UK', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
                </div>
                {/* Display review content */}
                <div className="text-sm font-poppins font-normal text-gray-700 mt-2">{review.comment}</div>
                <div className="h-[20px]" />
            </div>
        </div>
    );
};

export default Review;

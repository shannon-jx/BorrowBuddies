import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "../../api/axios.js";
import ListComponent from "../../components/ListComponent";
import Nav from "../../components/Nav";
import Pagination from "../../components/Pagination";
import ReviewComponent from "../../components/ReviewComponent";
import ReviewPagination from "../../components/ReviewPagination";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants.js";
import LoadingSpinner from "../../components/Loading/Loading.js";
import { ToastContainer } from "react-toastify";

const Listings = () => {

    const { id } = useParams();

    const [user, setUser] = useState(null);

    const [profilePictureURL, setProfilePictureURL] = useState(
        DEFAULT_PROFILE_PICTURE
    );

    const [itemList, setItemList] = useState([]);

    const [reviewList, setReviewList] = useState([]);

    const [averageRating, setAverageRating] = useState(0);

    const [totalRatings, setTotalRatings] = useState(0);

    const [isLoading, setIsLoading] = useState(true);

    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const userResponse = await axios.get(`/users/${id}`);
                setUser(userResponse.data.user);
            } catch (error) {
                console.error("Error fetching user data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        const fetchProfilePictureData = async () => {
            try {
                const imageResponse = await axios.get(`/images/users/${id}`);
                console.log("imageResponse", imageResponse);
                setProfilePictureURL(imageResponse.data.image);
            } catch (error) {
                console.error("User has no profile picture:", error);
            }
        };
        const fetchListings = async () => {
            try {
                const listingResponse = await axios.get(`/users/${id}/listings`);
                setItemList(listingResponse.data.listings);
            } catch (error) {
                console.error("Error fetching listings:", error);
            }
        };
        const fetchReviews = async () => {
            try {
                const reviewResponse = await axios.get(`/users/${id}/reviews/reviewee`);
                setReviewList(reviewResponse.data.reviews);
            } catch (error) {
                console.error("Error fetching reviews:", error);
            }
        }
        fetchUserData();
        fetchProfilePictureData();
        fetchListings();
        fetchReviews();
    }, [id]);

    useEffect(() => {
        if (reviewList.length > 0) {
            const total = reviewList.reduce((acc, review) => acc + review.rating, 0);
            setAverageRating(total / reviewList.length);
            setTotalRatings(reviewList.length);
        } else {
            setAverageRating(0);
            setTotalRatings(0);
        }
    }, [reviewList]);

    const Tab = {
        Listings: "listings",
        Reviews: "reviews",
    };

    // State to manage the active tab
    const [activeTab, setActiveTab] = useState(Tab.Listings);

    const reviewsPerPage = 6;

    // Sample filteredItems, itemsPerPage, currentPage, and handlePageChange
    const itemsPerPage = 10; // Number of items per page

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
      };

    useEffect(() => {
        if (isLoading) {
            const timeout = setTimeout(() => {
                window.location.reload();
            }, 1000);

            return () => clearTimeout(timeout);
        }
    }, [isLoading]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div>
            <ToastContainer position="top-right" autoClose={1000} />

            {/* Main Navigation Bar */}
            <div className="sticky top-0 z-50">
                <Nav />
            </div>
            {/* Sub Navigation Bar */}
            <div className="p-4 flex mt-20 shadow">
                <button
                    className={`ml-8 lg:ml-100 mx-2 px-4 ${activeTab === Tab.Listings ? "text-blue-500" : "text-gray-400"
                        }`}
                    onClick={() => setActiveTab(Tab.Listings)}
                >
                    Listings
                </button>
                <button
                    className={`mx-2 px-4 ${activeTab === Tab.Reviews ? "text-blue-500" : "text-gray-400"
                        }`}
                    onClick={() => setActiveTab(Tab.Reviews)}
                >
                    Reviews
                </button>
            </div>
            {/* Main Content */}
            <div className="p-4 mt-8">
                <div className="flex justify-between items-start">
                    <div className="mt-4 ml-32 flex flex-col items-center lg:block">
                        <img
                            className="w-[150px] h-[150px] rounded-full object-cover shadow-lg"
                            src={profilePictureURL}
                            alt="Profile"
                        />
                        <div className="h-[10px]" />
                        <span className="text-xl font-bold">@{user.username}</span>
                        <div className="flex items-center mt-2">
                            {totalRatings === 0 ? (
                                <div className="text-xs text-gray-700">No reviews yet</div>
                            ) : (
                                <>
                                    {[...Array(Math.floor(averageRating))].map((_, index) => (
                                        <svg
                                            key={index}
                                            xmlns="http://www.w3.org/2000/svg"
                                            className="h-8 w-8 fill-current"
                                            viewBox="0 0 30 30"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M22.8607 9.56147C22.7952 9.36863 22.6747 9.19917 22.514 9.07404C22.3533 8.9489 22.1595 8.87355 21.9565 8.85731L16.018 8.38543L13.4482 2.69689C13.3663 2.51367 13.2332 2.35806 13.0649 2.24883C12.8966 2.13959 12.7002 2.08141 12.4996 2.0813C12.2989 2.08119 12.1025 2.13916 11.934 2.2482C11.7656 2.35725 11.6323 2.51272 11.5503 2.69585L8.98046 8.38543L3.04192 8.85731C2.8424 8.87311 2.65165 8.94607 2.4925 9.06744C2.33335 9.18882 2.21254 9.35347 2.14452 9.54171C2.0765 9.72995 2.06415 9.9338 2.10895 10.1289C2.15375 10.3239 2.2538 10.502 2.39713 10.6417L6.78567 14.9198L5.23359 21.6406C5.18646 21.8441 5.20157 22.057 5.27694 22.2517C5.35232 22.4465 5.48449 22.6141 5.6563 22.7328C5.82811 22.8515 6.03163 22.9158 6.24045 22.9174C6.44927 22.919 6.65374 22.8577 6.82734 22.7417L12.4992 18.9604L18.1711 22.7417C18.3485 22.8595 18.5578 22.9201 18.7707 22.9155C18.9836 22.9108 19.19 22.841 19.3621 22.7156C19.5342 22.5901 19.6638 22.4149 19.7333 22.2136C19.8029 22.0123 19.8092 21.7946 19.7513 21.5896L17.8461 14.9229L22.5711 10.6708C22.8805 10.3917 22.994 9.95626 22.8607 9.56147Z"
                                                fill="#23856D"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    ))}
                                    <div className="text-xs text-gray-700 ml-1 flex items-center">
                                        {averageRating.toFixed(1)} / 5.0 ({totalRatings})
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="md:mr-20 md:ml-20 p-8 md:p-20 w-[70%] border border-gray-300 rounded-lg bg-white shadow-md">
                        {activeTab === Tab.Listings ? (
                            <div>
                                <div className="text-xl md:text-3xl font-bold">Listings</div>
                                <div className="h-[30px]" />
                                {/* Listing Component */}
                                <>
                                    {itemList.length > 0 ? (
                                        <ListComponent
                                            itemList={itemList}
                                            itemsPerPage={itemsPerPage}
                                            currentPage={currentPage}
                                        />
                                    ) : (
                                        <div className="text-center text-gray-500">
                                            No listings yet.
                                        </div>
                                    )}
                                </>
                                <div className="h-[30px]" />
                                {/* Pagination Component */}
                                <Pagination
                                    currentPage={currentPage}
                                    handlePageChange={handlePageChange}
                                    itemList={itemList}
                                />
                            </div>
                        ) : (
                            <div className="">
                                <div className="flex justify-between border-b border-#E4E4E4 w-full h-full">
                                    <div className="text-xl md:text-3xl font-bold">Reviews</div>
                                    {totalRatings === 0 ? (
                                        <div className="md:text-lg text-gray-700 ml-1">
                                            No reviews yet
                                        </div>
                                    ) : (
                                        <>
                                            <div>
                                                <div className="flex items-center justify-center">
                                                    {[...Array(Math.floor(averageRating))].map(
                                                        (_, index) => (
                                                            <svg
                                                                key={index}
                                                                xmlns="http://www.w3.org/2000/svg"
                                                                className="h-8 w-8 fill-current"
                                                                viewBox="0 0 30 30"
                                                                fill="currentColor"
                                                            >
                                                                <path
                                                                    fillRule="evenodd"
                                                                    d="M22.8607 9.56147C22.7952 9.36863 22.6747 9.19917 22.514 9.07404C22.3533 8.9489 22.1595 8.87355 21.9565 8.85731L16.018 8.38543L13.4482 2.69689C13.3663 2.51367 13.2332 2.35806 13.0649 2.24883C12.8966 2.13959 12.7002 2.08141 12.4996 2.0813C12.2989 2.08119 12.1025 2.13916 11.934 2.2482C11.7656 2.35725 11.6323 2.51272 11.5503 2.69585L8.98046 8.38543L3.04192 8.85731C2.8424 8.87311 2.65165 8.94607 2.4925 9.06744C2.33335 9.18882 2.21254 9.35347 2.14452 9.54171C2.0765 9.72995 2.06415 9.9338 2.10895 10.1289C2.15375 10.3239 2.2538 10.502 2.39713 10.6417L6.78567 14.9198L5.23359 21.6406C5.18646 21.8441 5.20157 22.057 5.27694 22.2517C5.35232 22.4465 5.48449 22.6141 5.6563 22.7328C5.82811 22.8515 6.03163 22.9158 6.24045 22.9174C6.44927 22.919 6.65374 22.8577 6.82734 22.7417L12.4992 18.9604L18.1711 22.7417C18.3485 22.8595 18.5578 22.9201 18.7707 22.9155C18.9836 22.9108 19.19 22.841 19.3621 22.7156C19.5342 22.5901 19.6638 22.4149 19.7333 22.2136C19.8029 22.0123 19.8092 21.7946 19.7513 21.5896L17.8461 14.9229L22.5711 10.6708C22.8805 10.3917 22.994 9.95626 22.8607 9.56147Z"
                                                                    fill="#23856D"
                                                                    clipRule="evenodd"
                                                                />
                                                            </svg>
                                                        )
                                                    )}
                                                </div>
                                                <div className="md:text-2xl font-bold text-gray-700 ml-1">
                                                    {averageRating.toFixed(1)} ({totalRatings})
                                                    <div className="h-[20px]" />
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                                {/* Reviews Component */}
                                <>
                                    {reviewList.length > 0 ? (
                                        <ReviewComponent
                                            reviewList={reviewList}
                                            reviewsPerPage={reviewsPerPage}
                                            currentPage={currentPage}
                                        />
                                    ) : (
                                        <div className="text-center text-gray-500 mt-4">
                                            No reviews yet.
                                        </div>
                                    )}
                                </>
                                <div className="h-[30px]" />
                                {/* Pagination Component for Reviews */}
                                <ReviewPagination
                                    currentPage={currentPage}
                                    handlePageChange={handlePageChange}
                                    reviewList={reviewList}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Listings;

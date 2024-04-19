import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import axios from "../../api/axios.js";
import chatIcon from '../../assets/images/chat.png';
import arrowIcon from '../../assets/images/right-arrow.png';
import Card from "../../components/Card";
import CustomButton from "../../components/CustomButton";
import LoadingSpinner from "../../components/Loading/Loading.js";
import Nav from "../../components/Nav";
import OrderStatusPill from "../../components/OrderStatusPill";
import ReviewDialog from "../../components/ReviewDialog.js";
import { DEFAULT_LISTING_PICTURE, DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import { useAuth } from "../../context/AuthContext.js";
import { OrderStatus } from "../../types/enums.ts";
import { BorrowerOrderDetailsActions, LenderOrderDetailsActions } from "./OrderDetailsActions";


const OrderDetails = () => {

    const { id } = useParams();

    const { user } = useAuth();

    const navigate = useNavigate();

    const [order, setOrder] = useState(null);

    const [listingImageURL, setListingImageURL] = useState(DEFAULT_LISTING_PICTURE);

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    const [openReview, setOpenReview] = useState(false);

    const [isLoading, setIsLoading] = useState(true);

    const fetchOrderData = useCallback(async () => {
        try {
            const orderResponse = await axios.get(`/orders/${id}`);
            setOrder(orderResponse.data.order);
        } catch (error) {
            console.log(error);
        } finally {
            setIsLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchOrderData();
    }, [fetchOrderData]);

    useEffect(() => {
        const fetchListingImage = async () => {
            try {
                const listingImageResponse = await axios.get(`/images/listings/${order.listing.id}`);
                if (listingImageResponse.data.images.length > 0) {
                    setListingImageURL(listingImageResponse.data.images[0]);
                }
            } catch (error) {
            }
        };
        const fetchProfilePicture = async () => {
            try {
                if (order.offer.borrower.id === user.id) {
                    const profilePictureResponse = await axios.get(`/images/users/${order.offer.lender.id}`);
                    setProfilePictureURL(profilePictureResponse.data.image);
                } else {
                    const profilePictureResponse = await axios.get(`/images/users/${order.offer.borrower.id}`);
                    setProfilePictureURL(profilePictureResponse.data.image);
                }
            } catch (error) {
            }
        };
        if (order) {
            fetchListingImage();
            fetchProfilePicture();
        }
    }, [order, user.id]);

    const handleOpenReview = () => {
        setOpenReview(true);
    }

    const handleCloseReview = () => {
        setOpenReview(false);
    }

    const handleChat = () => {
        const userId = order.offer.lender.id !== user.id
            ? order.offer.lender.id
            : order.offer.borrower.id;
        navigate(`/chat/${userId}/${id}`);
    }

    useEffect(() => {
        if (isLoading) {
            const timeout = setTimeout(() => {
                window.location.reload();
            }, 1000);

            return () => clearTimeout(timeout);
        }
    }, [isLoading]);

    if (isLoading) {
        return <LoadingSpinner />
    }

    return (
        <>
            <ToastContainer />
            <div>
                <div className="flex flex-col overflow-y-auto">
                    <div className="sticky top-0 z-50">
                        <Nav />
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center w-full">
                    {openReview && <ReviewDialog orderId={order.id} onClose={handleCloseReview} />}
                    <div className="text-[30px] font-bold text-[#141416] mt-[100px]">
                        Order Details
                    </div>

                    <div className="mx-[10px] p-[10px] w-full">
                        <p className="text-[20px] font-bold">Order #{id}</p>
                        <Card>
                            <div className="flex flex-row">
                                <div className="flex mr-8 ml-1 w-[140px]">
                                    <img src={listingImageURL} alt="Product" width={150} height={150} className="object-cover flex flex-grow h-[50px] md:h-[150px] bg-dark-blue" />
                                </div>
                                <div className="flex-col grow">
                                    <OrderStatusPill orderStatus={order.orderStatus} />
                                    <div className="text-[20px] font-medium">{order.listing.itemName}</div>
                                    <div className="text-[14px] font-medium">Description</div>
                                    <div className="text-[12px]">{order.listing.description}</div>
                                </div>
                                <div className="flex flex-col justify-center">
                                    {user.id === order.lenderId ?
                                        <LenderOrderDetailsActions order={order} fetchOrderData={fetchOrderData} /> :
                                        <BorrowerOrderDetailsActions order={order} fetchOrderData={fetchOrderData} />
                                    }
                                </div>
                            </div>
                        </Card>
                        <div className="h-[10px]" />
                        <p className="text-[20px] font-bold">{order.offer.lender.id !== user.id ? "Lender" : "Borrower"} Details</p>
                        <Card>
                            <div className="flex flex-row items-center">
                                <img src={profilePictureURL} alt="Person" width={50} height={50} className="rounded-full mx-[10px]" />
                                <div className="flex flex-col grow">
                                    <span>
                                        {order.offer.lender.id !== user.id
                                            ? order.offer.lender.firstName + " " + order.offer.lender.lastName
                                            : order.offer.borrower.firstName + " " + order.offer.borrower.lastName}
                                    </span>
                                    <span>@
                                        {order.offer.lender.id !== user.id
                                            ? order.offer.lender.username
                                            : order.offer.borrower.username}
                                    </span>
                                </div>
                                {(order.orderStatus === OrderStatus.COMPLETED || order.orderStatus === OrderStatus.CANCELLED) &&
                                    <div onClick={handleOpenReview}>
                                        <CustomButton className="bg-turquoise text-white h-[35px] flex justify-center items-center mx-[5px]" >
                                            Review User
                                        </CustomButton>
                                    </div>
                                }
                                <div onClick={handleChat}>
                                    <CustomButton
                                        className="bg-[#F3F3F3] text-[#252B42] border border-[#252B42] h-[35px] flex flex-row justify-center items-center mx-[5px]"
                                        onClick={handleChat}
                                    >
                                        <img src={chatIcon} alt="Chat Icon" width={14} height={8} />
                                        <span className="pl-[5px] pt-[2px]">Chat</span>
                                    </CustomButton>
                                </div>
                                <div onClick={() => navigate(`/user/${order.offer.lender.id !== user.id
                                    ? order.offer.lender.id
                                    : order.offer.borrower.id}}`)}>
                                    <CustomButton className="bg-[#252B42] text-white h-[35px] flex flex-row justify-center items-center mx-[5px]">
                                        <span className="pl-[5px] pt-[2px]">View Profile</span>
                                        <img src={arrowIcon} alt="Arrow Icon" width={14} height={8} className="pl-[5px]" />
                                    </CustomButton>
                                </div>
                            </div>
                        </Card>
                        <div className="h-[10px]" />
                        <p className="text-[20px] font-bold">Offer Summary</p>
                        <Card>
                            <div className="flex flex-row items-center justify-between">
                                <div className="flex flex-col text-[#737373]">
                                    <div>
                                        <span>Price per Day: </span>
                                        <span className="font-bold">${order.offer.pricePerDay.toFixed(2)}</span>
                                    </div>
                                    <div>
                                        <span>Start Date: </span>
                                        <span className="font-bold">{new Date(order.offer.startDate).toLocaleDateString('en-UK', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div>
                                        <span>End Date: </span>
                                        <span className="font-bold">{new Date(order.offer.endDate).toLocaleDateString('en-UK', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>
                                    <div>
                                        <span>Rental Duration: </span>
                                        <span className="font-bold">{order.offer.rentalDuration} days</span>
                                    </div>
                                    <div>
                                        <span>Deposit Amount: </span>
                                        <span className="font-bold">${order.offer.depositAmount.toFixed(2)}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className="text-[#737373]">Pay upon collection:</span>
                                    <span className="text-[#23856D] font-bold text-[20px]">${order.offer.rentalPrice.toFixed(2)}</span>
                                    <span className="text-[#737373]">Amount on Hold:</span>
                                    <span className="text-[#E77C40] font-bold">${order.offer.depositAmount.toFixed(2)}</span>
                                </div>
                                <div onClick={() => window.print()}>
                                    <CustomButton className="bg-white text-[#1B4B66] border-[2px] border-[#1B4B66] rounded-[10px] h-[35px]">
                                        Print Receipt
                                    </CustomButton>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
};

export default OrderDetails;

import axios from "../api/axios.js";

import { useEffect, useState } from "react";
import { BsChat } from "react-icons/bs";
import { CiDeliveryTruck, CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { IoBagHandleOutline, IoHeart, IoHeartOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useNavigate, useParams } from 'react-router-dom';

import pic from "../assets/images/auth_background.png";
import skater from "../assets/images/skater.png";
import Carousel from "../components/Carousel";
import Nav from "../components/Nav.jsx";
import StatusLabel from "../components/StatusLabel.js";
import { ListingStatus } from "../constants/enums";
import { useAuth } from "../context/AuthContext.js";

const slides1 = [skater, skater, pic, pic, pic];

function ListingDetail() {

    const navigate = useNavigate();

    const { user } = useAuth();

    const { id } = useParams();

    const [item, setItem] = useState(null);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState(null);

    const [isOwner, setIsOwner] = useState(false);

    const [wishlistItemId, setWishlistItemId] = useState(-1);

    const [currSlideIndex, setCurrSlideIndex] = useState(0);

    const [open, setOpen] = useState(false);

    const handleClickToOpen = () => {
        setOpen(true);
    };

    const handleToClose = () => {
        setOpen(false);
    };

    useEffect(() => {
        const fetchItem = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await axios.get(`/listings/${id}`);
                setItem(response.data.listing);
                if (user) {
                    setIsOwner(response.data.listing.user.id === user.id);
                    try {
                        const wishlistResponse = await axios.get(`/wishlists/${user.id}/${response.data.listing.id}`);
                        setWishlistItemId(wishlistResponse.data.wishlistItemId);
                    } catch (error) {
                        console.error('Error checking wishlist status:', error);
                        setWishlistItemId(-1);
                    }
                }
            } catch (error) {
                setError('Failed to fetch item details');
                console.error('Error fetching item details:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchItem();
    }, [id, user]);

    const handleWishlistToggle = async () => {
        if (wishlistItemId === -1) {
            try {
                const response = await axios.post('/wishlists', { userId: user.id, listingId: item.id });
                setWishlistItemId(response.data.wishlistItem.id);
            } catch (error) {
                console.error('Error adding to wishlist:', error);
            }
        } else {
            try {
                await axios.delete(`/wishlists/${wishlistItemId}`);
                setWishlistItemId(-1);
            } catch (error) {
                console.error('Error removing from wishlist:', error);
            }
        }
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!item) {
        return <div>Item not found.</div>;
    }

    return (
        <>
            <div className="fixed z-20">
                <Nav />
            </div>
            <div className="flex flex-col min-h-screen mb-12 mt-20">
                <div className="flex flex-row pl-5 pt-3 md:pl-10 md:pt-5" onClick={() => navigate(-1)}>
                    <IoIosArrowBack color="#A5A5A5" size={"1rem"} className="cursor-pointer" />
                    <p className="font-poppins text-[12px] md:ml-1 cursor-pointer">Listing</p>
                </div>
                <div className="flex flex-grow justify-center items-center md:justify-end flex-col md:flex-row">
                    <div className="pt-5 flex flex-col w-1/2 items-center justify-end lg:translate-x-[10%]">
                        <div className="flex justify-end">
                            {/* <img className="w-1/2" src={skater} /> */}
                            <div className="md:w-[70%] w-full md:mr-10">
                                <Carousel className="" autoSlide={false} setCurrSlideIndex={setCurrSlideIndex}>
                                    {slides1.map((slide, index) => (
                                        <img
                                            key={index}
                                            src={slide}
                                            className="w-full flex object-contain"
                                            alt="Carousel slide"
                                        />
                                    ))}
                                </Carousel>
                            </div>
                        </div>
                        <div className="flex flex-row items-start md:pl-5 pl-0 justify-between pt-2 md:pt-3">
                            {slides1.map((slide, index) => (
                                <img
                                    key={index}
                                    src={slide}
                                    className={`pl-1 pr-1 md:mr-1 md:max-h-[45px] max-h-[35px] ${currSlideIndex === index ? 'border-2 border-light-blue' : ''
                                        }`}
                                    alt={`Slide ${index}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center items-center w-[80%] md:pr-10 lg:pr-0">
                        <div className="flex flex-col mt-5">
                            <div className="w-[70px] h-10 inline-flex justify-center pt-1 pb-1">
                                <StatusLabel item={item} />
                            </div>
                            <div className="flex flex-row pt-5">
                                <p className="text-[24px] font-semibold font-poppins">
                                    {item.itemName}
                                </p>
                                {user && (
                                    !isOwner && (
                                        <div className="ml-3 mt-0.5 cursor-pointer" onClick={handleWishlistToggle}>
                                            {wishlistItemId !== -1 ? (
                                                <IoHeart color="#F43F5E" className="text-3xl" />
                                            ) : (
                                                <IoHeartOutline color="#A5A5A5" className="text-3xl" />
                                            )}
                                        </div>
                                    )
                                )}
                            </div>
                            <p className="text-dark-grey font-semibold font-poppins text-[16px]">
                                ${item.pricePerDay.toFixed(2)}/day
                            </p>
                            <p className="text-black font-poppins text-[14px] font-semibold pt-5">
                                Description
                            </p>
                            <p className="text-black font-poppins font-regular text-[13px] pt-2 mb-5 md:w-[80%]">
                                {item.description}
                            </p>
                            <hr className="md:w-[80%]"></hr>
                            <div className="flex flex-row pt-2">
                                <div className="flex flex-row">
                                    <VscWorkspaceTrusted color="#B6B6B6" size={"1rem"} className="mt-[2px]" />
                                    <p className="pl-2 text-[12px]">Brand New</p>
                                </div>
                                <div className="flex flex-row ml-5">
                                    <CiLocationOn color="#B6B6B6" size={"1.2rem"} className="" />

                                    <p className="pl-1 text-[12px]">Tampines</p>
                                </div>
                            </div>

                            <div className="flex flex-row w-full">
                                {user ? (
                                    isOwner ? (
                                        <p className="text-dark-blue font-semibold mt-7">
                                            You are the owner of this listing.
                                        </p>
                                    ) : (
                                        <>
                                            <div className="flex flex-row w-full">
                                                <button className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-7 pr-7 md:pl-10 md:pr-10">
                                                    <BsChat
                                                        color="#252B42"
                                                        size={"1rem"}
                                                        className="mr-2 mt-[2px]"
                                                    />
                                                    Chat
                                                </button>
                                                <button className="ml-5 flex flex-row text-[14px] mt-7 rounded-[20px] text-white font-semibold bg-dark-blue pb-2 pt-2 pl-10 pr-10 md:pl-20 md:pr-20">
                                                    <IoBagHandleOutline
                                                        color="#FFFFFF"
                                                        size={"1rem"}
                                                        className="mr-2 mt-[2px]"
                                                    />
                                                    Offer
                                                </button>
                                            </div>
                                        </>
                                    )
                                ) : (
                                    <p className="text-dark-blue font-semibold mt-7">
                                        Please log in to chat or make an offer.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ListingDetail;

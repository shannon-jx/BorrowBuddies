import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "../api/axios.js";

import { BsChat } from "react-icons/bs";
import { CiDeliveryTruck, CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { IoBagHandleOutline, IoHeartOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useParams } from "react-router-dom";

import Nav from "../components/Nav.jsx";

import pic from "../assets/images/auth_background.png";
import skater from "../assets/images/skater.png";
import Carousel from "../components/Carousel";
import { ListingStatus } from "../types/enums.ts";
import { useAuth } from "../context/AuthContext.js";

const slides1 = [skater, skater, pic, pic, pic];
const defaultButtonColour = "#FFFFFF";

function ListingDetail() {

    const navigate = useNavigate();

    const { user } = useAuth();

    const { id } = useParams();

    const [item, setItem] = useState(null);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState(null);

    const [isOwner, setIsOwner] = useState(false);

    const [currSlideIndex, setCurrSlideIndex] = useState(0);

    const getButtonColour = (status) => {
        switch (status) {
            case ListingStatus.LOOKING_FOR:
                return "bg-dark-turquoise";
            case ListingStatus.ON_LOAN:
                return "bg-light-blue";
            case ListingStatus.AVAILABLE:
                return "bg-green";
            default:
                return defaultButtonColour;
        }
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

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    if (!item) {
        return <div>Item not found.</div>;
    }

    const buttonColour = getButtonColour(item.listingStatus);
    const isBorrowingDetail = [ListingStatus.ON_LOAN, ListingStatus.AVAILABLE].includes(item.listingStatus);

    return (
        <div className="flex flex-col min-h-screen">
            <div className="sticky top-0 z-10">
                <Nav />
            </div>
            <div className="flex flex-col mt-20 mb-12">
                <span className="flex flex-row pl-5 pt-3 md:pl-10 md:pt-5" onClick={() => navigate(-1)}>
                    <IoIosArrowBack color="#A5A5A5" size={"1rem"} className="cursor-pointer" />
                    <p className="font-poppins text-[12px] md:ml-1 cursor-pointer">Listing</p>
                </span>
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
                            <button
                                className={`w-[110px] inline-flex justify-center pt-1 pb-1 cursor-default rounded-lg font-poppins text-[12px] text-white ${buttonColour}`}
                            >
                                {item.listingStatus}
                            </button>
                            <div className="flex flex-row pt-5">
                                <p className="text-[24px] font-semibold font-poppins">
                                    {item.itemName}
                                </p>
                                {isBorrowingDetail && (
                                    <IoHeartOutline color="#F43F5E" className="bg-pink rounded-[10px] w-[30px] h-[30px] p-[5px] items-end sm:ml-2 md:ml-5 lg:ml-8" />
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
                                            <button className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-7 pr-7 md:pl-10 md:pr-10">
                                                <BsChat color="#252B42" size="1rem" className="mr-2 mt-[2px]" />
                                                Chat
                                            </button>
                                            {!isBorrowingDetail ? (
                                                <div className="flex flex-row mt-7 border border-2 border-dark-blue rounded-[20px] ml-5">
                                                    <input
                                                        type="text"
                                                        className="w-full sm:w-auto outline-none font-poppins text-[14px] ml-3"
                                                        placeholder="Enter your offer"
                                                    />
                                                    <button className="pb-1.5 pt-1.5 pr-4 pl-4 bg-dark-blue rounded-r-[20px]">
                                                        <span className="flex flex-row">
                                                            <IoBagHandleOutline color="#FFFFFF" size="1rem" className="mt-[2px] hidden md:block" />
                                                            <p className="text-[14px] md:ml-2 text-white font-semibold font-poppins">
                                                                Offer
                                                            </p>
                                                        </span>
                                                    </button>
                                                </div>
                                            ) : (
                                                <button className="ml-5 flex flex-row text-[14px] mt-7 rounded-[20px] text-white font-semibold bg-dark-blue pb-2 pt-2 pl-10 pr-10 md:pl-20 md:pr-20">
                                                    <IoBagHandleOutline color="#FFFFFF" size="1rem" className="mr-2 mt-[2px]" />
                                                    Borrow
                                                </button>
                                            )}
                                        </>
                                    )
                                ) : (
                                    <p className="text-dark-blue font-semibold mt-7">
                                        Please log in to chat or make an offer.
                                    </p>
                                )}
                            </div>

                            {isBorrowingDetail && (
                                <div className="flex flex-col border border-light-grey border-1 rounded-lg w-full md:w-[90%] lg:w-[80%] justify-center pl-3 pb-3 translate-y-[55%]">
                                    <div className="flex flex-row mb-3 mt-3">
                                        <CiDeliveryTruck color="#23A6F0" size={"1.5rem"} className="mr-3"
                                        />
                                        <div className="flex flex-col font-poppins">
                                            <span className="flex flex-row font-semibold text-dark-blue text-[12px]">
                                                <p>Delivery</p>
                                                <p className="ml-2">+$3</p>
                                            </span>
                                            <p className="text-dark-grey text-[10px] underline underline-offset-2">
                                                Normal mail
                                            </p>
                                        </div>
                                    </div>
                                    <hr></hr>
                                    <div className="flex flex-row mt-3">
                                        <IoBagHandleOutline color="#23A6F0" size={"1.3rem"} className="mr-3.5 mt-[2px]"
                                        />
                                        <div className="flex flex-col font-poppins">
                                            <span className="flex flex-row font-semibold text-dark-blue text-[12px]">
                                                <p>Pickups at Tampines</p>
                                                <p className="ml-2">+$3</p>
                                            </span>
                                            <p className="text-dark-grey text-[10px] underline underline-offset-2">
                                                Timings to be discussed via chat
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}

export default ListingDetail;

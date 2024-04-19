import axios from "../api/axios.js";

import { useEffect, useState } from "react";
import { BsChat } from "react-icons/bs";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { IoBagHandleOutline } from "react-icons/io5";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Carousel from "../components/Carousel";
import LoadingSpinner from "../components/Loading/Loading.js";
import Nav from "../components/Nav.jsx";
import OfferDialog from "../components/OfferDialog/OfferDialog.js";
import StatusLabel from "../components/StatusLabel.js";
import WishlistButton from "../components/WishlistButton.js";
import { useAuth } from "../context/AuthContext.js";
import { DEFAULT_LISTING_PICTURE } from "../constants/constants.js";

function ListingDetail() {

    const navigate = useNavigate();

    const { user } = useAuth();

    const { id } = useParams();

    const [item, setItem] = useState(null);

    const [isLoading, setIsLoading] = useState(true);

    const [error, setError] = useState(null);

    const [isOwner, setIsOwner] = useState(false);

    const [listingImages, setListingImages] = useState([]);

    const [currSlideIndex, setCurrSlideIndex] = useState(0);

    const [open, setOpen] = useState(false);

    const [isOfferDialogOpen, setIsOfferDialogOpen] = useState(false);

    const handleClickToOpen = () => {
        setOpen(true);
    };

    const handleToClose = () => {
        setOpen(false);
    };

    const handleOpenOfferDialog = () => {
        setIsOfferDialogOpen(true);
    };

    const handleCloseOfferDialog = () => {
        setIsOfferDialogOpen(false);
    };

    const handleChat = () => {
        navigate(`/chat/${item.user.id}/${id}`)
    };

    useEffect(() => {
        const fetchItem = async () => {
            setError(null);
            try {
                const response = await axios.get(`/listings/${id}`);
                setItem(response.data.listing);
                console.log(response.data.listing);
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
        const fetchListingImages = async () => {
            try {
                const response = await axios.get(`/images/listings/${id}`);
                const images = response.data.images;
                if (images.length > 0) {
                    setListingImages(images);
                } else {
                    setListingImages([DEFAULT_LISTING_PICTURE]);
                }
            } catch (error) {
                console.error('Error fetching item images:', error);
                setListingImages([DEFAULT_LISTING_PICTURE]);
            }
        };
        fetchItem();
        fetchListingImages();
    }, [id, user]);

    useEffect(() => {
        if (isLoading || !item) {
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
        <>
            <ToastContainer position="top-right" />
            {isOfferDialogOpen && (
                <OfferDialog
                    listingId={id}
                    ownerId={item.user.id}
                    listingType={item.listingType}
                    isOpen={isOfferDialogOpen}
                    onClose={handleCloseOfferDialog}
                />
            )}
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
                                    {listingImages.map((slide, index) => (
                                        <img
                                            key={index}
                                            src={slide}
                                            className={`w-full flex object-contain ${slide === DEFAULT_LISTING_PICTURE ? 'bg-dark-blue' : ''}`}
                                            alt="Carousel slide"
                                        />
                                    ))}
                                </Carousel>
                            </div>
                        </div>
                        <div className="flex flex-row items-start md:pl-5 pl-0 justify-between pt-2 md:pt-3">
                            {listingImages.map((slide, index) => (
                                <img
                                    key={index}
                                    src={slide}
                                    className={`pl-1 pr-1 md:mr-1 md:max-h-[45px] max-h-[35px] ${currSlideIndex === index ? 'border-2 border-light-blue' : ''} ${slide === DEFAULT_LISTING_PICTURE ? 'bg-dark-blue' : ''}`}
                                    alt={`Slide ${index}`}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="flex justify-center items-center w-[80%] md:pr-10 lg:pr-0">
                        <div className="flex flex-col mt-5">
                            <div className="w-[100px] h-10 inline-flex pt-1 pb-1">
                                <StatusLabel item={item} />
                            </div>
                            <div className="flex flex-row pt-5">
                                <p className="text-[24px] font-semibold font-poppins">
                                    {item.itemName}
                                </p>
                                <WishlistButton item={item} />
                            </div>
                            <p className="text-dark-grey font-semibold font-poppins text-[16px]">
                                ${item.pricePerDay.toFixed(2)}/day
                            </p>
                            <div className="flex flex-row items-center">
                                <p className="text-black font-poppins font-regular text-[13px] pr-1 pt-2">
                                    by
                                </p>
                                <p className="text-black font-poppins text-[14px] font-semibold pt-2 cursor-pointer hover:text-blue-900 hover:underline" onClick={() => navigate(`/user/${item.user.id}`)}>
                                    @{item.user.username}
                                </p>
                            </div>
                            <p className="text-black font-poppins text-[14px] font-semibold pt-5">
                                Description
                            </p>
                            <p className="text-black font-poppins font-regular text-[13px] pt-2 md:w-[80%]">
                                {item.description}
                            </p>
                            <p className="text-black font-poppins text-[14px] font-semibold pt-4">
                                Category
                            </p>
                            <p className="text-black font-poppins font-regular text-[13px] pt-2 mb-5 md:w-[80%]">
                                {item.productCategory.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
                            </p>
                            <hr className="md:w-[80%]"></hr>
                            <div className="flex flex-row pt-2">
                                <div className="flex flex-row">
                                    <VscWorkspaceTrusted color="#B6B6B6" size={"1rem"} className="mt-[2px]" />
                                    <p className="pl-2 text-[12px]">{item.condition}</p>
                                </div>
                                <div className="flex flex-row ml-5">
                                    <CiLocationOn color="#B6B6B6" size={"1.2rem"} className="" />

                                    <p className="pl-1 text-[12px]">Singapore {item.postalCode}</p>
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
                                                <button
                                                    className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-7 pr-7 md:pl-10 md:pr-10"
                                                    onClick={handleChat}>
                                                    <BsChat
                                                        color="#252B42"
                                                        size={"1rem"}
                                                        className="mr-2 mt-[2px]"
                                                    />
                                                    Chat
                                                </button>
                                                <button
                                                    onClick={handleOpenOfferDialog}
                                                    className="ml-5 flex flex-row text-[14px] mt-7 rounded-[20px] text-white font-semibold bg-dark-blue pb-2 pt-2 pl-10 pr-10 md:pl-20 md:pr-20">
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
            </div >
        </>
    );
}

export default ListingDetail;

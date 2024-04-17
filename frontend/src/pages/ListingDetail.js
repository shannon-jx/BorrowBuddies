import { useState, useEffect } from "react";
import skater from "../assets/images/skater.png";
import pic from "../assets/images/auth_background.png";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { CiLocationOn } from "react-icons/ci";
import { IoIosArrowBack } from "react-icons/io";
import { BsChat } from "react-icons/bs";
import { IoBagHandleOutline } from "react-icons/io5";
import { IoHeartOutline } from "react-icons/io5";
import { CiDeliveryTruck } from "react-icons/ci";
import Carousel from "../components/Carousel";
import { useParams } from "react-router-dom";
import { ListingStatus } from "../constants/enums";
import { useNavigate } from 'react-router-dom';

function ListingDetail() {
    const [itemStatus, setItemStatus] = useState("lookingFor");
    const [buttonColour, setButtonColour] = useState("#FFFFFF");
    const [isBorrowingDetail, setIsBorrowingDetail] = useState(false);
    const [currSlideIndex, setCurrSlideIndex] = useState(0);
    const { id } = useParams();
    const [item, setItem] = useState(null);

    const slides1 = [skater, skater, pic, pic, pic];

    //mock data
    const itemList = [
        {
            id: 1,
            itemName: "Item 1",
            type: ListingStatus.AVAILABLE,
            description: "Listing 1",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 12,
            user: { username: "johnnytan22" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 43.2573529,
            lat: -79.8675813,
        },
        {
            id: 2,
            itemName: "Item 2",
            type: ListingStatus.LOOKING_FOR,
            description: "Listing 2",
            images: [
                "https://cdn.iconscout.com/icon/free/png-256/free-avatar-370-456322.png?f=webp",
            ],
            pricePerDay: 46,
            user: { username: "jamiekohdf" },
            postalCode: 119278,
            tab: "BORROWER",
            lng: 103.7577777778,
            lat: 1.3219444444,
        },
    ];

    const navigate = useNavigate();

    const goBack = () => {
        navigate(-1); // This will navigate back one step in the history stack
    };

    useEffect(() => {
        const selectedItem = itemList.find((item) => item.id === parseInt(id));

        if (selectedItem) {
            setItem(selectedItem);
        }
    }, [id, itemList]);

    // Set item status and button color based on itemStatus changes
    useEffect(() => {
        if (itemStatus === "lookingFor") {
            setItemStatus("Looking For");
            setButtonColour("bg-dark-turqoise");
        } else if (itemStatus === "onLoan") {
            setItemStatus("On Loan");
            setButtonColour("bg-light-blue");
            setIsBorrowingDetail(true);
        } else if (itemStatus === "avail") {
            setItemStatus("Available Now");
            setButtonColour("bg-green");
            setIsBorrowingDetail(true);
        }
    }, [itemStatus]); // Only depend on itemStatus changes for this effect

    // Conditional rendering based on item state
    if (!item) {
        return <div>Loading...</div>; // Handle loading state
    }

    return (
        <div className="flex flex-col min-h-screen mb-12">
            <span className="flex flex-row pl-5 pt-3 md:pl-10 md:pt-5 cursor-pointer" onClick={goBack}>
                <IoIosArrowBack color="#A5A5A5" size={"1rem"} className="" />
                <p className="font-poppins text-[12px] md:ml-1">Listing</p>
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
                            className={`w-[110px] inline-flex justify-center pt-1 pb-1 rounded-lg font-poppins text-[12px] text-white ${buttonColour}`}
                        >
                            {itemStatus}
                        </button>
                        <div className="flex flex-row pt-5">
                            <p className="text-[24px] font-semibold font-poppins">
                                {item.itemName}
                            </p>
                            {isBorrowingDetail && (
                                <IoHeartOutline
                                    color="#F43F5E"
                                    className="bg-pink rounded-[10px] w-[30px] h-[30px] p-[5px] items-end sm:ml-2 md:ml-5 lg:ml-8"
                                />
                            )}
                        </div>
                        <p className="text-dark-grey font-semibold font-poppins text-[16px]">
                            ${item.pricePerDay}/day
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
                                <VscWorkspaceTrusted
                                    color="#B6B6B6"
                                    size={"1rem"}
                                    className="mt-[2px]"
                                />
                                <p className="pl-2 text-[12px]">Brand New</p>
                            </div>
                            <div className="flex flex-row ml-5">
                                <CiLocationOn color="#B6B6B6" size={"1.2rem"} className="" />

                                <p className="pl-1 text-[12px]">Tampines</p>
                            </div>
                        </div>
                        <div className="flex flex-row w-full">
                            <button className="flex flex-row text-[14px] mt-7 rounded-[20px] text-dark-blue font-semibold bg-light-grey pb-2 pt-2 pl-7 pr-7 md:pl-10 md:pr-10">
                                <BsChat
                                    color="#252B42"
                                    size={"1rem"}
                                    className="mr-2 mt-[2px]"
                                />
                                Chat
                            </button>
                            {!isBorrowingDetail && (
                                <div className="flex flex-row mt-7 border border-2 border-dark-blue rounded-[20px] ml-5">
                                    <input
                                        type="text"
                                        className="w-full sm:w-auto outline-none font-poppins text-[14px] ml-3"
                                    />

                                    <button className="pb-1.5 pt-1.5 pr-4 pl-4 bg-dark-blue rounded-r-[20px]">
                                        <span className="flex flex-row">
                                            <IoBagHandleOutline
                                                color="#FFFFFF"
                                                size={"1rem"}
                                                className="mt-[2px] hidden md:block"
                                            />
                                            <p className="text-[14px] md:ml-2 text-white font-semibold font-poppins">
                                                Offer
                                            </p>
                                        </span>
                                    </button>
                                </div>
                            )}
                            {isBorrowingDetail && (
                                <button className="ml-5 flex flex-row text-[14px] mt-7 rounded-[20px] text-white font-semibold bg-dark-blue pb-2 pt-2 pl-10 pr-10 md:pl-20 md:pr-20">
                                    <IoBagHandleOutline
                                        color="#FFFFFF"
                                        size={"1rem"}
                                        className="mr-2 mt-[2px]"
                                    />
                                    Borrow
                                </button>
                            )}
                        </div>
                        {isBorrowingDetail && (
                            <div className="flex flex-col border border-light-grey border-1 rounded-lg w-full md:w-[90%] lg:w-[80%] justify-center pl-3 pb-3 translate-y-[55%]">
                                <div className="flex flex-row mb-3 mt-3">
                                    <CiDeliveryTruck
                                        color="#23A6F0"
                                        size={"1.5rem"}
                                        className="mr-3"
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
                                    <IoBagHandleOutline
                                        color="#23A6F0"
                                        size={"1.3rem"}
                                        className="mr-3.5 mt-[2px]"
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
    );
}

export default ListingDetail;

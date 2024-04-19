import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios.js';
import { DEFAULT_LISTING_PICTURE } from '../constants/constants.js';
import { OrderStatus } from '../types/enums.ts';

function OrderItem({ order, onItemClick }) {

    const navigate = useNavigate();

    const [listingImageURL, setListingImageURL] = useState(DEFAULT_LISTING_PICTURE);

    useEffect(() => {
        const fetchListingImage = async () => {
            try {
                const imageResponse = await axios.get(`/images/listings/${order.listing.id}`);
                if (imageResponse.data.images.length > 0) {
                    setListingImageURL(imageResponse.data.images[0]);
                }
            } catch (error) {
            }
        };
        fetchListingImage();
    }, [order]);

    const getStatusStyle = (currentStatus) => {
        switch (currentStatus) {
            case OrderStatus.CONFIRMED:
                return "bg-green";
            case OrderStatus.CANCELLED:
                return "bg-red";
            case OrderStatus.COMPLETED:
                return "bg-blue";
            case OrderStatus.COLLECTED:
                return "bg-blue-400";
            case OrderStatus.RETURNED:
                return "bg-gray-400";
            default:
                return "";
        }
    };

    const handleClick = () => {
        navigate(`/order-details/${order.id}`);
    };

    return (
        <div className="bg-offwhite w-[85%] md:w-[70%] flex relative border">
            <div className="flex flex-row sm:flex-col my-3 md:my-5 items-center justify-center">
                <div className="flex">
                    <div className="flex mr-2 ml-4 md:mr-8 md:ml-8 w-[140px]">
                        <img
                            className="object-cover flex flex-grow h-[50px] md:h-[150px] bg-dark-blue cursor-pointer"
                            onClick={() => navigate(`/listing-detail/${order.listing.id}`)}
                            src={listingImageURL}
                            alt="listing"
                        />
                    </div>
                    <div className="flex flex-col justify-center mr-2 md:mr-8">
                        <p className="md:text-[24px] text-[10px] font-semibold cursor-pointer text-dark-blue hover:text-blue-900 hover:underline" onClick={() => navigate(`/listing-detail/${order.listing.id}`)}>
                            {order.listing.itemName}
                        </p>
                        <p className="text-dark-blue md:text-[16px] text-[10px]">
                            ${order.offer.pricePerDay.toFixed(2)}/day
                        </p>
                        <p className="text-dark-grey md:text-[13px] text-[8px]">
                            Deposit amount: ${order.offer.depositAmount.toFixed(2)}
                        </p>
                    </div>
                </div>
                <div className="flex justify-center items-center">
                    <button
                        className={`absolute top-3 md:top-10 right-4 md:right-11 h-5 md:h-10 ${getStatusStyle(
                            order.orderStatus
                        )} flex justify-center items-center md:px-3 md:text-[14px] text-[8px] whitespace-nowrap`}
                        disabled
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            {order.orderStatus}
                        </span>
                    </button>
                    <button
                        className="absolute bottom-3 md:bottom-10 right-3 md:right-10 h-5 md:h-10 bg-turquoise rounded-md flex justify-center items-center md:px-3 text-[8px] md:text-[14px] whitespace-nowrap"
                        onClick={handleClick}
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            View Details
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default OrderItem;
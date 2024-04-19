import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../api/axios.js';
import { DEFAULT_LISTING_PICTURE } from "../constants/constants";
import { OfferStatus } from "../types/enums.ts";
import OfferActions from "./OfferActions";

function OfferItem({ offer, fetchOffers }) {

    const navigate = useNavigate();

    const [listingImageURL, setListingImageURL] = useState(DEFAULT_LISTING_PICTURE);

    useEffect(() => {
        const fetchListingImage = async () => {
            try {
                const imageResponse = await axios.get(`/images/listings/${offer.listing.id}`);
                if (imageResponse.data.images.length > 0) {
                    setListingImageURL(imageResponse.data.images[0]);
                }
            } catch (error) {
            }
        };
        fetchListingImage();
    }, [offer]);

    const statusStyles = (currentStatus) => {
        switch (currentStatus) {
            case OfferStatus.PENDING:
                return "bg-blue";
            case OfferStatus.ACCEPTED:
                return "bg-green";
            case OfferStatus.REJECTED:
                return "bg-red";
            case OfferStatus.WITHDRAWN:
                return "bg-turquoise";
            case OfferStatus.BLOCKED:
                return "bg-black";
            default:
                return "";
        }
    };

    return (
        <div className="bg-offwhite w-[85%] md:w-[70%] flex relative border">
            <div className="flex flex-col w-full sm:flex-row my-3 md:my-5 items-center justify-between">
                <div className="flex">
                    <div className="flex mr-2 ml-4 md:mr-8 md:ml-8 w-[140px]">
                        <img
                            className="object-cover flex flex-grow h-[50px] md:h-[150px] bg-dark-blue cursor-pointer"
                            onClick={() => navigate(`/listing-detail/${offer.listing.id}`)}
                            src={listingImageURL}
                            alt="listing"
                        />
                    </div>
                    <div className="flex flex-col justify-center mr-2 md:mr-8">
                        <p className="md:text-[24px] text-[10px] font-semibold cursor-pointer text-dark-blue hover:text-blue-900 hover:underline" onClick={() => navigate(`/listing-detail/${offer.listing.id}`)}>
                            {offer.listing.itemName}
                        </p>
                        <p className="text-dark-blue md:text-[16px] text-[10px]">
                            ${offer.pricePerDay.toFixed(2)}/day
                        </p>
                        <p className="text-dark-grey md:text-[13px] text-[8px]">
                            Deposit amount: ${offer.depositAmount.toFixed(2)}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center">
                    <button
                        className={`top-3 md:top-10 right-4 mb-3 mx-5 md:right-11 h-5 md:h-10 ${statusStyles(
                            offer.offerStatus
                        )} flex justify-center items-center md:px-3 md:text-[14px] text-[8px] whitespace-nowrap w-[50px] md:w-36 mx-10 md:mx-16`}
                        disabled
                    >
                        <span className="text-[#FFFFFF] font-medium mx-2 md:mx-4">
                            {offer.offerStatus}
                        </span>
                    </button>
                    <OfferActions offer={offer} fetchOffers={fetchOffers} />
                </div>
            </div>
        </div>
    );
}

export default OfferItem;
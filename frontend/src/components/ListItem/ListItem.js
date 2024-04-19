import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import { useAuth } from '../../context/AuthContext.js';
import Avatar from "../Avatar";
import StatusLabel from "../StatusLabel";
import WishlistButton from '../WishlistButton.js';
import "./ListItem.css";
import { DEFAULT_LISTING_PICTURE } from '../../constants/constants';


const ListItem = ({ item }) => {

    const navigate = useNavigate();

    const { user } = useAuth();

    const [listingImageURL, setListingImageURL] = useState(DEFAULT_LISTING_PICTURE);

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    function revertCategoryFormat(formattedCategory) {
        if (formattedCategory && formattedCategory !== "") {
            const stringWithSpaces = formattedCategory.replace(/_/g, " ");
            const originalCategory = stringWithSpaces
                .toLowerCase()
                .split(" ")
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");
            return originalCategory;
        }
        return "";
    }

    const formattedCategory = revertCategoryFormat(item.productCategory);

    useEffect(() => {
        const fetchListingImage = async () => {
            try {
                const imageResponse = await axios.get(`/images/listings/${item.id}`);
                if (imageResponse.data.images.length > 0) {
                    setListingImageURL(imageResponse.data.images[0]);
                }
            } catch (error) {
            }
        };
        const fetchUserImage = async () => {
            try {
                const imageResponse = await axios.get(`/images/users/${item.user.id}`);
                setProfilePictureURL(imageResponse.data.image);
            } catch (error) {
            }
        };
        fetchListingImage();
        fetchUserImage();
    }, [user, item]);

    const handleClick = () => {
        navigate(`/listing-detail/${item.id}`);
    };
    return (
        // Add onClick to direct user to ListingDetailsPage
        <div className="relative flex flex-col border border-gray-200 rounded">
            <div className="absolute flex flex-row p-2 items-start justify-between w-full">
                <StatusLabel item={item} />
                <WishlistButton item={item} />
            </div>

            <div className="cursor-pointer bg-dark-blue" onClick={handleClick}>
                <img
                    src={listingImageURL}
                    alt="Listing"
                    className="object-cover flex flex-grow w-full h-60" />

                <div className="bg-[#E6E8EC] p-4 h-56">
                    <div className="text-sm font-bold">{item.itemName}</div>
                    <div className="flex flex-row">
                        <div className="text-sm ml-2 italic">Category:</div>
                        <div className="text-sm ml-1">{formattedCategory}</div>
                    </div>
                    <div className="flex flex-row">
                        <div className="text-sm ml-2 italic">Condition:</div>
                        <div className="text-sm ml-1">{item.condition}</div>
                    </div>
                    <div className="flex flex-row items-center py-[3px] mt-2">
                        <Avatar src={profilePictureURL} className="mr-2" />
                        <div className="text-[10px] text-gray-500">{item.user.username}</div>
                    </div>
                    <div className="text-end font-bold text-[12px]">
                        ${item.pricePerDay.toFixed(2)}/day
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListItem;
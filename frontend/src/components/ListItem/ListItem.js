import { useEffect, useState } from 'react';
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import axios from "../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import { useAuth } from '../../context/AuthContext.js';
import Avatar from "../Avatar";
import StatusLabel from "../StatusLabel";
import "./ListItem.css";


const ListItem = ({ item }) => {

    const navigate = useNavigate();

    const { user } = useAuth();

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    const [isOwner, setIsOwner] = useState(false);

    const [wishlistItemId, setWishlistItemId] = useState(-1);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await axios.get(`/listings/${item.id}`);
                setIsOwner(response.data.listing.user.id === user.id);
            } catch (error) {
                console.error('Error checking if user is owner:', error);
            }
            try {
                const wishlistResponse = await axios.get(`/wishlists/${user.id}/${item.id}`);
                setWishlistItemId(wishlistResponse.data.wishlistItemId);
            } catch (error) {
                console.error('Error checking wishlist status:', error);
                setWishlistItemId(-1);
            }
            try {
                const imageResponse = await axios.get(`/images/users/${item.user.id}`);
                console.log("imageResponse", imageResponse);
                setProfilePictureURL(imageResponse.data.image);
            } catch (error) {
            }
        };
        fetchUserData();
    }, [user, item]);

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

    const handleClick = () => {
        navigate(`/listing-detail/${item.id}`);
    };
    return (
        // Add onClick to direct user to ListingDetailsPage
        <div className="relative flex flex-col border border-gray-200 rounded">
            <div className="absolute flex flex-row p-2 items-start justify-between w-full">
                <StatusLabel item={item} />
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

            <div className="cursor-pointer" onClick={handleClick}>
                <img
                    src={"https://www.cartier.sg/content/dam/rcq/car/23/88/32/6/2388326.png.scale.600.high.chain-bag-small-panth%C3%A8re-de-cartier-calfskin.png"}
                    alt="Listing"
                    className="object-cover flex flex-grow" />

                <div className="bg-[#E6E8EC] p-4">
                    <div className="text-sm font-bold">{item.itemName}</div>
                    <div className="flex flex-row">
                        <div className="text-sm ml-2 italic">Category:</div>
                        <div className="text-sm ml-1">{item.productCategory}</div>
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
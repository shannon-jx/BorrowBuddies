import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants";
import { useAuth } from '../../context/AuthContext.js';
import Avatar from "../Avatar";
import StatusLabel from "../StatusLabel";
import WishlistButton from '../WishlistButton.js';
import "./ListItem.css";


const ListItem = ({ item }) => {

    const navigate = useNavigate();

    const { user } = useAuth();

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const imageResponse = await axios.get(`/images/users/${item.user.id}`);
                console.log("imageResponse", imageResponse);
                setProfilePictureURL(imageResponse.data.image);
            } catch (error) {
            }
        };
        fetchUserData();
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
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const User = ({ userId, orderId, fetchUserData }) => {
    const navigate = useNavigate();
    const [userData, setUserData] = useState({});

    const { id: otherPersonId } = useParams();

    const [profilePictureURL, setProfilePictureURL] = useState(
        DEFAULT_PROFILE_PICTURE
    );

    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserData = async () => {
        try {
            const userResponse = await axios.get(`/users/${userId}`);
            setUserData(userResponse.data.user);
            setError("");
        } catch (error) {
            console.error("Failed to fetch user data:", error);
            setError("Failed to fetch user data.");
        }
        try {
            const imageResponse = await axios.get(`/images/users/${userId}`);
            setProfilePictureURL(imageResponse.data.image);
            setError("");
        } catch (error) {
            console.error("User has no profile picture:", error);
            setError("");
        }
        };
        fetchUserData();
        console.log(userData)
    }, [userId, otherPersonId]);

    const handleClick = () => {
        navigate(`/chat/${userId}/${orderId}`);
        fetchUserData();
    };

    return (
        <div 
            className={`flex flex-row items-center w-full h-[70px] ${userId === otherPersonId ? 'bg-gray-300' : ''}`} 
            onClick={handleClick}
            style={{ cursor: "pointer", transition: "background-color 0.3s" }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "#f4f4f4"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
        >
            <div className="ml-[20px] w-[30px] h-[30px]">
                <img src={profilePictureURL} />
            </div>
            <div className="flex flex-col mx-[10px]">
                <p className="font-bold text-[15px]">{userData.firstName} {userData.lastName}</p>
                <p className="text-[12px] text-[#4F5665]">@{userData.username}</p>
            </div>
        </div>
    );
}

export default User;
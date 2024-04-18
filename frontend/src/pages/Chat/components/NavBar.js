import React from "react";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";
import { useParams } from "react-router-dom";

const NavBar = () => {
  // const [user] = useAuthState(auth);

  const { user } = useAuth();
  const { id: otherPersonId } = useParams();

  const [userData, setUserData] = useState({});

  const [profilePictureURL, setProfilePictureURL] = useState(
    DEFAULT_PROFILE_PICTURE
  );

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userResponse = await axios.get(`/users/${otherPersonId}`);
        setUserData(userResponse.data.user);
        setError("");
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        setError("Failed to fetch user data.");
      }
      try {
        const imageResponse = await axios.get(`/images/users/${otherPersonId}`);
        setProfilePictureURL(imageResponse.data.image);
        setError("");
      } catch (error) {
        console.error("User has no profile picture:", error);
        setError("");
      }
    };
    fetchUserData();
  }, [user, otherPersonId]);

  return (
    <>
      {otherPersonId != 0 ? (
        <nav className="nav-bar">
          <img src={profilePictureURL} width={35} height={35} />
          <div className="flex flex-col flex-grow ml-[20px]">
            <h1 className="font-bold">{userData.firstName} {userData.lastName}</h1>
            <p className="text-[12px] text-[#4F5665]">@{userData.username}</p>
          </div>
        </nav>
      ) : (
        <div></div>
      )}
    </>
  );
};

export default NavBar;

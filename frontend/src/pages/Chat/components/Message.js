import React from "react";
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";

const Message = ({ message }) => {

  const { user } = useAuth();

  const [userData, setUserData] = useState({});

  const [profilePictureURL, setProfilePictureURL] = useState(
    DEFAULT_PROFILE_PICTURE
  );

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userResponse = await axios.get(`/users/${user.id}`);
        setUserData(userResponse.data.user);
        setError("");
      } catch (error) {
        console.error("Failed to fetch user data:", error);
        setError("Failed to fetch user data.");
      }
      try {
        const imageResponse = await axios.get(`/images/users/${user.id}`);
        setProfilePictureURL(imageResponse.data.image);
        setError("");
      } catch (error) {
        console.error("User has no profile picture:", error);
        setError("");
      }
    };
    fetchUserData();
  }, [user]);

  const uid = userData.id + "";

  return (
    <div className="message-container">
      {message.uid !== uid && (
        <img
          className="chat-bubble__left"
          src={message.avatar}
          alt="user avatar"
        />
      )}
      <div
        className={`${
          message.uid === uid ? "right" : ""
        } chat-bubble chat-bubble__right`}
      >
        <p className="user-message">{message.text}</p>
      </div>
    </div>
  );
};
export default Message;
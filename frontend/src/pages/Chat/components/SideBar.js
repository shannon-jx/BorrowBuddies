import React, { useEffect, useState, useRef } from "react";
import { auth, db } from "../firebase";
import { query, collection, doc, getDocs, onSnapshot } from "firebase/firestore";
import { useAuth } from "../../../context/AuthContext";
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";
import { useParams } from "react-router-dom";
import User from "./User.js";

const Sidebar = () => {
  const { user } = useAuth();
  const { id: otherPersonId } = useParams();

  const [userData, setUserData] = useState({});
  const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);
  const [error, setError] = useState("");
  const [chats, setChats] = useState([]);
  const scroll = useRef();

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

  useEffect(() => {
    fetchUserData();
  }, [user, fetchUserData, otherPersonId]);

  useEffect(() => {
    const uid = userData.id + "";
    const collectionRef = collection(db, uid);
    const q = query(collectionRef);

    const unsubscribe = onSnapshot(q, (QuerySnapshot) => {
      const fetchedChats = [];
      QuerySnapshot.forEach((doc) => {
        fetchedChats.push({ id: doc.id, data: doc.data() });
      });
      setChats(fetchedChats);
    });

    return () => unsubscribe();
  }, [userData]);

  return (
    <div className="sidebar">
      <h1 className="text-[20px] font-bold mb-[15px] ml-[20px]">Chats</h1>
      {chats.length === undefined ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {chats.map(({ id, data }) => (
            <User key={id} userId={id} orderId={data.orderId} fetchUserData={fetchUserData} />
          ))}
        </ul>
      )}
      <span ref={scroll}></span>
    </div>
  );
};

export default Sidebar;
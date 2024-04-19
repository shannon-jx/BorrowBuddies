import React, { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { addDoc, doc, collection, serverTimestamp, getDoc, setDoc } from "firebase/firestore";
import Arrow from '../img/arrow.svg';
import { useAuth } from "../../../context/AuthContext";
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";
import { useParams } from "react-router-dom";

const SendMessage = ({ scroll }) => {

  const { user } = useAuth();
  const { id: otherPersonId } = useParams();
  const { orderId } = useParams();

  const [userData, setUserData] = useState({});
  const [userData2, setUserData2] = useState({});

  const [profilePictureURL, setProfilePictureURL] = useState(
    DEFAULT_PROFILE_PICTURE
  );

  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userResponse = await axios.get(`/users/${user.id}`);
        setUserData(userResponse.data.user);
        const userResponse2 = await axios.get(`/users/${otherPersonId}`);
        setUserData2(userResponse2.data.user);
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

  const [message, setMessage] = useState("");

  const sendMessage = async (event) => {
    event.preventDefault();
    if (message.trim() === "") {
      alert("Enter valid message");
      return;
    }
    
    const uid = userData.id + "";
    const photoURL = profilePictureURL;
    const displayName = userData.username;

    const docRef = doc(db, uid, otherPersonId);
    const getDocRef = await getDoc(docRef);
    if (!getDocRef.exists()) {
      await setDoc(docRef, { orderId: orderId });
    }
    await addDoc(collection(docRef, "messages"), {
      text: message,
      name: displayName,
      avatar: photoURL,
      createdAt: serverTimestamp(),
      uid,
    });

    const docRef2 = doc(db, otherPersonId, uid);
    const getDocRef2 = await getDoc(docRef2);
    if (!getDocRef2.exists()) {
      await setDoc(docRef2, { orderId: orderId });
    }
    await addDoc(collection(docRef2, "messages"), {
      text: message,
      name: displayName,
      avatar: photoURL,
      createdAt: serverTimestamp(),
      uid,
    });
    setMessage("");
    scroll.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {otherPersonId != 0 ? (
        <form onSubmit={(event) => sendMessage(event)} className="send-message">
          <label htmlFor="messageInput" hidden>
            Enter Message
          </label>
          <input
            id="messageInput"
            name="messageInput"
            type="text"
            className="form-input__input"
            placeholder="Start a new message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button type="submit">
            <img src={Arrow} />
          </button>
        </form>
      ) : (
        <div></div>
      )}
    </>
  );
};

export default SendMessage;

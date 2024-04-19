import React from "react";
import Message from "./Message";
import SendMessage from "./SendMessage";
import { useEffect, useRef, useState } from "react";
import {
  query,
  collection,
  doc,
  orderBy,
  onSnapshot,
  limit,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../../../context/AuthContext";
import axios from "../../../api/axios.js";
import { DEFAULT_PROFILE_PICTURE } from "../../../constants/constants.js";
import { useParams } from "react-router-dom";

const ChatBox = () => {

  const { user } = useAuth();

  const { id: otherPersonId } = useParams();
  const { orderId } = useParams();

  const [userData, setUserData] = useState({});
  const [userData2, setUserData2] = useState({});

  const [profilePictureURL, setProfilePictureURL] = useState(
    DEFAULT_PROFILE_PICTURE
  );
  const [profilePictureURL2, setProfilePictureURL2] = useState(
    DEFAULT_PROFILE_PICTURE
  );

  const [error, setError] = useState("");

  const [messages, setMessages] = useState([]);
  const scroll = useRef();

  const [isLoading, setIsLoading] = useState(true); 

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
        const imageResponse2 = await axios.get(`/images/users/${otherPersonId}`);
        setProfilePictureURL2(imageResponse2.data.image);
        setError("");
      } catch (error) {
        console.error("User has no profile picture:", error);
        setError("");
      }
    };

    const fetchMessages = async () => {
      const uid = userData.id + ""; // Make sure userData is fetched first
      const collectionRef = collection(db, uid);
      const docRef = doc(collectionRef, otherPersonId);
      const messages = collection(docRef, "messages");

      const q = query(messages, orderBy("createdAt", "desc"), limit(50));
      const unsubscribe = onSnapshot(q, (QuerySnapshot) => {
        const fetchedMessages = [];
        QuerySnapshot.forEach((doc) => {
          fetchedMessages.push({ ...doc.data(), id: doc.id });
        });
        const sortedMessages = fetchedMessages.sort((a, b) => a.createdAt - b.createdAt);
        setMessages(sortedMessages);
        setIsLoading(false); 
      });
      return () => unsubscribe;
    };

    fetchUserData();
    fetchMessages();
  }, [user, otherPersonId, userData.id]);

  if (isLoading) {
    return (
      <main className="flex items-center justify-center text-[#4F5665] pt-[300px]">
        Loading
      </main>
    ); 
  }

  return (
    <>
      {otherPersonId != 0 ? (
        <main className="chat-box">
          <div className="messages-wrapper">
            {messages?.map((message) => (
              <Message key={message.id} message={message} />
            ))}
          </div>
          <span ref={scroll}></span>
          <SendMessage scroll={scroll} />
        </main>
      ) : (
        <main className="flex items-center justify-center text-[#4F5665] pt-[300px]">
          Select a chat to start a conversation!
        </main>
      )}
    </>
  );
};

export default ChatBox;

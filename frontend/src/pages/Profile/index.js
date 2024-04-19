import React, { useEffect, useState } from "react";
import axios from "../../api/axios.js";
import Nav from "../../components/Nav";
import { useAuth } from "../../context/AuthContext";
import { Gender } from "../../types/enums.ts";
import { DEFAULT_PROFILE_PICTURE } from "../../constants/constants.js";
import LoadingSpinner from "../../components/Loading/Loading.js";

const ProfilePage = () => {

    const { user } = useAuth();

    const [userData, setUserData] = useState({});

    const [isEditing, setIsEditing] = useState(false);

    const [isLoading, setIsLoading] = useState(false);

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    const [error, setError] = useState("");

    useEffect(() => {
        const fetchUserData = async () => {
            setIsLoading(true);
            try {
                const userResponse = await axios.get(`/users/${user.id}`);
                setUserData(userResponse.data.user);
                setError("");
            } catch (error) {
                console.error("Failed to fetch user data:", error);
                setError("Failed to fetch user data.");
            } finally {
                setIsLoading(false);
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

    const handleEditProfile = () => {
        setIsEditing(!isEditing);
        if (!isEditing) setError("");
    };

    const handleUploadProfilePicture = async (event) => {
        const file = event.target.files[0];
        if (file) {
            const formData = new FormData();
            formData.append("image", file);
            try {
                const uploadResponse = await axios.post(`/images/users/${user.id}`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                });
                setProfilePictureURL(uploadResponse.data.imageUrl);
                setError("");
            } catch (error) {
                console.error("Failed to upload image:", error);
                setError("Failed to upload image.");
            }
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfilePictureURL(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDeleteProfilePicture = async () => {
        try {
            await axios.delete(`/images/users/${user.id}`);
            setProfilePictureURL(DEFAULT_PROFILE_PICTURE);
            setError("");
        } catch (error) {
            console.error("Failed to delete profile picture:", error);
            setError("Failed to delete profile picture.");
        }
    };

    const saveChanges = async () => {
        try {
            await axios.put(`/users/${user.id}`, userData);
            setIsEditing(false);
            setError("");
        } catch (error) {
            console.error("Failed to save user data:", error);
            setError("Failed to save user data.");
        }
    };

    const returnDateISO = (date) => {
        try {
            return new Date(date).toISOString();
        } catch (error) {
            setError("Failed to convert date to ISO.");
        }
    }

    useEffect(() => {
      if (isLoading) {
        const timeout = setTimeout(() => {
          window.location.reload();
        }, 1000);
  
        return () => clearTimeout(timeout);
      }
    }, [isLoading]);

    if (isLoading) {
        return <LoadingSpinner/>;
    }

    return (
        <div>
            {/* Navigation Bar */}
            <Nav />

            {/* Profile Details */}
            <div className="mx-auto px-4 py-8 md:flex justify-center">
                <div>
                    <h1 className="text-3xl font-extrabold mb-[40px] mt-20">
                        Profile
                    </h1>
                    <div className="flex flex-col md:flex-row">
                        <div>
                            <img
                                className="md:ml-96 w-213 h-213 rounded-full object-cover shadow"
                                src={profilePictureURL}
                                alt="Profile"
                            />
                            {/* Upload Profile Picture */}
                            {isEditing && (
                                <>
                                    <div className="mt-8 md:ml-96">
                                        {profilePictureURL !== DEFAULT_PROFILE_PICTURE ? (
                                            <button className="mt-2 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded" onClick={handleDeleteProfilePicture}>
                                                Delete Profile Picture
                                            </button>
                                        ) : (
                                            <input type="file" onChange={handleUploadProfilePicture} accept="image/*" />
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="md:mt-[-250px] md:mr-[100px]">

                        {/* First Name */}
                        <div>
                            <p className="font-medium text-gray-500">First Name</p>
                            <div className="font-semibold text-black text-3xl mb-[20px]">
                                {isEditing ? (
                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 cursor-text"
                                        value={userData.firstName}
                                        onChange={(e) => {
                                            setUserData({ ...userData, firstName: e.target.value });
                                        }}
                                    />
                                ) : (
                                    userData.firstName
                                )}
                            </div>
                        </div>

                        {/* Last Name */}
                        <div>
                            <p className="font-medium text-gray-500">Last Name</p>
                            <div className="font-medium text-black text-xl mb-[20px]">
                                {isEditing ? (
                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 cursor-text"
                                        value={userData.lastName}
                                        onChange={(e) => {
                                            setUserData({ ...userData, lastName: e.target.value });
                                        }}
                                    />
                                ) : (
                                    userData.lastName
                                )}
                            </div>
                        </div>

                        {/* Birthday */}
                        <div>
                            <p className="font-medium text-gray-500">Birthday</p>
                            <div className="font-medium text-black text-xl mb-[20px]">
                                {isEditing ? (
                                    <input
                                        type="date"
                                        className="border border-gray-300 rounded px-2 py-1 cursor-text"
                                        value={userData.birthday ? new Date(userData.birthday).toISOString().split('T')[0] : ""}
                                        onChange={(e) => setUserData({ ...userData, birthday: returnDateISO(e.target.value) })}
                                    />
                                ) : (
                                    new Date(userData.birthday).toLocaleDateString('en-UK', { year: 'numeric', month: 'long', day: 'numeric' })
                                )}
                            </div>
                        </div>

                        {/* Gender */}
                        <div>
                            <p className="font-medium text-gray-500">Gender</p>
                            <div className="font-medium text-black text-xl mb-[20px]">
                                {isEditing ? (
                                    <select
                                        value={userData.gender}
                                        onChange={(e) => setUserData({ ...userData, gender: e.target.value })}
                                        className="border border-gray-300 rounded px-2 py-1 cursor-pointer"
                                    >
                                        {Object.keys(Gender).map((key) => (
                                            <option key={key} value={Gender[key]}>
                                                {key.split('_')
                                                    .map(word => word.charAt(0) + word.slice(1).toLowerCase())
                                                    .join(' ')}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <p className="font-medium text-black text-xl mb-[20px]">
                                        {userData.gender ? userData.gender.split('_').map(word => word.charAt(0) + word.slice(1).toLowerCase()).join(' ') : 'N/A'}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Contact Number */}
                        <div>
                            <p className="font-medium text-gray-500">Contact Number</p>
                            <div className="font-medium text-black text-xl mb-[20px]">
                                {isEditing ? (
                                    <input
                                        className="border border-gray-300 rounded px-2 py-1 cursor-text"
                                        value={userData.contactNumber}
                                        onChange={(e) => {
                                            setUserData({
                                                ...userData,
                                                contactNumber: e.target.value,
                                            });
                                        }}
                                    />
                                ) : (
                                    userData.contactNumber
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex flex-col justify-center">

                        {/* Error Message Display */}
                        {error && (
                            <div className="text-red-500 text-sm mb-4">
                                {error}
                            </div>
                        )}

                        {/* Edit Profile Button */}
                        <button
                            className="bg-blue hover:bg-turquoise text-white text-sm font-semibold py-2 px-20 rounded"
                            onClick={isEditing ? saveChanges : handleEditProfile}
                        >
                            {isEditing ? "Save Changes" : "Edit Profile"}
                        </button>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

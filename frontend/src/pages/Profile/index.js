import { stripBasename } from "@remix-run/router";
import React, { useEffect, useState } from "react";
import Nav from "../../components/Nav";

const ProfilePage = () => {
  // Example user data (replace with your actual user data)
  const [userData, setUserData] = useState({
    name: "John",
    fullName: "John Doe",
    NRIC: "1234567890",
    birthday: "01/01/1990",
    gender: "Male",
    contactNumber: "123-456-7890",
    address: "123 Street",
    city: "City",
    zipCode: "12345",
    profileImage: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  const handleEditProfile = () => {
    setIsEditing(!isEditing);
  };

  //upload files
  const handleFiles = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  // Save changes
  const saveChanges = () => {
    setUserData({ ...userData, profilePicture: profileImage });
    setIsEditing(false);
  };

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
                src={profileImage || userData.profilePicture}
                alt="Profile"
              />
              {/* Upload Profile Picture */}
              {isEditing && (
                <div className="mt-8 md:ml-96">
                  <input type="file" onChange={handleFiles} accept="image/*" />
                </div>
              )}
            </div>
          </div>
            <div className="md:mt-[-250px] md:mr-[100px]">
              {/* Name */}
              <div>
                <p className="font-medium text-gray-500">Name</p>
                <p className="font-semibold text-black text-3xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.name}
                      onChange={(e) => {
                        setUserData({ ...userData, name: e.target.value });
                      }}
                    />
                  ) : (
                    userData.name
                  )}
                </p>
              </div>
              {/* Full Name */}
              <div>
                <p className="font-medium text-gray-500">Full Name</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.fullName}
                      onChange={(e) => {
                        setUserData({ ...userData, fullName: e.target.value });
                      }}
                    />
                  ) : (
                    userData.fullName
                  )}
                </p>
              </div>
              {/* NRIC */}
              <div>
                <p className="font-medium text-gray-500">NRIC</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.NRIC}
                      onChange={(e) => {
                        setUserData({ ...userData, NRIC: e.target.value });
                      }}
                    />
                  ) : (
                    userData.NRIC
                  )}
                </p>
              </div>
              {/* Birthday */}
              <div>
                <p className="font-medium text-gray-500">Birthday</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.birthday}
                      onChange={(e) => {
                        setUserData({ ...userData, birthday: e.target.value });
                      }}
                    />
                  ) : (
                    userData.birthday
                  )}
                </p>
              </div>
              {/* Gender */}
              <div>
                <p className="font-medium text-gray-500">Gender</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.gender}
                      onChange={(e) => {
                        setUserData({ ...userData, gender: e.target.value });
                      }}
                    />
                  ) : (
                    userData.gender
                  )}
                </p>
              </div>
              {/* Contact Number */}
              <div>
                <p className="font-medium text-gray-500">Contact Number</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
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
                </p>
              </div>
              {/* Address */}
              <div>
                <p className="font-medium text-gray-500">Address</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.address}
                      onChange={(e) => {
                        setUserData({ ...userData, address: e.target.value });
                      }}
                    />
                  ) : (
                    userData.address
                  )}
                </p>
              </div>
              {/* City */}
              <div>
                <p className="font-medium text-gray-500">City</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.city}
                      onChange={(e) => {
                        setUserData({ ...userData, city: e.target.value });
                      }}
                    />
                  ) : (
                    userData.city
                  )}
                </p>
              </div>
              {/* Zip Code */}
              <div>
                <p className="font-medium text-gray-500">Zip Code</p>
                <p className="font-medium text-black text-xl mb-[20px]">
                  {isEditing ? (
                    <input
                      className="border border-gray-300 rounded px-2 py-1"
                      value={userData.zipCode}
                      onChange={(e) => {
                        setUserData({ ...userData, zipCode: e.target.value });
                      }}
                    />
                  ) : (
                    userData.zipCode
                  )}
                </p>
              </div>
            </div>
            
          {/* Edit Profile Button */}
          <div className="mt-4 flex flex-col justify-center">
            <button
              className="bg-green hover:bg-turquoise text-white text-sm font-semibold py-2 px-20 rounded"
              onClick={handleEditProfile}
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

import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "../api/axios.js";
import Logo from "../assets/images/BBLogo.png";
import Heart from "../assets/images/Heart.png";
import MyOrders from "../assets/images/briefcase.png";
import MyListings from "../assets/images/clipboard-list.png";
import Close from "../assets/images/close.png";
import Hamburger from "../assets/images/hamburger.png";
import Logout from "../assets/images/log-out.png";
import Chat from "../assets/images/message-circle.png";
import MyProfile from "../assets/images/user.png";
import { DEFAULT_PROFILE_PICTURE } from "../constants/constants.js";
import { useAuth } from "../context/AuthContext";
import { ProductCategory } from "../types/enums.ts";
import Avatar from "./Avatar";
import Button from "./Button";
import RequestTypeDialog from "./RequestTypeDialog"

const Nav = () => {

    const { user, logout } = useAuth();

    const navigate = useNavigate();

    let Links = [
        { name: "Home", link: "/" },
        { name: "Categories", hasSidebar: true },
    ];

    let [open, setOpen] = useState(false);

    const [openSidebar, setOpenSidebar] = useState(false);

    const [openDropdown, setOpenDropdown] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);

    const [profilePictureURL, setProfilePictureURL] = useState(DEFAULT_PROFILE_PICTURE);

    const toggleSidebar = () => {
        setOpenSidebar(!openSidebar);
    };

  const toggleDialog = () => {
    console.log("toggle dialog");
    setOpenDialog(!openDialog);
  };

    const handleLogout = () => {
        logout();
    };

    const openDropDown = () => {
        setOpenDropdown(!openDropdown);
    };

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;
            try {
                const imageResponse = await axios.get(`/images/users/${user.id}`);
                console.log("imageResponse", imageResponse);
                setProfilePictureURL(imageResponse.data.image);
            } catch (error) {
            }
        };
        fetchUserData();
    }, [user]);

    if (!user) {
        return (
            <div className="shadow-md w-full fixed top-0 left-0 font-poppins font-semibold">
                {openDialog && (
          <RequestTypeDialog onClose={toggleDialog} />
        )}
        <div className="md:flex items-center bg-dark-blue py-4 md:px-10 px-7">
                    {openSidebar && (
                        <div
                            className="fixed top-0 left-0 md:w-3/4 h-full bg-black opacity-50 z-1"
                            onClick={toggleSidebar}
                        ></div>
                    )}
                    <img
                        src={Logo}
                        className="xs:w-1/3 sm:w-1/6 md:w-1/8 lg:w-1/12 lg:ml-40 cursor-pointer"
                        alt="Logo"
                        onClick={() => navigate('/')}
                    />
                    <div
                        onClick={() => setOpen(!open)}
                        className="text-3xl absolute right-8 top-6 cursor-pointer md:hidden"
                    >
                        <img
                            src={open ? Close : Hamburger}
                            alt={open ? "Close" : "Menu"}
                            className="w-6 h-6" // Adjust width and height as needed
                        />
                    </div>

                    <ul
                        className={`md:flex md:items-center md:justify-between md:pb-0 pb-12 absolute md:static bg-dark-blue md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${open ? "md:top-20 " : "top-[-490px]"
                            }`}
                    >
                        <div className="md:flex items-center">
                            {Links.map((link) => (
                                <li
                                    key={link.name}
                                    className="md:ml-8 text-base md:my-0 my-7"
                                    onClick={link.hasSidebar ? toggleSidebar : null}
                                >
                                    <a
                                        href={link.link}
                                        className="text-white hover:text-turquoise duration-500 cursor-pointer"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </div>
                        <div className="md:flex items-center justify-between md:ml-20 xl:ml-128">
                            <li className="ml-auto ld:text-base md:my-0 my-7">
                                <a href="/login" className="text-white hover:text-turquoise">
                                    Login
                                </a>
                            </li>
                            <div onClick={toggleDialog} className="md:ml-4">
                                <Button>Create Listing</Button>
                            </div>
                        </div>
                    </ul>
                </div>
                {openSidebar && (
                    <div className="fixed top-0 right-0 h-full lg:w-1/3 sm:w-1/2 xs:w-full bg-white p-10">
                        <div className="flex justify-between mb-8">
                            <h1 className="text-xl md:text-2xl lg:text-3xl">
                                Categories
                            </h1>
                            <div className="cursor-pointer">
                                <ion-icon
                                    name={"close"}
                                    onClick={toggleSidebar}
                                ></ion-icon>
                            </div>
                        </div>
                        <ul className="text-black cursor-pointer">
                            <li className="py-3 font-normal">
                                <NavLink
                                    to="/"
                                    className="text-black hover:text-turquoise duration-500"
                                    onClick={toggleSidebar}
                                >
                                    All Items
                                </NavLink>
                            </li>
                            {Object.values(ProductCategory).map((category, index) => (
                                <li key={index} className="py-3 font-normal">
                                    <NavLink
                                        to={`/categories/${category
                                            .toLowerCase()
                                            .replace(/_/g, "-")}`}
                                        className="text-black hover:text-turquoise duration-500"
                                        onClick={toggleSidebar}
                                    >
                                        {category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    } else {

        return (
            <div className="shadow-md w-full fixed top-0 left-0 font-poppins font-semibold">
                <div className="md:flex items-center bg-dark-blue py-4 md:px-10 px-7">
                    {openSidebar && (
                        <div
                            className="fixed top-0 left-0 w-3/4 h-full bg-black opacity-50 z-0"
                            onClick={toggleSidebar}
                        ></div>
                    )}
                    <img
                        src={Logo}
                        className="xs:w-1/3 sm:w-1/6 md:w-1/8 lg:w-1/12 lg:ml-40 cursor-pointer"
                        alt="Logo"
                        onClick={() => navigate('/')}
                    />
                    <div
                        onClick={() => setOpen(!open)}
                        className="text-3xl absolute right-8 top-6 cursor-pointer md:hidden"
                    >
                        <img
                            src={open ? Close : Hamburger}
                            alt={open ? "Close" : "Menu"}
                            className="w-6 h-6" // Adjust width and height as needed
                        />
                    </div>

                    <ul
                        className={`md:flex md:items-center md:justify-between md:pb-0 pb-12 absolute md:static bg-dark-blue md:z-auto z-[-1] left-0 w-full md:w-auto md:pl-0 pl-9 transition-all duration-500 ease-in ${open ? "md:top-20 " : "top-[-490px]"
                            }`}
                    >
                        <div className="md:flex items-center">
                            {Links.map((link) => (
                                <li
                                    key={link.name}
                                    className="md:ml-8 text-base md:my-0 my-7"
                                    onClick={link.hasSidebar ? toggleSidebar : null}
                                >
                                    <a
                                        href={link.link}
                                        className="text-white hover:text-turquoise duration-500 cursor-pointer"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </div>
                        <div className="md:flex items-center justify-between xl:ml-64">
                            <div className="xl:ml-20 md:my-0 my-7">
                                <Button>Create Listing</Button>
                            </div>
                            <div className="flex justify-between">
                                <div
                                    id="shortcuts"
                                    className="flex items-center justify-start lg:pl-10 lg:pr-10 md:pl-2 md:pr-2"
                                >
                                    <li className="lg:mr-2">
                                        <NavLink to="/my-wishlist">
                                            <img src={Heart} alt="Likes" />
                                        </NavLink>
                                    </li>
                                    <li>
                                        <NavLink to="/chat">
                                            <img src={Chat} alt="Chat" />
                                        </NavLink>
                                    </li>
                                </div>
                                <div>
                                    <li>
                                        <div
                                            className="relative cursor-pointer"
                                            onClick={openDropDown}
                                        >
                                            <div className="lg:mr-10">
                                                <Avatar
                                                    className="bg-white w-8 h-8 rounded-full object-cover shadow"
                                                    src={profilePictureURL}
                                                    alt="Profile"
                                                />
                                            </div>

                                            {openDropdown && (
                                                <div className="fixed w-48 top-15 right-16 mr-2 mt-2 bg-white shadow-md p-5 rounded-lg">
                                                    <ul>
                                                        <NavLink to="/my-profile" className="flex items-center ml-3 py-2 font-normal">
                                                            <img src={MyProfile} alt="My Profile" />
                                                            <span className="ml-4">My Profile</span>
                                                        </NavLink>
                                                        <NavLink to="/my-listings" className="flex items-center ml-3 py-2 font-normal">
                                                            <img src={MyListings} alt="My Listings" />
                                                            <span className="ml-4">My Listings</span>
                                                        </NavLink>
                                                        <NavLink to="/my-orders" className="flex items-center ml-3 py-2 font-normal">
                                                            <img src={MyOrders} alt="My Orders" />
                                                            <span className="ml-4">My Orders</span>
                                                        </NavLink>
                                                        <NavLink to="/" onClick={handleLogout} className="flex items-center ml-3 py-2 font-normal">
                                                            <img src={Logout} alt="Logout" />
                                                            <span className="ml-4">Logout</span>
                                                        </NavLink>
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    </li>
                                </div>
                            </div>
                        </div>
                    </ul>
                </div>

                {openSidebar && (
                    <div className="fixed top-0 right-0 h-full lg:w-1/3 sm:w-1/2 xs:w-full bg-white p-10 z-200">
                        <div className="flex justify-between mb-8 z-100">
                            <h1 className="text-xl md:text-2xl lg:text-3xl">
                                Categories
                            </h1>
                            <div className="cursor-pointer">
                                <ion-icon
                                    name={"close"}
                                    onClick={toggleSidebar}
                                ></ion-icon>
                            </div>
                        </div>
                        <ul className="text-black cursor-pointer">
                            <li className="py-3 font-normal">
                                <NavLink
                                    to="/"
                                    className="text-black hover:text-turquoise duration-500"
                                    onClick={toggleSidebar}
                                >
                                    All Items
                                </NavLink>
                            </li>
                            {Object.values(ProductCategory).map((category, index) => (
                                <li key={index} className="py-3 font-normal">
                                    <NavLink
                                        to={`/categories/${category
                                            .toLowerCase()
                                            .replace(/_/g, "-")}`}
                                        className="text-black hover:text-turquoise duration-500"
                                        onClick={toggleSidebar}
                                    >
                                        {category.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    }
};

export default Nav;

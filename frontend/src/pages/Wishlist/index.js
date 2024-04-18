import React, { useState, useEffect } from "react";
import ListComponent from "../../components/ListComponent";
import Nav from "../../components/Nav";
import Pagination from "../../components/Pagination";
import { useAuth } from "../../context/AuthContext";
import axios from "../../api/axios.js"
import { ToastContainer } from "react-toastify";

const Wishlist = () => {

    const { user } = useAuth();

    const [itemList, setItemList] = useState([]);

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const response = await axios.get(`/users/${user.id}/wishlists`);
                const listings = response.data.wishlist.map(wishlistItem => wishlistItem.listing);
                setItemList(listings);
            } catch (error) {
                console.error("Failed to fetch wishlist:", error);
            }
        };

        fetchWishlist();
    }, [user.id]);

    const itemsPerPage = 12;
    const [currentPage, setCurrentPage] = useState(1);
    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div>
            <ToastContainer position="top-right" />
            <div className="flex flex-col overflow-y-auto">
                <div className="sticky top-0 z-50">
                    <Nav />
                </div>
            </div>

            <div className="p-[20px]">
                <div className="ml-[15px] text-2xl font-bold text-[#141416] mt-[100px]">
                    Wishlist
                </div>

                <div className="h-[10px]" />

                <ListComponent
                    itemList={itemList}
                    itemsPerPage={itemsPerPage}
                    currentPage={currentPage}
                />

                <div className="h-[30px]" />

                <Pagination
                    currentPage={currentPage}
                    handlePageChange={handlePageChange}
                    itemList={itemList}
                />
            </div>
        </div>
    );
};

export default Wishlist;
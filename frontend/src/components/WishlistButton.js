import React, { useEffect, useState } from 'react';
import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useAuth } from '../context/AuthContext.js';
import axios from "../api/axios.js";
import { toast } from 'react-toastify';

const WishlistButton = ({ item }) => {

    const { user } = useAuth();

    const [isOwner, setIsOwner] = useState(false);

    const [wishlistItemId, setWishlistItemId] = useState(-1);

    useEffect(() => {
        const fetchUserData = async () => {
            if (!user) return;
            try {
                const response = await axios.get(`/listings/${item.id}`);
                setIsOwner(response.data.listing.user.id === user.id);
            } catch (error) {
                console.error('Error checking if user is owner:', error);
            }
            try {
                const wishlistResponse = await axios.get(`/wishlists/${user.id}/${item.id}`);
                setWishlistItemId(wishlistResponse.data.wishlistItemId);
            } catch (error) {
                console.error('Error checking wishlist status:', error);
                setWishlistItemId(-1);
            }
        };
        fetchUserData();
    }, [user, item]);

    const handleWishlistToggle = async () => {
        if (wishlistItemId === -1) {
            try {
                const response = await axios.post('/wishlists', { userId: user.id, listingId: item.id });
                setWishlistItemId(response.data.wishlistItem.id);
                toast.success('Item added to wishlist!');
            } catch (error) {
                console.error('Error adding to wishlist:', error);
            }
        } else {
            try {
                await axios.delete(`/wishlists/${wishlistItemId}`);
                setWishlistItemId(-1);
                toast.error('Item removed from wishlist!');
            } catch (error) {
                console.error('Error removing from wishlist:', error);
            }
        }
    };

    return (
        <>
            {user && (
                !isOwner && (
                    <div className="ml-3 mt-0.5 cursor-pointer" onClick={handleWishlistToggle}>
                        {wishlistItemId !== -1 ? (
                            <IoHeart color="#F43F5E" className="text-3xl" />
                        ) : (
                            <IoHeartOutline color="#A5A5A5" className="text-3xl" />
                        )}
                    </div>
                )
            )}
        </>
    )
}

export default WishlistButton
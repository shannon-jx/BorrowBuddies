import express, { Request, Response } from "express";
import asyncWrapper from "../../utils/asyncwrapper.utils";

import { createWishlistItem, deleteWishlistItem, getItemInWishlist, getWishlistByUserId } from "../../services/wishlist.service";
import { BadRequestError } from "../../utils/error.utils";

const router = express.Router();

router.post('/wishlists', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.body.userId);
    const listingId = parseInt(req.body.listingId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID or listing ID:', error);
        throw error;
    }
    const wishlistItem = await createWishlistItem(userId, listingId);
    res.status(201).json({ wishlistItem });
}));

router.get('/users/:userId/wishlists', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const wishlist = await getWishlistByUserId(userId);
    res.status(200).json({ wishlist });
}));

router.get('/wishlists/:userId/:listingId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listingId = parseInt(req.params.listingId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (isNaN(listingId)) {
            throw new BadRequestError('Invalid listing ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID or listing ID:', error);
        throw error;
    }
    const wishlistItemId = await getItemInWishlist(userId, listingId);
    res.status(200).json({ wishlistItemId });
}));

router.delete('/wishlists/:wishlistItemId', asyncWrapper(async (req: Request, res: Response) => {
    const wishlistItemId = parseInt(req.params.wishlistItemId);
    try {
        if (isNaN(wishlistItemId)) {
            throw new BadRequestError('Invalid wishlist item ID.');
        }
    } catch (error) {
        console.error('Error parsing wishlist item ID:', error);
        throw error;
    }
    await deleteWishlistItem(wishlistItemId);
    res.status(204).end();
}));

export default router;

import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { ListingStatus } from '@prisma/client';

import CreateUserDTO from '../../dto/create.user.dto';
import UpdateUserDTO from '../../dto/update.user.dto';
import { createUser, deleteUser, getListingsByUserId, getReviewsByRevieweeId, getUserById, getUserListingsByListingStatus, getUsers, updateUser } from '../../services/user.service';
import { BadRequestError } from '../../utils/error.utils';

const router = express.Router();

router.post('/users', asyncWrapper(async (req: Request, res: Response) => {
    const createUserDTO = new CreateUserDTO(req.body);
    const user = await createUser(createUserDTO);
    res.status(201).json({ user });
}));

router.get('/users', asyncWrapper(async (req: Request, res: Response) => {
    const users = await getUsers();
    res.status(200).json({ users });
}));

router.get('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const user = await getUserById(userId);
    res.status(200).json({ user });
}));

router.put('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const updateUserDTO = new UpdateUserDTO(req.body);
    const updatedUser = await updateUser(userId, updateUserDTO);
    res.status(200).json({ user: updatedUser });
}));

router.delete('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const deletedUser = await deleteUser(userId);
    res.status(200).json({ user: deletedUser });
}));

router.get('/users/:userId/listings', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const listings = await getListingsByUserId(userId);
    res.status(200).json({ listings });
}));

router.get('/users/:userId/listings/:listingStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listingStatus = req.params.listingStatus.toUpperCase();
    try {
        if (isNaN(userId)) {
            throw new BadRequestError('Invalid user ID.');
        } else if (!Object.values(ListingStatus).includes(listingStatus as any)) {
            throw new BadRequestError('Invalid listing status. Listing status must be one of [AVAILABLE, ON_LOAN, LOOKING_FOR, ITEM_FOUND, EXPIRED, HIDDEN]');
        }
    } catch (error) {
        console.error('Error parsing user ID or listing status:', error);
        throw error;
    }
    const listings = await getUserListingsByListingStatus(userId, listingStatus as ListingStatus);
    res.status(200).json({ listings });
}));

router.get('/users/:revieweeId/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const revieweeId = parseInt(req.params.revieweeId);
    try {
        if (isNaN(revieweeId)) {
            throw new BadRequestError('Invalid user ID.');
        }
    } catch (error) {
        console.error('Error parsing user ID:', error);
        throw error;
    }
    const reviews = await getReviewsByRevieweeId(revieweeId);
    res.status(200).json({ reviews });
}));

export default router;

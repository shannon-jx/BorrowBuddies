import express, { Request, Response } from 'express';
import asyncWrapper from '../../utils/asyncwrapper.utils';

import { ListingStatus } from '@prisma/client';

import CreateUserDTO from '../../dto/create.user.dto';
import UpdateUserDTO from '../../dto/update.user.dto';
import { createUser, getListingsByUserId, getReviewsByRevieweeId, getUserById, getUserListingsByListingStatus, getUsers, updateUser } from '../../services/user.service';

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
    const user = await getUserById(userId);
    if (user) {
        res.status(200).json({ user });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
}));

router.put('/users/:userId', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const updateUserDTO = new UpdateUserDTO(req.body);
    const updatedUser = await updateUser(userId, updateUserDTO);
    res.status(200).json({ user: updatedUser });
}));

router.get('/users/:userId/listings', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listings = await getListingsByUserId(userId);
    res.json({ listings });
}));

router.get('/users/:userId/listings/:listingStatus', asyncWrapper(async (req: Request, res: Response) => {
    const userId = parseInt(req.params.userId);
    const listingStatus = req.params.listingStatus.toUpperCase();
    if (!Object.values(ListingStatus).includes(listingStatus as any)) {
        return res.status(400).json({ message: "Invalid listing status" });
    }
    const listings = await getUserListingsByListingStatus(userId, listingStatus as ListingStatus);
    res.json({ listings });
}));

router.get('/users/:revieweeId/reviews', asyncWrapper(async (req: Request, res: Response) => {
    const revieweeId = parseInt(req.params.revieweeId);
    const reviews = await getReviewsByRevieweeId(revieweeId);
    res.json({ reviews });
}));

export default router;
